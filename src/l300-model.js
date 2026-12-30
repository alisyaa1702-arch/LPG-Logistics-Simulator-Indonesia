export function createL300Model(THREE) {
  const root = new THREE.Group();
  const mat = (c, r=.55, m=0) => new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});
  const white=mat(0xe5e7e2,.34,.12), whiteDark=mat(0xbfc6c2,.45,.18);
  const black=mat(0x202725,.72), rubber=mat(0x111514,.96), steel=mat(0x9ca6a3,.28,.78);
  const glass=new THREE.MeshPhysicalMaterial({color:0x34505a,roughness:.12,metalness:.08,transparent:true,opacity:.72,clearcoat:1});
  const lamp=mat(0xf5edcf,.2), red=mat(0xb9221d,.25), amber=mat(0xe58a21,.28), green=mat(0x087b3e,.42);
  function box(parent,x,y,z,w,h,d,m){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
  function cyl(parent,x,y,z,rt,rb,h,m,n=24){const o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,n),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
  function shape(parent,pts,faces,m){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pts.flat(),3));const indices=[];for(const face of faces){for(let i=1;i<face.length-1;i++)indices.push(face[0],face[i],face[i+1]);}g.setIndex(indices);g.computeVertexNormals();const o=new THREE.Mesh(g,m);o.material.side=THREE.DoubleSide;o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
  // L300 cab: short forward-control bonnet, upright cabin and broad flat front fascia.
  box(root,0,.92,.0,2.02,.42,4.18,white);
  box(root,0,1.23,-1.34,1.92,.55,1.48,whiteDark);
  box(root,0,1.32,-1.34,1.84,.08,1.35,black);
  // Cab roof and side pillars; slanted windscreen profile.
  shape(root,[[-.98,1.42,.92],[.98,1.42,.92],[.91,2.53,.40],[-.91,2.53,.40],[-.98,1.42,-.76],[.98,1.42,-.76],[.91,2.53,-.76],[-.91,2.53,-.76]],[[0,1,2,3],[4,5,6,7],[0,3,7,4],[1,5,6,2],[3,2,6,7]],white);
  box(root,0,2.55,-.18,1.86,.13,1.23,white);
  // Front windshield, rear glass and side windows.
  shape(root,[[-.84,1.55,.936],[.84,1.55,.936],[.78,2.43,.43],[-.78,2.43,.43]],[[0,1,2,3]],glass);
  box(root,0,1.98,-.775,1.55,.72,.035,glass);
  for(const s of [-1,1]){
    shape(root,[[s*.985,1.55,-.60],[s*.985,1.55,.26],[s*.925,2.39,.29],[s*.925,2.39,-.60]],[[0,1,2,3]],glass);
    box(root,s*.97,1.98,-.15,.055,.92,.07,white);
    box(root,s*1.015,1.52,.25,.11,.12,.38,black);
    box(root,s*1.25,1.68,.28,.34,.25,.18,black);
    box(root,s*1.26,1.69,.385,.25,.16,.025,glass);
    box(root,s*.99,1.28,-.72,.035,.12,.32,steel);
    box(root,s*1.005,.88,.95,.06,.14,.35,black);
    box(root,s*.99,1.17,.99,.06,.45,.06,whiteDark);
  }
  // Front panel, grille, badge, bumper, indicators and rectangular lamps.
  box(root,0,1.28,2.105,1.9,.43,.08,white);
  box(root,0,1.22,2.16,.88,.29,.035,black);
  for(let i=0;i<5;i++)box(root,0,1.12+i*.045,2.185,.82,.018,.025,steel);
  // Three-diamond inspired center emblem and L300 lettering plate.
  const badge=mat(0xd5d9d6,.2,.85);
  for(const [x,y] of [[0,1.3],[-.09,1.22],[.09,1.22]]){const o=new THREE.Mesh(new THREE.OctahedronGeometry(.055,0),badge);o.position.set(x,y,2.22);o.scale.set(1,.75,.35);root.add(o);}
  for(const s of [-1,1]){
    box(root,s*.73,1.31,2.16,.39,.31,.055,lamp);
    box(root,s*.73,1.07,2.17,.19,.12,.05,amber);
    box(root,s*.88,.78,2.16,.42,.13,.2,black);
    box(root,s*.73,.82,2.25,.38,.1,.05,whiteDark);
    box(root,s*.73,1.28,-2.105,.35,.36,.06,red);
    box(root,s*.73,1.04,-2.12,.16,.14,.07,amber);
  }
  box(root,0,.77,2.19,2.12,.16,.2,black);
  box(root,0,.68,2.22,2.16,.09,.14,steel);
  // Door seams, handles, mirrors, steps and side mouldings.
  for(const s of [-1,1]){
    for(const z of [-.62,.28])box(root,s*1.012,1.35,z,.025,.06,.48,whiteDark);
    box(root,s*1.02,1.55,-.46,.055,.055,.2,black);
    box(root,s*1.015,.72,-.25,.08,.12,1.05,black);
    box(root,s*1.015,.62,-.25,.09,.05,1.1,steel);
    box(root,s*1.02,1.12,-1.0,.035,.12,.28,black);
  }
  // Rear cargo bed, inner floor, pressed side panels and tailgate.
  box(root,0,1.18,-1.34,1.92,.12,1.48,black);
  for(const s of [-1,1]){
    box(root,s*.94,1.55,-1.34,.11,.67,1.55,white);
    for(let i=0;i<6;i++)box(root,s*.999,1.3+i*.085,-1.34,.018,.025,1.38,whiteDark);
    for(const z of [-1.95,-.75])box(root,s*.88,1.92,z,.1,.12,.1,steel);
  }
  box(root,0,1.55,-2.08,1.88,.68,.11,white);
  for(let i=0;i<7;i++)box(root,-.78+i*.26,1.55,-2.145,.018,.5,.018,whiteDark);
  // Wheels with sidewalls, rims, lug nuts and tread blocks.
  for(const s of [-1,1])for(const z of [-1.38,1.25]){
    const tire=cyl(root,s*1.03,.53,z,.48,.48,.27,rubber,32);tire.rotation.z=Math.PI/2;
    const rim=cyl(root,s*1.19,.53,z,.285,.285,.29,steel,24);rim.rotation.z=Math.PI/2;
    const hub=cyl(root,s*1.205,.53,z,.105,.105,.3,black,16);hub.rotation.z=Math.PI/2;
    for(let k=0;k<8;k++){const a=k*Math.PI/4;const bolt=new THREE.Mesh(new THREE.SphereGeometry(.035,8,6),badge);bolt.position.set(s*1.36,.53+Math.sin(a)*.2,z+Math.cos(a)*.2);root.add(bolt);}
    for(let k=0;k<24;k++){const a=k*Math.PI/12;const tread=box(root,s*1.035,.53+Math.sin(a)*.477,z+Math.cos(a)*.477,.29,.045,.09,black);tread.rotation.x=-a;}
  }
  // Rear suspension/axle hints and mud flaps.
  box(root,0,.48,-1.38,1.8,.12,.13,black);
  for(const s of [-1,1])box(root,s*.99,.38,-1.65,.06,.48,.08,black);
  // LPG cylinders: authentic 3 kg proportions, protective collar, valve and foot ring.
  for(let i=0;i<12;i++){
    const x=-.66+(i%4)*.44,z=-1.88+Math.floor(i/4)*.48;
    cyl(root,x,1.83,z,.17,.18,.62,green,28);
    cyl(root,x,2.17,z,.13,.15,.14,green,28);
    cyl(root,x,2.27,z,.09,.09,.09,steel,20);
    const collar=new THREE.Mesh(new THREE.TorusGeometry(.15,.035,10,24),green);collar.position.set(x,2.29,z);root.add(collar);
    const foot=new THREE.Mesh(new THREE.TorusGeometry(.17,.025,8,24),steel);foot.position.set(x,1.53,z);foot.rotation.x=Math.PI/2;root.add(foot);
    box(root,x,1.83,z+.178,.12,.18,.012,mat(0xe8eee8,.8));
  }
  // Small model plaques and mirror glass.
  const plate=box(root,0,1.37,2.225,.44,.09,.025,black);
  return root;
}
