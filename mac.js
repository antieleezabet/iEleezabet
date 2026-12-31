import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {actor} from './actor.mjs'
const r=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true}),scene=new T.Scene(),cam=new T.OrthographicCamera(-.399,.399,.57,-.57,.01,8)
r.setSize(420,600);cam.position.z=2
const key=new T.DirectionalLight(0xfff4eb,2.05);key.position.set(-2,4,4)
const rim=new T.DirectionalLight(0xffedde,2);rim.position.set(2,3,-3)
scene.add(key,rim,new T.HemisphereLight(0xffffff,0xffefe6,1.83))
let data=atob(window.model);window.model=null
const raw=new Uint8Array(data.length);for(let i=0;i<data.length;i++)raw[i]=data.charCodeAt(i);data=null
new GLTFLoader().parse(raw.buffer,'',g=>{
 scene.add(g.scene);let pose=actor(g)
 const out=document.createElement('canvas'),ctx=out.getContext('2d')

let flight=null,lastTime=-1
window.env=[0.0228, 0.0654, 0.0477, 0.0328, 0.035, 0.0302, 0.0229, 0.0184, 0.0451, 0.0728, 0.0632, 0.0709, 0.063, 0.0633, 0.0362, 0.035, 0.0493, 0.0585, 0.0579, 0.0506, 0.0574, 0.0555, 0.0584, 0.0741, 0.0774, 0.0825, 0.0652, 0.0697, 0.073, 0.0674, 0.0667, 0.0652, 0.0642, 0.068, 0.0728, 0.0633, 0.0798, 0.0664, 0.0267, 0.0212, 0.0374, 0.0446, 0.0351, 0.0402, 0.0381, 0.0361, 0.1312, 0.1604, 0.146, 0.1007, 0.0766, 0.1026, 0.0912, 0.0666, 0.04, 0.0325, 0.026, 0.0241, 0.0086, 0.0033, 0.0015, 0.0008, 0.0006, 0.0008, 0.0007, 0.0005, 0.0006, 0.0006, 0.0005, 0.0006, 0.0004, 0.0004, 0.0011, 0.0017, 0.0013, 0.0015, 0.001, 0.0007, 0.0007, 0.0005, 0.0006, 0.0006, 0.0005, 0.0004, 0.0004, 0.0005, 0.0005, 0.0006, 0.0005, 0.0004, 0.0006, 0.0006, 0.0004, 0.0005, 0.0005, 0.0004, 0.0003, 0.0009, 0.0017, 0.0012, 0.0015, 0.001, 0.0006, 0.0006, 0.0005, 0.0005, 0.0004, 0.0004, 0.0003, 0.0004, 0.0004, 0.0004, 0.0004, 0.0005, 0.0006, 0.0007, 0.0004, 0.0005, 0.0005, 0.0004, 0.0004, 0.0004, 0.0009, 0.0019, 0.001, 0.0015, 0.001, 0.0006, 0.0006, 0.0005, 0.0004, 0.0005, 0.0005, 0.0004, 0.0004, 0.0005, 0.0007, 0.0006, 0.0005, 0.0006, 0.0005, 0.0005, 0.0006, 0.0007, 0.0007, 0.0006, 0.0005, 0.0013, 0.0018, 0.0012, 0.0017, 0.0015, 0.0008, 0.0011, 0.0009, 0.0007, 0.0007, 0.0007, 0.0007, 0.0006, 0.0007, 0.0005, 0.0005, 0.0006, 0.0006, 0.0007, 0.0007, 0.0007, 0.0006, 0.0005, 0.0005, 0.0004, 0.0009, 0.002, 0.0012, 0.0017, 0.0011, 0.0009, 0.0008, 0.0007, 0.0006, 0.0005, 0.0006, 0.0004, 0.0004, 0.0006, 0.0005, 0.0005, 0.0007, 0.0006, 0.0006, 0.0006, 0.0006, 0.0005, 0.0006, 0.0004, 0.0005, 0.0011, 0.0017, 0.0013, 0.0016, 0.0012, 0.0006, 0.0008, 0.0005, 0.0004, 0.0005, 0.0006, 0.0005, 0.0005, 0.0005, 0.0004, 0.0004, 0.0009, 0.0427, 0.0438, 0.0498, 0.0511, 0.0408, 0.0737, 0.1057, 0.1339, 0.1744, 0.1719, 0.1879, 0.1819, 0.1725, 0.1528, 0.1299, 0.0639, 0.0289, 0.0122, 0.014, 0.0336, 0.0975, 0.0378, 0.0379, 0.0525, 0.115, 0.114, 0.0936, 0.0975, 0.014, 0.0095, 0.0076, 0.01, 0.0129, 0.0141, 0.0125, 0.0145, 0.019, 0.0182, 0.0139, 0.0095, 0.0101, 0.0479, 0.146, 0.1413, 0.1216, 0.1458, 0.1762, 0.1619, 0.0939, 0.1098, 0.1088, 0.1191, 0.0943, 0.0464, 0.0517, 0.0293, 0.0204, 0.0076, 0.0246, 0.0476, 0.0556, 0.0586, 0.0878, 0.0743, 0.041, 0.0326, 0.027, 0.0532, 0.0768, 0.0514, 0.1286, 0.0985, 0.1186, 0.0772, 0.0166, 0.0062, 0.0087, 0.0372, 0.063, 0.067, 0.0718, 0.0733, 0.1138, 0.0483, 0.0691, 0.0872, 0.0371, 0.1084, 0.095, 0.1278, 0.1064, 0.1017, 0.1033, 0.0972, 0.0777, 0.0792, 0.062, 0.0216, 0.0137, 0.0089, 0.008, 0.0082, 0.0064, 0.0065, 0.0058, 0.0036]
const b=new T.Group();scene.add(b)
function part(profile,color,opacity=1){
 const obj=new T.Mesh(new T.LatheGeometry(profile.map(([x,y])=>new T.Vector2(x,y)),40),new T.MeshPhongMaterial({color,transparent:true,opacity,shininess:85,specular:0xffffff,side:T.DoubleSide,depthWrite:false}))
 obj.userData.alpha=opacity;b.add(obj)
}
part([[0,-.129],[.023,-.129],[.027,-.124],[.027,-.056],[.024,-.046],[.010,-.028],[.0078,-.021],[.0078,.021]],0x82d8ee,.34)
for(let y of [-.124,-.117,-.112,-.072,-.066,-.06])part([[.027,y],[.028,y+.0015],[.027,y+.003]],0x6ab2c8,.55)
part([[.0272,-.107],[.0272,-.079]],0x2983ad,.86);part([[.0274,-.085],[.0274,-.082]],0xffffff)
part([[0,.018],[.01,.018],[.01,.035],[0,.035]],0x126bb0)
const neck=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),Math.PI/2)
window.hold=(p,q)=>{if(!flight){b.position.copy(p);b.quaternion.copy(q).multiply(neck)}}
window.level=t=>Math.min(1,window.env[Math.floor(t*50)]*6||0)

const air=new T.Scene(),lens=new T.OrthographicCamera(-.092,.092,.092,-.092,.01,8)
lens.position.z=2;air.add(key.clone(),rim.clone(),new T.HemisphereLight(0xffffff,0xffefe6,1.83))
const tile=document.createElement('canvas'),tc=tile.getContext('2d')
function begin(t,X,Y,W,H,h,sign){
 const k=h/1.14
 const c=new T.Vector3(0,-.047,0).applyQuaternion(b.quaternion).add(b.position)
 flight={x:X+sign*c.x*k,y:Y-c.y*k,vx:sign*W*1.48,vy:-H*1.15,angle:b.rotation.z*sign,spin:-sign*14,t:1.32}
 const dt=2.24-1.32
 Object.assign(flight,{ox:flight.x,oy:flight.y,oa:flight.angle,sign,dt,land:H*.58,arc:Math.min(.24*H,.68*Math.min(flight.y,H*.58)-.08*h)})
 for(const child of b.children)child.position.y=.047
 air.add(b);b.position.set(0,0,0)
}
function step(f,t,W,H,h){
 const k=h/1.14
 if(f.t<2.24){
  f.t=Math.min(t,2.24)
  const u=(f.t-1.32)/f.dt
  f.angle=f.oa+f.spin*f.dt*u
  const rx=k*(.082*Math.abs(Math.sin(f.angle))+.028*Math.abs(Math.cos(f.angle)))
  const dest=f.sign===1?W-rx:rx
  f.x=f.ox+(dest-f.ox)*u
  f.y=f.oy+(f.land-f.oy)*u-4*f.arc*u*(1-u)
  f.vx=-.78*(dest-f.ox)/f.dt
  f.vy=(f.land-f.oy+4*f.arc)/f.dt
  if(f.t>=2.24)f.spin*=-.82
 }
 while(f.t<t){
  const dt=Math.min(.004,t-f.t);f.t+=dt
  f.vy+=H*3.3*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.angle+=f.spin*dt
  const s=Math.abs(Math.sin(f.angle)),c=Math.abs(Math.cos(f.angle))
  const rx=k*(.082*s+.028*c),ry=k*(.082*c+.028*s)
  if(f.x<rx||f.x>W-rx){f.vx=(f.x<rx?1:-1)*Math.abs(f.vx)*.77;f.x=Math.max(rx,Math.min(W-rx,f.x));f.spin*=-.86}
  if(f.y<ry||f.y>H-ry){f.vy=(f.y<ry?1:-1)*Math.abs(f.vy)*.68;f.y=Math.max(ry,Math.min(H-ry,f.y));f.vx*=.93;f.spin*=.91}
 }
}
function animate(mode,t,yaw,dir,w,h,X,Y,W,H){
 const throwing=mode===9,sign=X>W/2?-1:1
 if(!throwing||t<lastTime){
  if(flight){scene.add(b);for(const child of b.children)child.position.y=0}
  flight=null
 }
 lastTime=t;b.visible=throwing
 if(throwing){
  yaw=0;dir=(.30+.91*Math.min(1,Math.max(0,(t-1.05)/.38)))*Math.min(1,t*2,Math.max(0,(3.42-t)*.79))
  b.scale.setScalar(Math.min(1,t*4))
  for(const c of b.children)c.material.opacity=c.userData.alpha*T.MathUtils.clamp((8.865-t)*1.9,0,1)
 }
 pose(['Idle','Walk','Spit','Idle','Idle','Live','Outburst','Carry','Land','Throw'][mode],t,1/24,yaw,dir)
 if(throwing&&t>=1.32&&!flight)begin(t,X,Y,W,H,h,sign)
 r.render(scene,cam)
 let result
 if((!throwing||sign===1)&&r.domElement.width===w&&r.domElement.height===h)result=r.domElement.toDataURL()
 else{
 ctx.clearRect(0,0,w,h);ctx.save()
 if(throwing&&sign<0){ctx.translate(w,0);ctx.scale(-1,1)}
 ctx.drawImage(r.domElement,0,0,w,h);ctx.restore();result=out.toDataURL()
 }
 let png=result.split(',')[1]
 if(!flight)return png
 step(flight,t,W,H,h)
 b.rotation.set(0,0,flight.angle)
 const n=Math.ceil(.184*h/1.14)
 tile.width=tile.height=n;r.setViewport(0,0,n,n);r.render(air,lens)
 tc.drawImage(r.domElement,0,r.domElement.height-n,n,n,0,0,n,n);r.setViewport(0,0,r.domElement.width,r.domElement.height)
 return [png,Math.round(flight.x-n/2),Math.round(flight.y-n/2),n,tile.toDataURL().split(',')[1]].join('|')
}
 window.drawPet=(mode,time,yaw,dir,w,h,X,Y,W,H)=>{
 if(out.width!==w||out.height!==h){
 out.width=w;out.height=h
 r.setSize(Math.max(420,w),Math.max(600,h),false)
 ctx.imageSmoothingQuality='high'
 }
 return animate(mode,time,yaw,dir,w,h,X,Y,W,H)
 }
},console.error)
