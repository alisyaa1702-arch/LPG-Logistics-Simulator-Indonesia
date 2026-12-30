import * as THREE from 'three';
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js';
import { MTLLoader } from 'three/addons/loaders/MTLLoader.js';
import { addHighDetailAssets } from './high-detail-assets.js';

const root=document.querySelector('#scene');
const $=id=>document.getElementById(id);
const scene=new THREE.Scene();
scene.background=new THREE.Color(0x9db9c4);
scene.fog=new THREE.Fog(0x9db9c4,95,310);
const camera=new THREE.PerspectiveCamera(62,innerWidth/innerHeight,.1,650);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.12;
root.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xe4f2ff,0x566247,2.05));
const sun=new THREE.DirectionalLight(0xffe4b7,3.2);
sun.position.set(-45,70,35);sun.castShadow=true;
sun.shadow.mapSize.set(1024,1024);
sun.shadow.camera.left=-95;sun.shadow.camera.right=95;sun.shadow.camera.top=95;sun.shadow.camera.bottom=-95;
scene.add(sun);
const material=(color,roughness=.88,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
function mesh(geometry,mat,x,y,z,parent=scene){const o=new THREE.Mesh(geometry,mat);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
const ground=mesh(new THREE.PlaneGeometry(650,650),material(0x71865c),0,-.12,0);ground.rotation.x=-Math.PI/2;
const roadMat=material(0x343a3a),lineMat=material(0xe9dfbf),sidewalkMat=material(0xb8b6a8),glass=material(0x526a70,.32,.15);
mesh(new THREE.BoxGeometry(15,.16,330),roadMat,0,-.015,-5);
mesh(new THREE.BoxGeometry(2.2,.2,330),sidewalkMat,-8.6,.02,-5);
mesh(new THREE.BoxGeometry(2.2,.2,330),sidewalkMat,8.6,.02,-5);
for(let z=-165;z<160;z+=11)mesh(new THREE.BoxGeometry(.16,.025,4.8),lineMat,0,.09,z);
for(const x of [-7.25,7.25])mesh(new THREE.BoxGeometry(.12,.04,330),lineMat,x,.1,-5);
const colors=[0xd9c8ad,0xc2d0c9,0xcaa98f,0xe0ddd0,0xa9b8ae,0xd1b9a1];
let seed=37;function rand(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;}
function building(x,z,w,h,d,color){
 const g=new THREE.Group();scene.add(g);
 mesh(new THREE.BoxGeometry(w,h,d),material(color),x,h/2,z,g);
 mesh(new THREE.BoxGeometry(w+.2,.25,d+.2),material(0x51463c),x,h+.12,z,g);
 for(let y=1.25;y<h-.45;y+=1.55){
  for(let xx=-w/2+.75;xx<w/2-.35;xx+=1.55){
   mesh(new THREE.BoxGeometry(.72,.82,.055),glass,x+xx,y,z+d/2+.035,g);
   mesh(new THREE.BoxGeometry(.76,.07,.08),material(0xd8d4c8),x+xx,y+.45,z+d/2+.07,g);
  }
 }
}
for(let i=0;i<42;i++){
 const side=i%2?1:-1,z=-150+i*7.1,x=side*(13+rand()*12),w=5+rand()*5,h=3.5+rand()*8,d=5+rand()*4;
 building(x,z,w,h,d,colors[i%colors.length]);
}
function tree(x,z,s=1){
 mesh(new THREE.CylinderGeometry(.12*s,.19*s,1.8*s,8),material(0x60452d),x,.9*s,z);
 const crown=mesh(new THREE.SphereGeometry(1.2*s,10,8),material(0x35683d),x,2.2*s,z);
 crown.scale.set(1.05,1.15,.95);
}
for(let i=0;i<85;i++){const side=rand()>.5?1:-1;tree(side*(19+rand()*95),-155+rand()*310,.65+rand()*.7);}
function sign(text,x,y,z){
 const c=document.createElement('canvas');c.width=512;c.height=128;const ctx=c.getContext('2d');
 ctx.fillStyle='#164b31';ctx.fillRect(0,0,512,128);ctx.fillStyle='#f4f3df';ctx.font='bold 48px sans-serif';ctx.textAlign='center';ctx.fillText(text,256,82);
 const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;
 const s=mesh(new THREE.PlaneGeometry(7,1.75),new THREE.MeshBasicMaterial({map:tex}),x,y,z);return s;
}
const depot=new THREE.Group();scene.add(depot);depot.position.set(-18,0,48);
mesh(new THREE.BoxGeometry(13,.25,12),material(0xb9b6a7),0,.12,0,depot);
mesh(new THREE.BoxGeometry(11,4.4,9),material(0xd7d8cb),0,2.3,0,depot);
mesh(new THREE.BoxGeometry(11.4,.35,9.4),material(0x4a5945),0,4.65,0,depot);
mesh(new THREE.BoxGeometry(3.8,2.8,.15),material(0x344a42),-2,1.65,4.58,depot);
const depotSign=sign('PANGKALAN LPG 3 KG',0,3.65,4.65);depotSign.position.set(depot.position.x,3.65,depot.position.z+4.65);
const cylinders=new THREE.Group();depot.add(cylinders);
for(let i=0;i<12;i++){
 const x=-4.1+(i%6)*1.62,z=-3.3+Math.floor(i/6)*2.3;
 const c=mesh(new THREE.CylinderGeometry(.43,.43,1.2,12),material(0x168b50,.65),x,.85,z,cylinders);
 mesh(new THREE.CylinderGeometry(.13,.13,.22,10),material(0x26332b),x,1.55,z,cylinders);
 mesh(new THREE.TorusGeometry(.43,.045,6,12),material(0x8fba8c),x,1.15,z,cylinders).rotation.x=Math.PI/2;
}
const customer=new THREE.Group();scene.add(customer);customer.position.set(19,0,-105);
mesh(new THREE.BoxGeometry(11,.2,10),material(0xbab7a8),0,.1,0,customer);
mesh(new THREE.BoxGeometry(8,3.8,7),material(0xd6c3a7),0,1.95,0,customer);
mesh(new THREE.BoxGeometry(8.3,.25,7.3),material(0x76513e),0,3.95,0,customer);
const customerSign=sign('WARUNG PELANGGAN',0,3.1,3.6);customerSign.position.set(customer.position.x,3.1,customer.position.z+3.6);


// Roadside infrastructure details
for(let z=-145;z<145;z+=28){
 for(const x of [-10.1,10.1]){
  mesh(new THREE.BoxGeometry(.16,4.8,.16),material(0x515a55),x,2.4,z);
  mesh(new THREE.BoxGeometry(1.1,.12,.12),material(0x515a55),x+(x<0?.48:-.48),4.7,z);
  const lampHead=mesh(new THREE.BoxGeometry(.55,.16,.32),material(0xd8d5bd),x+(x<0?.82:-.82),4.62,z);
  mesh(new THREE.SphereGeometry(.16,10,8),new THREE.MeshBasicMaterial({color:0xffe4a0}),lampHead.position.x,4.48,z);
 }
}
addHighDetailAssets(THREE,scene,mesh,material);

const vehicle=new THREE.Group();scene.add(vehicle);vehicle.position.set(0,0,3);
const chassis=new THREE.Group();vehicle.add(chassis);
const paint=material(0xd9e2dc,.38,.18),darkPaint=material(0x26312f,.52,.12),rubber=material(0x151918,.92),steel=material(0x9da7a4,.32,.72),lamp=material(0xffedbd,.22,.1),redLamp=material(0xc72d25,.3,.1);
const cabGlass=new THREE.MeshPhysicalMaterial({color:0x29434a,roughness:.16,metalness:.12,transparent:true,opacity:.72,clearcoat:1});
mesh(new THREE.BoxGeometry(2.12,.72,4.35),paint,0,1.02,0,chassis);
mesh(new THREE.BoxGeometry(2.06,.22,1.62),darkPaint,0,1.45,-1.24,chassis);
mesh(new THREE.BoxGeometry(2.02,.12,1.55),material(0x39433f),0,1.58,-1.24,chassis);
mesh(new THREE.BoxGeometry(1.96,1.12,1.85),paint,0,1.92,-.35,chassis);
mesh(new THREE.BoxGeometry(1.78,.82,.045),cabGlass,0,2.02,.59,chassis);
mesh(new THREE.BoxGeometry(1.75,.72,.045),cabGlass,0,1.98,-1.29,chassis);
for(const x of [-.96,.96]){
 mesh(new THREE.BoxGeometry(.07,.98,.07),darkPaint,x,1.9,-.35,chassis);
 mesh(new THREE.BoxGeometry(.72,.78,.045),cabGlass,x*.52,1.98,-.35,chassis);
 mesh(new THREE.BoxGeometry(.34,.1,.24),darkPaint,x*1.12,1.82,.55,chassis);
 mesh(new THREE.BoxGeometry(.28,.18,.2),steel,x*1.14,1.88,.55,chassis);
 mesh(new THREE.BoxGeometry(.13,.52,.1),material(0x283330),x*1.06,1.55,.55,chassis);
}
mesh(new THREE.BoxGeometry(1.82,.1,1.15),paint,0,2.49,-.35,chassis);
mesh(new THREE.BoxGeometry(1.82,.1,1.1),paint,0,1.39,-.35,chassis);
mesh(new THREE.BoxGeometry(1.95,.28,.12),darkPaint,0,.84,2.18,chassis);
mesh(new THREE.BoxGeometry(1.25,.34,.08),material(0x202725),0,1.2,2.19,chassis);
for(let i=0;i<7;i++)mesh(new THREE.BoxGeometry(.045,.28,.1),steel,-.52+i*.173,1.2,2.25,chassis);
for(const x of [-.78,.78]){
 mesh(new THREE.BoxGeometry(.42,.23,.09),lamp,x,1.27,2.2,chassis);
 mesh(new THREE.BoxGeometry(.38,.2,.08),redLamp,x,1.25,-2.18,chassis);
 mesh(new THREE.BoxGeometry(.16,.12,.08),material(0xffa52c),x*.95,1.08,2.2,chassis);
}
mesh(new THREE.BoxGeometry(2.18,.18,.18),steel,0,.72,2.18,chassis);
mesh(new THREE.BoxGeometry(2.18,.18,.18),steel,0,.72,-2.18,chassis);
for(const x of [-1.09,1.09]){
 mesh(new THREE.BoxGeometry(.08,.38,2.7),darkPaint,x,.9,-.65,chassis);
 for(const z of [-1.35,1.35]){
  const tire=mesh(new THREE.CylinderGeometry(.47,.47,.3,24),rubber,x,.5,z,chassis);tire.rotation.z=Math.PI/2;
  const rim=mesh(new THREE.CylinderGeometry(.27,.27,.315,16),steel,x,.5,z,chassis);rim.rotation.z=Math.PI/2;
  const hub=mesh(new THREE.CylinderGeometry(.11,.11,.33,12),darkPaint,x,.5,z,chassis);hub.rotation.z=Math.PI/2;
  for(let n=0;n<6;n++){const a=n*Math.PI/3;mesh(new THREE.SphereGeometry(.035,8,6),material(0xd5d9d5,.25,.7),x*1.01,.5+Math.sin(a)*.18,z+Math.cos(a)*.18,chassis);}
 }
}
const bedFloor=mesh(new THREE.BoxGeometry(1.72,.08,1.48),material(0x4b5550),0,1.68,-1.28,chassis);
for(const x of [-.91,.91])mesh(new THREE.BoxGeometry(.12,.55,1.62),paint,x,1.91,-1.27,chassis);
mesh(new THREE.BoxGeometry(1.84,.55,.12),paint,0,1.91,-2.03,chassis);
for(const x of [-.65,.65])for(let z=-1.85;z<-.65;z+=.3)mesh(new THREE.BoxGeometry(.035,.035,.18),steel,x,2.2,z,chassis);
for(let i=0;i<12;i++){
 const x=-.63+(i%4)*.42,z=-1.78+Math.floor(i/4)*.48;
 const cyl=mesh(new THREE.CylinderGeometry(.155,.17,.58,20),material(0x087b3c,.42,.08),x,2.02,z,chassis);
 mesh(new THREE.CylinderGeometry(.075,.075,.14,12),steel,x,2.38,z,chassis);
 mesh(new THREE.TorusGeometry(.16,.025,8,20),material(0xb4d5b8,.4,.15),x,2.1,z,chassis).rotation.x=Math.PI/2;
 mesh(new THREE.BoxGeometry(.16,.16,.012),material(0xe9f0e8),x,2.02,z+.17,chassis);
}
const wheels=[];chassis.traverse(o=>{if(o.geometry?.type==='CylinderGeometry'&&o.position.y===.5)wheels.push(o);});
const modelLoader=new MTLLoader();
modelLoader.setPath('./assets/models/');
modelLoader.load('material.mtl',materials=>{
 materials.preload();
 const objLoader=new OBJLoader();objLoader.setMaterials(materials);
 objLoader.setPath('./assets/models/');
 objLoader.load('lpg-pickup.obj',model=>{
  model.name='Detailed LPG delivery pickup';
  model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
  chassis.visible=false;
  vehicle.add(model);
 },undefined,error=>console.error('Pickup model load failed:',error));
},undefined,error=>console.error('Pickup material load failed:',error));

let started=false,firstPerson=false,speed=0,steer=0,fuel=85,cash=5000000,cargo=0,phase=0,gameMinutes=450;
const keys={};let toastTimer;
function notify(t){$('toast').textContent=t;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2200);}
function money(v){return 'Rp '+Math.round(v).toLocaleString('id-ID');}
function updateHUD(){
 $('cash').textContent=money(cash);$('hud-cash').textContent=money(cash);$('cargo').textContent=cargo+' / 30 tabung';$('fuel').textContent=Math.round(fuel)+'%';
 $('speed').textContent=Math.round(Math.abs(speed)*3.6);
 const hh=String(Math.floor(gameMinutes/60)%24).padStart(2,'0'),mm=String(Math.floor(gameMinutes%60)).padStart(2,'0');$('clock').textContent=hh+':'+mm;
 $('mission').textContent=phase===0?'Ambil muatan di pangkalan':phase===1?'Antarkan pesanan pelanggan':'Kembali ke pangkalan';
 $('mission-sub').textContent=phase===0?'Datangi area depot LPG':phase===1?'Kunjungi warung pelanggan':'Selesaikan putaran distribusi';
}
function save(){
 const data={x:vehicle.position.x,z:vehicle.position.z,rotation:vehicle.rotation.y,cash,fuel,cargo,phase,gameMinutes};
 try{localStorage.setItem('lpg-logistics-save',JSON.stringify(data));notify('Progres tersimpan di perangkat.');}catch{notify('Penyimpanan tidak tersedia di browser ini.');}
}
function load(){
 try{const d=JSON.parse(localStorage.getItem('lpg-logistics-save')||'null');if(!d){notify('Belum ada progres tersimpan.');return false;}
 vehicle.position.set(Number(d.x)||0,0,Number(d.z)||3);vehicle.rotation.y=Number(d.rotation)||0;cash=Number(d.cash)||5000000;fuel=Number(d.fuel)||85;cargo=Number(d.cargo)||0;phase=Number(d.phase)||0;gameMinutes=Number(d.gameMinutes)||450;updateHUD();notify('Progres berhasil dimuat.');return true;
 }catch{notify('Data simpan tidak dapat dibaca.');return false;}
}
function begin(){started=true;$('main-menu').classList.add('hidden');$('hud').classList.remove('hidden');updateHUD();}
$('start-btn').onclick=()=>{cash=5000000;fuel=85;cargo=0;phase=0;gameMinutes=450;vehicle.position.set(0,0,3);vehicle.rotation.y=0;begin();notify('Selamat datang di Medan. Datangi pangkalan LPG.');};
$('continue-btn').onclick=()=>{load();begin();};
$('save-btn').onclick=save;
$('menu-btn').onclick=()=>{save();started=false;$('hud').classList.add('hidden');$('main-menu').classList.remove('hidden');};
$('camera-btn').onclick=()=>{firstPerson=!firstPerson;$('camera-btn').textContent=firstPerson?'KAMERA 1':'KAMERA 3';};
$('action-btn').onclick=()=>{
 if(phase===0){if(fuel<8){notify('Bahan bakar terlalu sedikit.');return;}cargo=30;phase=1;cash-=150000;notify('30 tabung dimuat. Biaya operasional Rp150.000.');}
 else if(phase===1){if(cargo<1){notify('Tidak ada muatan untuk dikirim.');return;}cargo=0;cash+=650000;phase=2;notify('Pesanan terkirim! Pendapatan Rp650.000.');}
 else{phase=0;fuel=Math.min(100,fuel+35);notify('Putaran selesai. Bahan bakar diisi +35%.');}
 $('interaction').classList.add('hidden');updateHUD();
};
function setInteraction(){
 const d=vehicle.position.distanceTo(new THREE.Vector3(depot.position.x,0,depot.position.z));
 const c=vehicle.position.distanceTo(new THREE.Vector3(customer.position.x,0,customer.position.z));
 let show=false;
 if(phase===0&&d<13){$('interaction-title').textContent='PANGKALAN LPG';$('interaction-desc').textContent='Muat 30 tabung · biaya operasional Rp150.000';show=true;}
 if(phase===1&&c<13){$('interaction-title').textContent='PELANGGAN WARUNG';$('interaction-desc').textContent='Serahkan 30 tabung · pendapatan Rp650.000';show=true;}
 if(phase===2&&d<13){$('interaction-title').textContent='KEMBALI KE PANGKALAN';$('interaction-desc').textContent='Selesaikan putaran dan isi bahan bakar';show=true;}
 $('interaction').classList.toggle('hidden',!show);
}
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(e.key.toLowerCase()))e.preventDefault();});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
document.querySelectorAll('[data-control]').forEach(b=>{const k=b.dataset.control;b.addEventListener('pointerdown',e=>{e.preventDefault();keys[k]=true;b.setPointerCapture(e.pointerId);});for(const ev of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,()=>keys[k]=false);});
function update(dt){
 if(!started)return;
 const f=keys.w||keys.arrowup||keys.forward,b=keys.s||keys.arrowdown||keys.brake,l=keys.a||keys.arrowleft||keys.left,r=keys.d||keys.arrowright||keys.right;
 const target=f?8.5:b?-3.2:0;
 speed=THREE.MathUtils.damp(speed,target,2.5,dt);
 steer=THREE.MathUtils.damp(steer,(l?1:0)-(r?1:0),5,dt);
 vehicle.rotation.y+=steer*speed*.021*dt;
 vehicle.position.x+=Math.sin(vehicle.rotation.y)*speed*dt;
 vehicle.position.z+=Math.cos(vehicle.rotation.y)*speed*dt;
 vehicle.position.x=THREE.MathUtils.clamp(vehicle.position.x,-130,130);
 vehicle.position.z=THREE.MathUtils.clamp(vehicle.position.z,-165,165);
 wheels.forEach(w=>w.rotation.x+=speed*dt*2.1);
 fuel=Math.max(0,fuel-Math.abs(speed)*dt*.0017);
 gameMinutes+=dt*.22;
 if(fuel<=0)speed=THREE.MathUtils.damp(speed,0,5,dt);
 setInteraction();updateHUD();
}
const clock=new THREE.Clock(),up=new THREE.Vector3(0,1,0);
function animate(){
 requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.04);update(dt);
 const desired=firstPerson?new THREE.Vector3(0,2.15,.15):new THREE.Vector3(7,5.1,-9);
 desired.applyAxisAngle(up,vehicle.rotation.y).add(vehicle.position);
 camera.position.lerp(desired,firstPerson ? 0.22 : 0.075);
 const look=vehicle.position.clone().add(new THREE.Vector3(0,firstPerson?2.0:1.15,firstPerson?12:0).applyAxisAngle(up,vehicle.rotation.y));
 camera.lookAt(look);renderer.render(scene,camera);
}
camera.position.set(7,5,-8);camera.lookAt(0,1,0);animate();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setSize(innerWidth,innerHeight);});
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').catch(()=>{});
