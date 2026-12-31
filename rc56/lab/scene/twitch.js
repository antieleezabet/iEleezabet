function parseUptime(text){
 const value=text.trim()
 if(value==='OFFLINE')return 'offline'
 const units=['day','hour','minute','second']
 let previous=-1
 for(const part of value.split(/,\s*/)){
  const match=/^(\d{1,5}) (day|hour|minute|second)(s?)$/.exec(part)
  if(!match)return 'unknown'
  const unit=units.indexOf(match[2]),n=Number(match[1])
  if(unit<=previous||n>=[100000,24,60,60][unit]||(n===1)===!!match[3])return 'unknown'
  previous=unit
 }
 return 'live'
}
async function decStatus(){
 if(!window.liveChannel)return 'unknown'
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),10000)
 try{
 const res=await fetch('https://decapi.me/twitch/uptime/'+encodeURIComponent(window.liveChannel)+'?offline_msg=OFFLINE',{credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',cache:'no-store',signal:controller.signal})
 return res.ok?parseUptime(await res.text()):'unknown'
 }catch{return 'unknown'}finally{clearTimeout(timer)}
}
window.decStatus=decStatus
