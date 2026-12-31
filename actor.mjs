import * as T from 'three'
function plank(){
 const geo=new T.BufferGeometry(),P=[],C=[],I=[]
 function box(x,y,z,w,h,d,c){
 const a=P.length/3
 for(let i=0;i<8;i++){P.push(x+(i&1?w:-w)/2,y+(i&2?h:-h)/2,z+(i&4?d:-d)/2);C.push(...c)}
 for(const k of [4,5,7,4,7,6,0,2,3,0,3,1,0,1,5,0,5,4,2,6,7,2,7,3,1,3,7,1,7,5,0,4,6,0,6,2])I.push(a+k)
 }
 const brown=[.24,.082,.023],cream=[1,.91,.68]

 box(0,.225,0,.52,.231,.046,brown)
 for(let i=0;i<16;i++){
 let k=.85+.12*Math.sin(i*12.1)+.04*Math.cos(i*4)
 box(0,.132+i*.0124,.025,.494,.0127,.009,[.48*k,.198*k,.06*k])
 }
 for(let x of [-.226,.226])for(let y of [.15,.30])box(x,y,.033,.012,.012,.009,[.085,.031,.016])
 function stroke(x,y,w,h){box(x,y,.038,w,h,.016,cream)}
 stroke(-.165,.225,.026,.126);stroke(-.14,.175,.075,.026)
 stroke(-.065,.225,.026,.126)
 for(let i=0;i<14;i++)for(let sign of [-1,1])stroke(.023+sign*(.004+i*.0028),.173+i*.008,.024,.022)
 stroke(.108,.225,.026,.126);for(let y of [.175,.225,.275])stroke(.14,y,.086,.025)
 geo.setAttribute('position',new T.Float32BufferAttribute(P,3));geo.setAttribute('color',new T.Float32BufferAttribute(C,3));geo.setIndex(I);geo.computeVertexNormals()
 return new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,roughness:.82}))
}
export function alternator(){let next='Spit';return busy=>{if(busy)return null;let n=next;next=n==='Spit'?'Outburst':'Spit';return n}}
const phon=[[0.521, 0.683], [0.65, 0.721], [0.667, 0.723], [0.513, 0.747], [0.47, 0.83], [0.442, 0.832], [0.363, 0.944], [0.333, 1.0], [0.617, 1.0], [0.749, 1.0], [0.775, 1.0], [0.762, 0.792], [0.771, 0.755], [0.715, 0.859], [0.596, 0.984], [0.511, 1.0], [0.618, 1.0], [0.688, 1.0], [0.684, 1.0], [0.671, 1.0], [0.67, 1.0], [0.689, 1.0], [0.722, 1.0], [0.791, 1.0], [0.879, 0.94], [0.866, 0.772], [0.812, 0.658], [0.764, 0.638], [0.803, 0.605], [0.818, 0.59], [0.777, 0.601], [0.729, 0.633], [0.768, 0.631], [0.78, 0.618], [0.8, 0.611], [0.8, 0.572], [0.82, 0.519], [0.759, 0.49], [0.549, 0.483], [0.377, 0.579], [0.513, 0.636], [0.549, 0.697], [0.524, 0.792], [0.503, 0.91], [0.504, 0.915], [0.649, 0.629], [1.0, 0.299], [1.0, 0.228], [1.0, 0.195], [1.0, 0.205], [0.935, 0.239], [0.991, 0.239], [0.968, 0.235], [0.812, 0.267], [0.599, 0.308], [0.474, 0.317], [0.423, 0.26], [0.334, 0.255], [0.224, 0.225], [0.0, 0.254], [0.0, 0.389], [0.0, 0.653], [0.0, 0.755], [0.0, 0.535], [0.0, 0.424], [0.0, 0.302], [0.0, 0.288], [0.0, 0.297], [0.0, 0.317], [0.0, 0.402], [0.0, 0.44], [0.0, 0.666], [0.0, 0.326], [0.0, 0.199], [0.0, 0.164], [0.0, 0.138], [0.0, 0.134], [0.0, 0.195], [0.0, 0.213], [0.0, 0.199], [0.0, 0.199], [0.0, 0.198], [0.0, 0.242], [0.0, 0.306], [0.0, 0.432], [0.0, 0.446], [0.0, 0.27], [0.0, 0.238], [0.0, 0.239], [0.0, 0.257], [0.0, 0.245], [0.0, 0.228], [0.0, 0.24], [0.0, 0.24], [0.0, 0.219], [0.0, 0.219], [0.0, 0.74], [0.0, 0.334], [0.0, 0.176], [0.0, 0.12], [0.0, 0.099], [0.0, 0.097], [0.0, 0.163], [0.0, 0.188], [0.0, 0.175], [0.0, 0.182], [0.0, 0.206], [0.0, 0.217], [0.0, 0.306], [0.0, 0.45], [0.0, 0.465], [0.0, 0.32], [0.0, 0.26], [0.0, 0.224], [0.0, 0.228], [0.0, 0.245], [0.0, 0.258], [0.0, 0.248], [0.0, 0.227], [0.0, 0.206], [0.0, 0.176], [0.0, 0.658], [0.0, 0.304], [0.0, 0.171], [0.0, 0.125], [0.0, 0.099], [0.0, 0.094], [0.0, 0.141], [0.0, 0.164], [0.0, 0.167], [0.0, 0.164], [0.0, 0.157], [0.0, 0.141], [0.0, 0.19], [0.0, 0.372], [0.0, 0.308], [0.0, 0.15], [0.0, 0.132], [0.0, 0.153], [0.0, 0.192], [0.0, 0.255], [0.0, 0.244], [0.0, 0.197], [0.0, 0.189], [0.0, 0.189], [0.0, 0.181], [0.0, 0.455], [0.0, 0.262], [0.0, 0.18], [0.0, 0.176], [0.0, 0.143], [0.0, 0.127], [0.0, 0.166], [0.0, 0.176], [0.0, 0.171], [0.0, 0.185], [0.0, 0.198], [0.0, 0.195], [0.0, 0.211], [0.0, 0.275], [0.0, 0.283], [0.0, 0.219], [0.0, 0.209], [0.0, 0.209], [0.0, 0.209], [0.0, 0.207], [0.0, 0.17], [0.0, 0.157], [0.0, 0.173], [0.0, 0.187], [0.0, 0.208], [0.0, 0.765], [0.0, 0.317], [0.0, 0.2], [0.0, 0.158], [0.0, 0.136], [0.0, 0.137], [0.0, 0.207], [0.0, 0.223], [0.0, 0.251], [0.0, 0.252], [0.0, 0.274], [0.0, 0.381], [0.0, 0.431], [0.0, 0.462], [0.0, 0.358], [0.0, 0.261], [0.0, 0.24], [0.0, 0.228], [0.0, 0.249], [0.0, 0.25], [0.0, 0.214], [0.0, 0.245], [0.0, 0.249], [0.0, 0.273], [0.0, 0.302], [0.0, 0.586], [0.0, 0.36], [0.0, 0.305], [0.0, 0.294], [0.0, 0.185], [0.0, 0.155], [0.0, 0.218], [0.0, 0.246], [0.0, 0.232], [0.0, 0.251], [0.0, 0.251], [0.0, 0.235], [0.0, 0.255], [0.0, 0.32], [0.0, 0.32], [0.0, 0.248], [0.0, 0.394], [0.239, 1.0], [0.477, 1.0], [0.581, 1.0], [0.638, 1.0], [0.623, 1.0], [0.58, 0.935], [0.82, 0.501], [1.0, 0.318], [1.0, 0.253], [1.0, 0.239], [1.0, 0.245], [1.0, 0.251], [1.0, 0.243], [1.0, 0.234], [1.0, 0.226], [1.0, 0.231], [0.916, 0.244], [0.47, 0.257], [0.294, 0.244], [0.24, 0.335], [0.585, 0.277], [0.81, 0.321], [0.786, 0.335], [0.508, 0.408], [0.733, 0.552], [1.0, 0.593], [1.0, 0.614], [1.0, 0.622], [0.912, 0.554], [0.662, 0.503], [0.135, 0.582], [0.121, 1.0], [0.137, 1.0], [0.19, 1.0], [0.208, 1.0], [0.208, 1.0], [0.221, 1.0], [0.278, 0.679], [0.285, 0.3], [0.226, 0.14], [0.167, 0.109], [0.162, 1.0], [0.829, 0.432], [1.0, 0.288], [1.0, 0.217], [1.0, 0.229], [1.0, 0.251], [1.0, 0.254], [1.0, 0.266], [1.0, 0.336], [0.987, 0.42], [1.0, 0.384], [1.0, 0.365], [0.959, 0.398], [0.753, 0.703], [0.602, 1.0], [0.486, 1.0], [0.336, 1.0], [0.172, 1.0], [0.401, 0.247], [0.588, 0.187], [0.665, 0.327], [0.746, 0.437], [0.894, 0.355], [0.84, 0.27], [0.573, 0.156], [0.481, 0.092], [0.469, 0.159], [0.711, 0.219], [0.773, 0.27], [0.823, 0.36], [1.0, 0.389], [1.0, 0.413], [1.0, 0.408], [0.932, 0.347], [0.503, 0.229], [0.146, 0.539], [0.226, 0.568], [0.523, 0.234], [0.692, 0.128], [0.771, 0.132], [0.798, 0.133], [0.91, 0.22], [0.967, 0.264], [0.89, 0.299], [0.631, 0.377], [0.83, 0.362], [0.886, 0.345], [0.913, 0.335], [1.0, 0.396], [1.0, 0.48], [1.0, 0.523], [1.0, 0.535], [1.0, 0.513], [1.0, 0.507], [0.88, 0.504], [0.85, 0.439], [0.755, 0.378], [0.484, 0.554], [0.225, 1.0], [0.139, 1.0], [0.101, 1.0], [0.09, 1.0], [0.066, 1.0], [0.039, 1.0], [0.007, 1.0], [0.0, 1.0], [0.0, 1.0], [0.0, 1.0]]
export function actor(g){
 const root=g.scene,find=n=>root.getObjectByName(n),head=find('head'),arm=find('arm1'),el=find('elbow1'),w=find('Wrist'),spine=find('spine')
 const board=plank(),drop=new T.Mesh(new T.SphereGeometry(.009,12,8),new T.MeshStandardMaterial({color:0x82c6e4,transparent:true}))
 root.add(board,drop)
 let face,red,inside
 root.traverse(o=>{
 if(!o.morphTargetInfluences?.length)return
 if(!o.geometry.attributes.uv){inside=o;return}
 face=o;let pos=o.geometry.attributes.position
 red=new T.BufferAttribute(new Float32Array(pos.count*3).fill(1),3)
 o.geometry.setAttribute('color',red);o.material=o.material.clone();o.material.vertexColors=true
 })
 // Spread flexion across the back of the knee, keeping the patella firmer.
 const {position:rest,skinIndex:bone,skinWeight:weight}=face.geometry.attributes
 for(let i=0;i<rest.count;i++){
  const y=rest.getY(i),z=rest.getZ(i)
  if(y<-.325||y>-.165)continue
  const back=1-T.MathUtils.smoothstep(z,-.028,.035)
  const u=T.MathUtils.smoothstep(y,-.275-.05*back,-.185+.02*back)
  const thigh=rest.getX(i)<0?3:8
  bone.setXYZW(i,thigh,thigh+1,0,0);weight.setXYZW(i,u,1-u,0,0)
 }
 for(const map of [face.material.map,face.material.normalMap,face.material.roughnessMap]){
  if(map){map.anisotropy=4;map.generateMipmaps=true;map.minFilter=T.LinearMipmapLinearFilter;map.needsUpdate=true}
 }
 const cheeks=[],p=face.geometry.attributes.position
 for(let i=0;i<p.count;i++){let x=Math.abs(p.getX(i)),y=p.getY(i),z=p.getZ(i)
 if(z>.059&&x<.072&&y>.302&&y<.338)cheeks.push([i,Math.exp(-(((x-.043)/.022)**2+((y-.322)/.013)**2))])}
 const mix=new T.AnimationMixer(root),acts=Object.fromEntries(g.animations.map(c=>[c.name,mix.clipAction(c).play()]))
 acts.Outburst.setLoop(T.LoopOnce,1);acts.Outburst.clampWhenFinished=true
 let hand
 root.traverse(o=>{if(o.isSkinnedMesh&&!o.morphTargetInfluences?.length&&o.geometry.attributes.uv)hand=o})
 const stick=new T.Mesh(new T.CylinderGeometry(.020,.020,.219,24),new T.MeshStandardMaterial({color:0x965127,roughness:.8}))
 stick.position.y=.018;board.add(stick)
 const geo=hand.geometry,pos=geo.attributes.position,base=pos.array.slice(),norm=geo.attributes.normal.array.slice()
 const digits=Array.from({length:8},(_,i)=>find((i%2?'Tip':'Digit')+Math.floor(i/2)))
 let prev=-1
 function grip(q){
 if(q===prev)return
 prev=q;pos.array.set(base)
 if(q===0)geo.attributes.normal.array.set(norm)
 else{
 for(let i=0;i<pos.count;i++){
 let x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i)
 let thumb=sm((.163-x)/.011)*sm((z-.029)/.012)*sm((-.032-y)/.018)
 x+=.003*thumb;y-=.003*thumb;z-=.004*thumb
 const angle=Math.max(0,(-y-.060)/.0145)
 if(angle>0&&x>.16){
 let r=.0135+(x-.173)*.94
 x=.1585+r*Math.cos(angle);y=-.060-r*Math.sin(angle)
 }
 let dx=x-.1585,dy=y+.060,r=Math.hypot(dx,dy)
 if(r<.00781){x=.1585+.00781*dx/(r||1);y=-.060+.00781*dy/(r||1)}
 pos.setXYZ(i,base[i*3]+q*(x-base[i*3]),base[i*3+1]+q*(y-base[i*3+1]),base[i*3+2]+q*(z-base[i*3+2]))
 }
 geo.computeVertexNormals()
 }
 pos.needsUpdate=geo.attributes.normal.needsUpdate=true
 }
 let lift=0,turn=0
 const legs=['thigh-1','shin-1','thigh1','shin1','arm-1'].map(find)
 const soles=[],point=new T.Vector3()
 for(let i=0;i<p.count;i++)if(p.getY(i)<-.476)soles.push(i)
 const joints=[...legs,head,spine,arm,el,w,...digits],save=joints.map(j=>j.quaternion.clone())
 let savedMorph=face.morphTargetInfluences.slice();let old=0,walk=0,cry=0,last='',clock=0
 const clamp=x=>Math.min(1,Math.max(0,x)),sm=x=>clamp(x)**2*(3-2*clamp(x))
 return (mode,t,dt,yaw=0,dir=0)=>{
 joints.forEach((j,i)=>j.quaternion.copy(save[i]))
 face.morphTargetInfluences.splice(0,6,...savedMorph)
 const blend=1-Math.exp(-dt*18);clock+=dt;walk+=((mode==='Walk'?1:0)-walk)*blend;cry+=((mode==='Outburst'?1:0)-cry)*blend
 if(mode==='Outburst'&&last!==mode)acts.Outburst.reset().play()
 last=mode
 acts.Idle.time=clock%4;acts.Walk.time=mode==='Walk'?t%acts.Walk.getClip().duration:(acts.Walk.time+dt)%acts.Walk.getClip().duration
 if(mode==='Outburst')acts.Outburst.time=Math.min(3.999,t)
 acts.Walk.setEffectiveWeight(walk);acts.Idle.setEffectiveWeight(Math.max(0,1-cry-walk));acts.Outburst.setEffectiveWeight(cry);mix.update(0)
 savedMorph=face.morphTargetInfluences.slice()
 joints.forEach((j,i)=>save[i].copy(j.quaternion))
 const flush=mode==="Throw"?.52*sm((t-2.25)/.55)*sm((8.77-t)/.65):mode==='Outburst'?sm((t-.42)/.6)*sm((3.8-t)/.7):0
 if(flush!==old){for(let [i,k] of cheeks)red.setXYZ(i,1,1-.29*k*flush,1-.24*k*flush);red.needsUpdate=true;old=flush}
 turn+=(dir-turn)*(1-Math.exp(-12*dt))
 lift+=((mode==='Carry'?1:0)-lift)*(1-Math.exp(-15*dt))
 root.rotation.set(0,turn,lift*.115*Math.sin(clock*5))
 for(let i of [0,2]){
 let d=i-1
 legs[i].rotateX(lift*(-.68+.13*d*Math.sin(clock*5)))
 legs[i].rotateZ(lift*d*.16)
 legs[i+1].rotateX(lift*(1.23+.15*d))
 }
 arm.rotateZ(lift*.54);legs[4].rotateZ(-lift*.54)
 head.rotateX(.16*lift)
 let bounce=mode==='Land'?Math.sin(Math.min(1,t/.35)*Math.PI)*.14:0
 for(let i of [0,2]){legs[i].rotateX(-bounce);legs[i+1].rotateX(2*bounce)}
 root.position.y=0;root.updateMatrixWorld(true)
 let bottom=Infinity
 for(let i of soles)bottom=Math.min(bottom,face.getVertexPosition(i,point).applyMatrix4(face.matrixWorld).y)
 root.position.y=(-.564-bottom)*(1-lift)-.07*lift
 head.rotateY(yaw)
 drop.visible=false;board.visible=false;if(mode!=='Live'&&mode!=='Throw')grip(0)
 if(mode==='Spit'){
 const prep=sm(t/.23)*sm((.39-t)/.16),snap=sm((t-.2)/.15)*sm((.76-t)/.41)
 spine.rotateX(.19*snap-.08*prep);head.rotateX(.22*snap-.18*prep);head.rotateY(-.12*snap)
 let m=face.morphTargetInfluences;m[2]=sm(t/.17)*sm((.52-t)/.2);m[0]=.24*snap;m[1]=.84*sm(t/.25)*sm((1.36-t)/.29);m[3]=.64*snap
 let u=(t-.32)/.36
 if(u>=0&&u<1){drop.visible=true;drop.position.copy(root.worldToLocal(head.localToWorld(new T.Vector3(0,.072,.11))));drop.position.add(new T.Vector3(-.11*u,-.17*u*u,.32*u));drop.material.opacity=1-u;drop.scale.setScalar(1-u*.68)}
 }
 if(mode==='Live'){
 let f=Math.min(t,8-t),a=sm(f/.38),k=sm((f-.35)/.81),s=Math.sin(k*Math.PI)
 const hold=sm((f-.15)/.27)
 grip(hold)
 for(const bone of digits)bone.quaternion.slerp(new T.Quaternion(),hold)
 arm.rotation.set(a*(1.19-1.32*k),-.12*a*k,a*(.02+.84*s-.15*k))
 el.rotation.set(-a*(.18+1.28*k),0,-.21*a*k)
 spine.rotateY(a*(.52-.59*k));head.rotateY(-.4*a*(1-k))
 const Q=new T.Quaternion(),V=new T.Vector3()
 const fore=el.getWorldQuaternion(Q.clone()),target=Q.clone().setFromEuler(new T.Euler(-Math.PI/2,0,-.07))
 w.quaternion.identity().slerp(fore.invert().multiply(target),a*k)
 board.visible=f>.2;board.scale.setScalar(.39*sm((f-.2)/.17))
 board.position.copy(root.worldToLocal(w.localToWorld(V.set(-.0055,-.041,0))))
 board.quaternion.copy(root.getWorldQuaternion(Q.clone()).invert()).multiply(w.getWorldQuaternion(Q)).multiply(new T.Quaternion().setFromAxisAngle(V.set(1,0,0),Math.PI/2))
 }
 if(mode==='Throw'){
 const a=sm(t/.48),build=sm((t-.25)/.73),fire=sm((t-1.08)/.36),relax=sm((t-1.45)/1.24),h=a*(1-relax)
 const close=sm(t/.25)*(1-sm((t-1.29)/.14))
 grip(close);for(const bone of digits)bone.quaternion.slerp(new T.Quaternion(),close)
 arm.rotation.set(h*(-.12+.91*build-2.32*fire),-.12*h,h*(.66+.64*build-.95*fire))
 el.rotation.set(h*(-1.18-.76*build+1.74*fire),0,-.21*h)
 spine.rotateY(h*(-.2-.54*build+1.06*fire));spine.rotateX(h*(-.14*build+.4*fire))
 head.rotateY(h*(.31+.35*build-.66*fire));head.rotateX(h*(-.1-.14*build+.29*fire))
 const target=new T.Quaternion().setFromEuler(new T.Euler(-Math.PI/2,0,-.12+.78*build-1.26*fire))
 w.quaternion.identity().slerp(el.getWorldQuaternion(new T.Quaternion()).invert().multiply(target),h)
 const q=(t-2.205)*50,k=Math.floor(q),u=q-k
 const sample=(n,c)=>phon[n]?.[c]||0
 const avg=(n,c)=>(sample(n-1,c)+2*sample(n,c)+sample(n+1,c))/4
 const env=c=>avg(k,c)*(1-u)+avg(k+1,c)*u
 const power=env(0)*sm((t-2.29)/.09)*sm((8.64-t)/.13), hiss=env(1)
 const tense=sm((t-2.1)/.5)*sm((8.83-t)/.56),rush=sm((t-6.15)/.43)*sm((8.76-t)/.49)
 const beat=(at,width)=>Math.exp(-(((t-at)/width)**2))
 const lean=.105*beat(2.43,.19)+.15*beat(6.67,.24)+.095*beat(7.42,.22)+.07*beat(8.15,.18)
 const weight=.064*beat(.93,.4)-.075*beat(1.48,.29)+tense*(.043*Math.sin(t*2.3)+.024)
 spine.rotateZ(weight);spine.rotateY(tense*.079*Math.sin(t*2.7))
 spine.rotateX(lean+tense*(.058+.044*Math.sin(t*3.17))+.05*rush)
 head.rotateX(-lean*.64+tense*(.053*Math.sin(t*4.3)-.038)-.06*power)
 head.rotateY(tense*(.076*Math.sin(t*3.05)+.043*Math.sin(t*6.1)))
 head.rotateZ(-weight*.73+.055*tense*Math.sin(t*3.6))
 arm.rotateZ(tense*(.094+.06*Math.sin(t*4.6)));el.rotateX(-tense*.13-.22*lean)
 const m=face.morphTargetInfluences
 m[0]=.89*power*(1-.23*hiss)+.081*tense*(1+Math.sin(t*3.6))
 m[0]=Math.min(.9,m[0]);m[1]=Math.max(.66*h,.62*tense+.28*power)
 m[2]=.25*hiss*power;m[3]=.22*tense+.26*power+.42*beat(4.92,.079)
 m[5]=.28*power*(1-hiss)
 window.hold(w.localToWorld(new T.Vector3(-.0055,-.041,0)),target)
 }
 if(inside)inside.morphTargetInfluences.splice(0,6,...face.morphTargetInfluences)
 }
}
