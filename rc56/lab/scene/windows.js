let due=0,last=localStorage.liveState||'',pending=false,enabled=false,generation=0
function poll(on){
 if(enabled!==on){enabled=on;generation++;pending=false}
 if(!enabled||Date.now()<due)return
 due=Date.now()+120000
 const id=generation
 decStatus().then(status=>{
  if(id!==generation||status==='unknown')return
  if(status==='offline')pending=false
  if(status==='live'&&last==='offline')pending=true
  last=status;localStorage.liveState=last
 })
}
function tick(mode,t,yaw,dir,w,h,on,free,X,Y,W,H){
 if(!window.drawPet)return null
 poll(on)
 const show=pending&&free
 if(show||mode===5)pending=false
 return (show?'1':'0')+'|'+window.drawPet(mode,t,yaw,dir,w,h,X,Y,W,H)
}
