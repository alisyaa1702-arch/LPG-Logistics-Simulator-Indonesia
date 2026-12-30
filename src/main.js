import * as THREE from 'three';

const root = document.querySelector('#scene');
const menu = document.querySelector('#main-menu');
const hud = document.querySelector('#hud');
const toastEl = document.querySelector('#toast');

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9fc3d0);
scene.fog = new THREE.Fog(0x9fc3d0, 75, 240);

const camera = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, .1, 500);
camera.position.set(7, 5, 9);

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
root.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xdceeff, 0x59634b, 2.0));
const sun = new THREE.DirectionalLight(0xffedce, 3.0);
sun.position.set(-35, 55, 25);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
sun.shadow.camera.left = -55; sun.shadow.camera.right = 55;
sun.shadow.camera.top = 55; sun.shadow.camera.bottom = -55;
scene.add(sun);

const mat = (color, roughness=1) => new THREE.MeshStandardMaterial({color, roughness});
const ground = new THREE.Mesh(new THREE.PlaneGeometry(400,400), mat(0x71865c));
ground.rotation.x = -Math.PI/2; ground.position.y = -.08; ground.receiveShadow = true; scene.add(ground);

function box(w,h,d,color,x,y,z, parent=scene){
  const m = new THREE.Mesh(new THREE.BoxGeometry(w,h,d), mat(color));
  m.position.set(x,y,z); m.castShadow=true; m.receiveShadow=true; parent.add(m); return m;
}
function road(w,d,x,z){
  const r=box(w,.12,d,0x343a3b,x,.01,z);
  for(let i=-Math.floor(d/8);i<=Math.floor(d/8);i++){
    const line=box(.12,.025,2.2,0xe7dfb8,x,.085,z+i*8);
  }
  return r;
}
road(13,190,0,0); road(150,10,0,-28);
for(let i=0;i<22;i++){
  const side=i%2?1:-1, z=-82+i*8.2, x=side*(12+Math.random()*12);
  const w=5+Math.random()*4, h=3+Math.random()*5, d=5+Math.random()*5;
  const colors=[0xd7c6a7,0xb9c9c2,0xc9a58b,0xe0d9c8,0x9daea0];
  const b=box(w,h,d,colors[i%colors.length],x,h/2,z);
  const roof=box(w+.15,.18,d+.15,0x654a3c,x,h+.08,z);
  // simple dark window bands facing the street
  box(.12,1.1,.9,0x344a50,x-side*(w/2+.07),h*.55,z);
}
function tree(x,z,s=1){
  const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.13*s,.2*s,1.8*s,7),mat(0x65452d));
  trunk.position.set(x,.9*s,z); trunk.castShadow=true; scene.add(trunk);
  const crown=new THREE.Mesh(new THREE.SphereGeometry(1.15*s,8,7),mat(0x376b3d));
  crown.position.set(x,2.25*s,z); crown.castShadow=true; scene.add(crown);
}
for(let i=0;i<48;i++){
  const x=(Math.random()>.5?1:-1)*(18+Math.random()*75), z=-95+Math.random()*190;
  tree(x,z,.7+Math.random()*.65);
}

const vehicle = new THREE.Group();
scene.add(vehicle);
const body=box(2.1,.85,4.1,0xdce4df,0,.95,0,vehicle);
box(1.9,.85,1.65,0x8eaaa8,0,1.75,-.55,vehicle);
box(1.65,.65,1.7,0x31464b,0,1.8,-.55,vehicle);
box(2.12,.22,1.75,0x3f514b,0,1.42,1.05,vehicle);
for(const x of [-1.12,1.12]) for(const z of [-1.25,1.25]){
  const wheel=new THREE.Mesh(new THREE.CylinderGeometry(.43,.43,.25,16),mat(0x171b1b));
  wheel.rotation.z=Math.PI/2; wheel.position.set(x,.48,z); wheel.castShadow=true; vehicle.add(wheel);
}
vehicle.position.set(0,0,18);

const marker=new THREE.Group(); scene.add(marker);
const pad=new THREE.Mesh(new THREE.CylinderGeometry(2.6,2.6,.18,24),mat(0xc5e66b));
pad.position.set(0,.12,-55); marker.add(pad);
const depot=box(8,4.5,7,0xd2d7c8,0,2.35,-55,marker);
box(8.2,.25,7.2,0x465a43,0,4.75,-55,marker);
const sign=box(4,.9,.15,0x1f4c32,0,3.5,-51.4,marker);

let started=false, firstPerson=false, speed=0, steering=0, saved={};
const keys={};
function notify(msg){toastEl.textContent=msg;toastEl.classList.add('show');setTimeout(()=>toastEl.classList.remove('show'),1900)}
function save(){const state={x:vehicle.position.x,z:vehicle.position.z,rotation:vehicle.rotation.y,cash:5000000};localStorage.setItem('lpg-logistics-save',JSON.stringify(state));notify('Progres tersimpan di perangkat.')}
function load(){try{const s=JSON.parse(localStorage.getItem('lpg-logistics-save')||'null');if(s){vehicle.position.set(s.x||0,0,s.z||18);vehicle.rotation.y=s.rotation||0;notify('Progres berhasil dimuat.');}else notify('Belum ada data permainan tersimpan.');}catch{notify('Data simpan tidak dapat dibaca.');}}
function begin(){started=true;menu.classList.add('hidden');hud.classList.remove('hidden');}
document.querySelector('#start-btn').addEventListener('click',()=>{begin();notify('Selamat datang! Usaha LPG kamu dimulai di Medan.');});
document.querySelector('#continue-btn').addEventListener('click',()=>{load();begin();});
document.querySelector('#save-btn').addEventListener('click',save);
document.querySelector('#menu-btn').addEventListener('click',()=>{hud.classList.add('hidden');menu.classList.remove('hidden');started=false;});
document.querySelector('#camera-btn').addEventListener('click',()=>{firstPerson=!firstPerson;document.querySelector('#camera-btn').textContent='KAMERA: '+(firstPerson?'ORANG PERTAMA':'ORANG KETIGA');});
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;});
addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false;});
document.querySelectorAll('[data-control]').forEach(btn=>{
  const k=btn.dataset.control;
  btn.addEventListener('pointerdown',e=>{e.preventDefault();keys[k]=true;});
  for(const ev of ['pointerup','pointercancel','pointerleave']) btn.addEventListener(ev,()=>keys[k]=false);
});
function update(dt){
  if(!started)return;
  const forward=keys.w||keys.arrowup||keys.forward, back=keys.s||keys.arrowdown||keys.brake;
  const left=keys.a||keys.arrowleft||keys.left, right=keys.d||keys.arrowright||keys.right;
  const target=forward?10:back?-4:0;
  speed=THREE.MathUtils.damp(speed,target,2.2,dt);
  steering=THREE.MathUtils.damp(steering,(left?1:0)-(right?1:0),5,dt);
  vehicle.rotation.y+=steering*speed*.018*dt;
  vehicle.position.x+=Math.sin(vehicle.rotation.y)*speed*dt;
  vehicle.position.z+=Math.cos(vehicle.rotation.y)*speed*dt;
  vehicle.position.x=THREE.MathUtils.clamp(vehicle.position.x,-95,95);
  vehicle.position.z=THREE.MathUtils.clamp(vehicle.position.z,-110,110);
  document.querySelector('#mission').textContent=Math.hypot(vehicle.position.x,vehicle.position.z+55)<9?'Lokasi pangkalan ditemukan':'Kunjungi pangkalan LPG';
}
const clock=new THREE.Clock();
function animate(){
  requestAnimationFrame(animate);
  const dt=Math.min(clock.getDelta(),.04);
  update(dt);
  const offset=firstPerson?new THREE.Vector3(0,2.35,-.15):new THREE.Vector3(7,5,9);
  const target=vehicle.position.clone();
  const desired=offset.clone().applyAxisAngle(new THREE.Vector3(0,1,0),vehicle.rotation.y).add(vehicle.position);
  camera.position.lerp(desired,.09);
  camera.lookAt(target.x,target.y+(firstPerson?1.9:1.1),target.z);
  renderer.render(scene,camera);
}
animate();
addEventListener('resize',()=>{
  camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.setSize(innerWidth,innerHeight);
});
if('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  // Offline caching is added in the next foundation commit; this prototype currently saves progress locally.
}
