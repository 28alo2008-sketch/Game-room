const E = window.GameRoomStudio;
if (!E) throw new Error('GameRoomStudio API is unavailable');
const T = E.THREE;
const decorated = new WeakSet();

function mat(color, roughness=.5, metalness=0) {
  return new T.MeshStandardMaterial({color, roughness, metalness});
}
function box(parent,w,h,d,material,x,y,z) {
  const m = new T.Mesh(new T.BoxGeometry(w,h,d),material);
  m.position.set(x,y,z); m.castShadow=true; m.receiveShadow=true; parent.add(m);
  return m;
}
function strip(parent,w,d,color,x,y,z) {
  return box(parent,w,.018,d,new T.MeshStandardMaterial({
    color,emissive:color,emissiveIntensity:1.7,roughness:.3,metalness:.15
  }),x,y,z);
}
function decorate(g,key) {
  if (!g || decorated.has(g)) return g;
  decorated.add(g);
  const dark=mat('#101722',.3,.5), silver=mat('#8b9aaf',.24,.78);
  const blue=mat('#4b83ff',.28,.4);
  if (key==='pc') {
    for(let i=0;i<3;i++){
      const y=.82-i*.27;
      const ring=new T.Mesh(new T.TorusGeometry(.105,.009,8,32),blue);
      ring.position.set(.18,y,.365); g.add(ring);
      const hub=new T.Mesh(new T.CircleGeometry(.035,20),silver);
      hub.position.set(.18,y,.36); g.add(hub);
    }
    box(g,.24,.055,.025,silver,-.13,.13,.34);
  } else if(key==='chair') {
    const seam=mat('#52627b',.9);
    for(const x of [-.2,.2]) box(g,.012,.78,.012,seam,x,1.2,-.185);
    for(const x of [-.42,.42]) box(g,.12,.07,.5,dark,x,.83,.02);
  } else if(key==='desk') {
    box(g,1.85,.045,.045,dark,0,.74,-.34);
    for(let i=0;i<5;i++) box(g,.025,.018,.22,silver,-.7+i*.35,.755,-.34);
    strip(g,1.9,.025,'#4d83ff',0,.755,.39);
  } else if(key==='monitor') {
    box(g,1.29,.035,.035,silver,0,1.87,.01);
    box(g,.08,.025,.025,blue,0,1.87,.035);
  } else if(key==='keyboard') {
    box(g,.92,.018,.035,dark,0,.99,-.17);
  } else if(key==='console') {
    box(g,.035,.09,.035,silver,.29,.2,.12);
    strip(g,.32,.015,'#8fb8ff',0,.29,.02);
  } else if(key==='shelf') {
    for(const y of [.42,1.02,1.62]){
      const item=box(g,.62,.22,.2,mat('#26364b',.58),-.02,y,.015);
      box(item,.3,.015,.17,blue,0,.11,.02);
    }
  } else if(key==='plant') {
    const stem=new T.Mesh(new T.CylinderGeometry(.018,.025,.48,10),mat('#426e53',.9));
    stem.position.set(0,.55,0); g.add(stem);
  }
  return g;
}
for(const key of Object.keys(E.creators)){
  const original=E.creators[key];
  E.creators[key]=(...args)=>decorate(original(...args),key);
}

// Acoustic feature wall and architectural LED accents.
const wall=new T.Group();
const panel=mat('#111c2e',.82,.08), edge=mat('#354866',.4,.55);
const z=-E.roomD/2+.095;
for(let i=0;i<7;i++){
  const x=(i-3)*.72;
  box(wall,.57,1.65,.075,panel,x,1.45,z);
  box(wall,.018,1.58,.012,edge,x-.27,1.45,z+.045);
  if(i%2===0) strip(wall,.48,.018,'#397dff',x,.67,z+.05);
}
for(let i=0;i<3;i++) box(wall,.035,2.15,.035,edge,-1.55+i*1.55,1.55,z+.08);
E.scene.add(wall);

const blueFill=new T.PointLight('#6a8fff',17,Math.max(E.roomW,E.roomD)*1.7,2);
blueFill.position.set(0,2.85,-E.roomD*.25); E.scene.add(blueFill);
const warmFill=new T.PointLight('#ffb77a',10,8,2);
warmFill.position.set(-E.roomW*.32,2.1,E.roomD*.35); E.scene.add(warmFill);

E.floorMat.roughness=.72;
E.floorMat.metalness=.04;
E.renderer.toneMappingExposure=1.18;
E.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
console.info('Cinematic detail layer loaded');
