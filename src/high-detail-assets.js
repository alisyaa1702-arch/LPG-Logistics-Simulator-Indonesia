export function addHighDetailAssets(THREE, scene, mesh, material) {
  // Detailed Indonesian streetscape: architecture, utility infrastructure, road furniture and depot props.
  const concrete=material(0xaaa99d,.92), trim=material(0xe4dfd0,.72), dark=material(0x343b39,.78), metal=material(0x65716d,.38,.72);
  const glass= new THREE.MeshPhysicalMaterial({color:0x42616b,roughness:.16,metalness:.12,transparent:true,opacity:.78,clearcoat:1});
  const leafMats=[0x28583b,0x356b43,0x477b45,0x527f49,0x244d37].map(c=>material(c,.94));
  const roofMats=[0x744b3b,0x8b5140,0x59645c,0x5c5145].map(c=>material(c,.82));
  const signMat=material(0x174b36,.55);
  const rng=(n)=>{let x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x);};
  function box(parent,x,y,z,w,h,d,mat){return mesh(new THREE.BoxGeometry(w,h,d),mat,x,y,z,parent);}
  function detailBuilding(x,z,w,h,d,idx){
    const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
    const roof=roofMats[idx%roofMats.length], facade=material([0xd7c8ad,0xc6d2ca,0xe0d9c9,0xc5b49d][idx%4],.88);
    box(g,0,h/2,0,w,h,d,facade);
    box(g,0,h+.12,0,w+.35,.24,d+.35,trim);
    // Sloped tiled roof with ridge and eaves.
    const roofGeo=new THREE.BufferGeometry();
    const v=[-w*.58,h+.18,-d*.62, 0,h+.95,-d*.62, 0,h+.95,d*.62, -w*.58,h+.18,d*.62,
              0,h+.95,-d*.62, w*.58,h+.18,-d*.62, w*.58,h+.18,d*.62, 0,h+.95,d*.62];
    roofGeo.setAttribute('position',new THREE.Float32BufferAttribute(v,3));roofGeo.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]);roofGeo.computeVertexNormals();
    mesh(roofGeo,new THREE.MeshStandardMaterial({color:roof.color,roughness:.9,side:THREE.DoubleSide}),0,0,0,g);
    box(g,0,h+.96,0,.16,.13,d*1.28,trim);
    const floors=Math.max(1,Math.floor((h-1.5)/2.1));
    for(let floor=0;floor<floors;floor++){
      const yy=1.25+floor*2.05;
      for(let col=0;col<Math.max(2,Math.floor(w/1.7));col++){
        const xx=-w/2+.85+col*1.65;
        box(g,xx,yy,d/2+.035,.9,1.05,.08,trim);
        box(g,xx,yy,d/2+.09,.72,.82,.035,glass);
        box(g,xx,yy-.49,d/2+.11,.94,.09,.13,dark);
        box(g,xx,yy+.51,d/2+.1,.94,.08,.13,trim);
        box(g,xx-.42,yy,d/2+.12,.07,1.08,.12,trim);
        box(g,xx+.42,yy,d/2+.12,.07,1.08,.12,trim);
        if(floor===0){box(g,xx,yy-.66,d/2+.12,.98,.2,.24,metal);}
      }
    }
    // Shopfront, roller shutter, awning, AC units and drain pipes.
    box(g,-w*.22,1.05,d/2+.07,w*.38,2.05,.12,dark);
    box(g,-w*.22,1.05,d/2+.15,w*.32,1.84,.045,glass);
    box(g,w*.27,1.05,d/2+.1,w*.34,2.05,.14,trim);
    for(let k=0;k<9;k++)box(g,w*.27,0.22+k*.2,d/2+.19,w*.32,.035,.06,metal);
    box(g,0,2.45,d/2+.45,w*.92,.18,.9,roof);
    for(let k=0;k<5;k++)box(g,-w*.44+k*w*.22,2.34,d/2+.45,w*.18,.08,.92,trim);
    box(g,w/2-.25,Math.min(h-1.3,3.3),d/2+.18,.48,.52,.35,trim);
    box(g,w/2-.25,Math.min(h-1.3,3.3),d/2+.37,.34,.29,.05,metal);
    box(g,-w/2+.18,h*.48,d/2+.09,.12,h*.86,.16,metal);
    // rooftop water tank and solar heater details.
    if(idx%3===0){
      const tank=mesh(new THREE.CylinderGeometry(.65,.65,1.35,24),material(0x426a82,.35),w*.24,h+1.75,-d*.12,g);
      mesh(new THREE.CylinderGeometry(.68,.68,.12,24),trim,w*.24,h+2.45,-d*.12,g);
      box(g,w*.24,h+2.52,-d*.12,.28,.12,.28,metal);
    }
    // facade nameboard
    box(g,0,2.75,d/2+.53,w*.86,.48,.12,signMat);
    return g;
  }
  // Dense but varied low-rise urban blocks with detailed façades.
  for(let i=0;i<34;i++){
    const side=i%2?1:-1, z=-145+i*8.5;
    const x=side*(16.5+rng(i+4)*11), w=5.2+rng(i+45)*4.4, h=4.8+rng(i+88)*8.5, d=5.5+rng(i+130)*3.8;
    detailBuilding(x,z,w,h,d,i);
  }
  // Power poles, ceramic insulators, transformers and overhead cables.
  for(let i=0;i<10;i++){
    const z=-138+i*30, x=i%2?11.5:-11.5, p=new THREE.Group();scene.add(p);p.position.set(x,0,z);
    box(p,0,4.6,0,.24,9.2,.24,material(0x5b5141,.9));
    box(p,0,8.85,0,2.2,.18,.2,metal);
    for(const dx of [-.9,-.3,.3,.9]){
      const ins=mesh(new THREE.CylinderGeometry(.12,.16,.32,12),material(0xd8d4bd,.3),dx,9.1,0,p);
      box(p,dx,9.35,0,.08,.2,.08,metal);
    }
    box(p,.25,6.6,.2,.85,1.15,.7,material(0x75827c,.35,.5));
    for(const dx of [-.85,-.28,.28,.85]){
      const curve=new THREE.CatmullRomCurve3([new THREE.Vector3(dx,9.2,0),new THREE.Vector3(dx*1.1,8.7,5),new THREE.Vector3(dx*1.1,8.7,10)]);
      mesh(new THREE.TubeGeometry(curve,18,.025,6,false),material(0x222b2a,.55,.25),0,0,0,p);
    }
  }
  // Side drains, segmented curbs, reflective road studs and painted crossing.
  for(const side of [-1,1]){
    box(scene,side*9.55,.04,-5,.22,.22,330,concrete);
    for(let z=-160;z<160;z+=2.4){
      box(scene,side*7.72,.13,z,.32,.22,2.25,material((Math.floor(z)%4===0)?0xb9b9ae:0x9e9f95,.9));
      box(scene,side*7.72,.245,z,.31,.025,2.22,trim);
    }
    for(let z=-150;z<150;z+=18){
      const stud=mesh(new THREE.BoxGeometry(.22,.045,.22),material(0xe7dca8,.35,.25),side*7.18,.12,z);
    }
  }
  for(let i=0;i<7;i++)box(scene,-6+i*2,.105,-24,.95,.035,3.8,material(0xe7e4d8,.8));
  // Tropical trees with layered crowns, branch structure, buttress roots and varied foliage.
  for(let i=0;i<76;i++){
    const side=rng(i+210)>.5?1:-1, x=side*(20+rng(i+300)*88), z=-154+rng(i+390)*305, s=.75+rng(i+480)*1.05;
    const g=new THREE.Group();scene.add(g);g.position.set(x,0,z);
    mesh(new THREE.CylinderGeometry(.16*s,.32*s,2.6*s,12),material(0x59402b,.96),0,1.3*s,0,g);
    for(let b=0;b<4;b++){
      const a=b*Math.PI/2, curve=new THREE.CatmullRomCurve3([new THREE.Vector3(0,1.25*s,0),new THREE.Vector3(Math.cos(a)*.55*s,2.15*s,Math.sin(a)*.55*s),new THREE.Vector3(Math.cos(a)*.9*s,2.55*s,Math.sin(a)*.9*s)]);
      mesh(new THREE.TubeGeometry(curve,8,.075*s,6,false),material(0x60452e),0,0,0,g);
    }
    for(let j=0;j<11;j++){
      const a=j*2.399, r=(.25+rng(i*17+j)*.8)*s;
      const crown=mesh(new THREE.IcosahedronGeometry((.65+rng(i+j*9)*.42)*s,2),leafMats[(i+j)%leafMats.length],Math.cos(a)*r,(2.65+rng(i+j*13)*1.1)*s,Math.sin(a)*r,g);
      crown.scale.set(1.12,.9,1.02);
    }
    for(let r=0;r<4;r++){
      const a=r*Math.PI/2;
      mesh(new THREE.ConeGeometry(.18*s,.95*s,7),material(0x65482f),Math.cos(a)*.34*s,.43*s,Math.sin(a)*.34*s,g).rotation.z=Math.cos(a)*-.55;
    }
  }
  // Tropical roadside plants, grass clumps, rocks and concrete utility covers.
  const grassMat=[0x476b39,0x66834a,0x385d35].map(c=>material(c,.98));
  for(let i=0;i<210;i++){
    const side=rng(i+700)>.5?1:-1,x=side*(9.9+rng(i+800)*5.2),z=-158+rng(i+900)*315,g=new THREE.Group();scene.add(g);
    g.position.set(x,0,z);const s=.35+rng(i+1000)*.7;
    for(let j=0;j<5;j++){
      const blade=mesh(new THREE.ConeGeometry(.12*s,.7*s,5),grassMat[j%3],(rng(i+j+1100)-.5)*.45,.35*s,(rng(i+j+1200)-.5)*.45,g);
      blade.rotation.z=(rng(i+j+1300)-.5)*.8;
    }
  }
  // Road signs, bollards, rubbish bins, kiosks and parked scooters.
  function roadSign(x,z,label,color){
    const g=new THREE.Group();scene.add(g);g.position.set(x,0,z);
    box(g,0,1.55,0,.12,3.1,.12,metal);
    box(g,0,3.0,.12,2.1,.85,.12,material(color,.55));
    box(g,0,3.0,.2,1.9,.65,.035,trim);
    const c=document.createElement('canvas');c.width=512;c.height=160;const ctx=c.getContext('2d');
    ctx.fillStyle='#173d30';ctx.fillRect(0,0,512,160);ctx.fillStyle='#f5f0d9';ctx.font='bold 46px sans-serif';ctx.textAlign='center';ctx.fillText(label,256,100);
    const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;
    mesh(new THREE.PlaneGeometry(1.9,.65),new THREE.MeshBasicMaterial({map:tex}),0,3.0,.225,g);
  }
  roadSign(-10.6,-55,'MEDAN',0x17583c);roadSign(10.6,75,'DELI SERDANG',0x17583c);
  for(let i=0;i<16;i++){
    const side=i%2?1:-1,x=side*(9.5+rng(i+1400)*2.2),z=-145+i*18;
    const g=new THREE.Group();scene.add(g);g.position.set(x,0,z);
    mesh(new THREE.CylinderGeometry(.12,.16,.85,12),material(0x26332e),0,.43,0,g);
    mesh(new THREE.CylinderGeometry(.125,.125,.13,12),material(0xe2e6db,.5),0,.78,0,g);
  }
  // Detailed depot loading bay: steel rack, pallets, hand trolley, sacks, extinguisher and fencing.
  const depotX=-18,depotZ=48, depotGroup=new THREE.Group();scene.add(depotGroup);depotGroup.position.set(depotX,0,depotZ);
  const rackMat=material(0x3f5149,.4,.65),lpgGreen=material(0x078342,.38,.12),labelMat=material(0xe9eee4,.7);
  for(let row=0;row<2;row++){
    const z=-5.25+row*1.1;
    for(let x=-5.1;x<=5.1;x+=1.7){
      box(depotGroup,x,.12,z,1.48,.18,.9,material(0x76533a));
      for(let slat=0;slat<4;slat++)box(depotGroup,x-.55+slat*.36,.23,z,.07,.1,.86,material(0x9a7049));
      const c=mesh(new THREE.CylinderGeometry(.3,.34,.9,32),lpgGreen,x,.78,z,depotGroup);
      mesh(new THREE.CylinderGeometry(.12,.12,.18,20),metal,x,1.32,z,depotGroup);
      mesh(new THREE.TorusGeometry(.31,.035,10,32),metal,x,1.15,z,depotGroup).rotation.x=Math.PI/2;
      box(depotGroup,x,.78,z+.345,.2,.28,.025,labelMat);
    }
  }
  // Loading platform safety rails and painted yellow-black bollards.
  for(const x of [-6.5,6.5]){
    box(depotGroup,x,.8,-3.8,.12,1.6,.12,rackMat);
    box(depotGroup,x,1.45,-3.8,.12,.12,5.4,metal);
    for(let j=0;j<4;j++)box(depotGroup,x,.18+j*.28,-3.8,.14,.12,5.2,j%2?material(0x202b27):material(0xe5b83c));
  }
  for(let i=0;i<4;i++){
    const x=-5.5+i*3.65;
    mesh(new THREE.CylinderGeometry(.13,.16,1.1,16),material(0xd1a52e),x,.55,5.9,depotGroup);
    mesh(new THREE.SphereGeometry(.14,12,8),trim,x,1.12,5.9,depotGroup);
  }
  // A-frame trolley and extinguisher near the depot entrance.
  const trolley=new THREE.Group();depotGroup.add(trolley);trolley.position.set(5.1,0,3.8);
  box(trolley,0,1.05,0,.08,2.1,.08,metal);box(trolley,.35,.18,0,.8,.12,.55,metal);
  for(const x of [-.18,.52])mesh(new THREE.TorusGeometry(.18,.055,10,20),rubberLike(),x,.2,.22,trolley).rotation.y=Math.PI/2;
  function rubberLike(){return material(0x202624,.95);}
  mesh(new THREE.CylinderGeometry(.14,.14,.72,18),material(0xc83226,.35),-1.1,.55,4.1,depotGroup);
  box(depotGroup,-1.1,.94,4.1,.19,.1,.19,metal);
}
