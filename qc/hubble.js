// Hubble-style chrome satellite, built in code (shared by hubble_chrome.html look + qc.html). Tube axis = +y.
export function hubble(T,aniso=8){
const P=(o)=>new T.MeshPhysicalMaterial(Object.assign({color:0xf2f4f8,metalness:1,roughness:.07,clearcoat:1,clearcoatRoughness:.03,side:T.DoubleSide},o));
const chrome=P(),satin=P({roughness:.18,color:0xdfe3ea}),dark=P({color:0x4a5059,roughness:.3}),inner=new T.MeshStandardMaterial({color:0x050608,roughness:.9,side:T.BackSide});
const H=new T.Group();const add=(g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);H.add(o);return o};
const N=160,RA=1.05,RF=.9,TOP=4;// aft radius, forward radius, tube top; 160 sides = no visible facets
add(new T.CylinderGeometry(RA,RA,2.4,N,1,true),satin,0,-1.2);add(new T.CylinderGeometry(RF,RA,.15,N,1,true),chrome,0,.075);
add(new T.CylinderGeometry(RF,RF,TOP-.15,N,1,true),chrome,0,(TOP+.15)/2);add(new T.CylinderGeometry(RF-.02,RF-.02,TOP,N,1,true),inner,0,TOP/2);
add(new T.SphereGeometry(RA,N,24,0,Math.PI*2,Math.PI*.62,Math.PI*.38),new T.MeshPhysicalMaterial({color:0x9fc8ff,metalness:0,roughness:.03,clearcoat:1,transparent:true,opacity:.45,side:T.DoubleSide}),0,-2.4+RA*.37);// rounded aft bulkhead
const bolts=[];const ring=(R,y,t,b)=>{const o=add(new T.TorusGeometry(R,t,12,N),chrome,0,y);o.rotation.x=Math.PI/2;for(let i=0;i<b;i++){const a=i/b*Math.PI*2;bolts.push([(R+t)*Math.cos(a),y+t*1.8,(R+t)*Math.sin(a)])}};
[.6,1.5,2.4,3.3].forEach(y=>ring(RF,y,.022,0));ring(RF+.01,TOP,.05,64);ring(RA,-2.4,.04,48);ring(RA,0,.04,48);ring(RA,-1.2,.02,0);
// equipment bay doors: curved plates + handrails + corner bolts
for(let i=0;i<8;i++){const a=(i+.5)/8*Math.PI*2,w=.62;[-1.8,-.6].forEach(y=>{add(new T.CylinderGeometry(RA+.02,RA+.02,1.0,48,1,true,Math.PI/2-a-w/2,w),chrome,0,y);
 const h=new T.Group();h.position.y=y+.3;h.rotation.y=-(a-.18);H.add(h);const rail=new T.Mesh(new T.TorusGeometry(RA+.07,.012,8,24,.36),dark);rail.rotation.x=Math.PI/2;h.add(rail);
 [-.44,.44].forEach(dy=>[-.27,.27].forEach(da=>bolts.push([(RA+.02)*Math.cos(a+da),y+dy,(RA+.02)*Math.sin(a+da)])))})}
const bm=new T.InstancedMesh(new T.CylinderGeometry(.018,.018,.02,10).rotateX(Math.PI/2),dark,bolts.length),d=new T.Object3D();bolts.forEach(([x,y,z],i)=>{d.position.set(x,y,z);d.lookAt(x*2,y,z*2);d.updateMatrix();bm.setMatrixAt(i,d.matrix)});H.add(bm);
// aperture door closed; Earth is watched through the glass dome at the bottom (faces Earth)
const hinge=new T.Group();hinge.position.set(-RF,TOP+.03,0);hinge.rotation.z=0;H.add(hinge);const lid=new T.Mesh(new T.CylinderGeometry(RF,RF,.05,N),satin);lid.position.x=RF;hinge.add(lid);
const dishes=[];[-1,1].forEach(k=>{add(new T.CylinderGeometry(.03,.03,1,12),dark,0,-1.2,k*(RA+.5)).rotation.x=Math.PI/2;{const o=add(new T.SphereGeometry(.45,64,16,0,Math.PI*2,0,.7),satin,0,-1.2,k*(RA+1.2));o.userData.k=k;dishes.push(o)}});// antennas
// solar cell texture: blue cells, fine lines, silver bus bars
const cv=document.createElement('canvas');cv.width=512;cv.height=1024;const g=cv.getContext('2d');g.fillStyle='#b9c0cc';g.fillRect(0,0,512,1024);const C=6,R=14,cw=512/C,ch=1024/R;
for(let i=0;i<C;i++)for(let j=0;j<R;j++){const x=i*cw+3,y=j*ch+3,w=cw-6,h=ch-6,gr=g.createLinearGradient(x,y,x+w,y+h);gr.addColorStop(0,'#1b3d86');gr.addColorStop(1,'#0c1f52');g.fillStyle=gr;g.fillRect(x,y,w,h);
 g.fillStyle='rgba(150,180,255,.22)';for(let k=y+4;k<y+h;k+=6)g.fillRect(x,k,w,1);g.fillStyle='#9aa6b8';g.fillRect(x+w*.33,y,2,h);g.fillRect(x+w*.66,y,2,h)}
const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=aniso;
const cell=new T.MeshPhysicalMaterial({map:tex,emissiveMap:tex,emissive:0xffffff,emissiveIntensity:.18,metalness:.3,roughness:.28,clearcoat:1,clearcoatRoughness:.05});// emissive keeps blue from every angle
const PW=1.25,PH=2.8,GAP=.12,LEN=.5+4*(PW+GAP),wings=[];
[-1,1].forEach(k=>{const w=new T.Group();w.position.set(k*RA,-.6,0);w.rotation.x=.25;H.add(w);wings.push([w,k]);
 const mast=new T.Mesh(new T.CylinderGeometry(.04,.04,LEN,16),chrome);mast.rotation.z=Math.PI/2;mast.position.set(k*LEN/2,0,-.07);w.add(mast);
 for(let i=0;i<4;i++){const cx=k*(.5+i*(PW+GAP)+PW/2);const f=new T.Mesh(new T.BoxGeometry(PW+.05,PH+.05,.02),chrome);f.position.set(cx,0,0);w.add(f);
  const p=new T.Mesh(new T.BoxGeometry(PW,PH,.03),[satin,satin,satin,satin,cell,cell]);p.position.x=cx;w.add(p);
  if(i<3)[-PH/2+.15,0,PH/2-.15].forEach(y=>{const b=new T.Mesh(new T.BoxGeometry(GAP+.04,.08,.05),dark);b.position.set(cx+k*(PW/2+GAP/2),y,-.02);w.add(b)})}});
H.updateMatrixWorld(true);const tips=[new T.Vector3(0,TOP+.05,0),new T.Vector3(0,-2.4-.05,0)];wings.forEach(([w,k])=>[PH/2,-PH/2].forEach(y=>tips.push(w.localToWorld(new T.Vector3(k*(LEN-.04),y,0)))));
const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),gl=x.createRadialGradient(32,32,0,32,32,32);gl.addColorStop(0,'#fff');gl.addColorStop(.2,'#f22');gl.addColorStop(1,'rgba(255,0,0,0)');x.fillStyle=gl;x.fillRect(0,0,64,64);const glow=new T.CanvasTexture(c),beeps=[];
tips.forEach(q=>{const sp=new T.Sprite(new T.SpriteMaterial({map:glow,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}));sp.position.copy(q);sp.scale.setScalar(.5);sp.userData.ph=beeps.length*1.7;H.add(sp);beeps.push(sp)});
const tick=ms=>{dishes.forEach(o=>{const k=o.userData.k;o.rotation.set(-k*Math.PI/2+Math.sin(ms/2200+k)*.35,0,Math.sin(ms/3100+k)*.6)});beeps.forEach(sp=>{sp.material.opacity=.15+.85*Math.pow(Math.max(0,Math.sin(ms/250+sp.userData.ph)),30)})};
return {H,tick}}
