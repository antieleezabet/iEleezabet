using System;
using System.IO;
class Checks{
 static void Reject(Action fn){try{fn();}catch(InvalidDataException){return;}throw new Exception("accepted");}
 static void Main(){
 Launcher.home=Path.GetFullPath("lab");if(Launcher.Scope("a")==Launcher.Scope("b"))throw new Exception("scope");
 var v=Launcher.vault=Path.Combine(Path.GetTempPath(),Guid.NewGuid().ToString("N"));Directory.CreateDirectory(v);
 var p=Launcher.pending=Path.Combine(v,"pending");Launcher.active=Path.Combine(v,"active");
 try{
 Updates.Enabled=false;Launcher.Stage();if(File.Exists(p))throw new Exception();
 Updates.Enabled=true;Launcher.Stage();
 string id=File.ReadAllText(p),s=Path.Combine(v,id);
 if(Launcher.Validate(s)!=new Version("5.6.0.1"))throw new Exception();
 Launcher.Boot();if(File.Exists(p)||File.Exists(Launcher.active))throw new Exception("rollback");File.WriteAllText(p,id);
 File.Move(p,Launcher.active);Launcher.Stage();if(File.Exists(p))throw new Exception();
 Launcher.Now=()=>long.MaxValue;Reject(()=>Launcher.Validate(s,true));Launcher.Validate(s);Launcher.fail=false;Launcher.Boot();if(Launcher.lastDir!=s)throw new Exception("expired active");
 File.WriteAllText(p,id);Updates.Enabled=false;Launcher.Boot();if(Launcher.lastDir!=Launcher.home)throw new Exception("opt-out");
 Updates.Enabled=true;Launcher.Boot();if(File.Exists(p)||Launcher.lastDir!=s)throw new Exception("expired pending");
 Launcher.fail=true;Launcher.Boot();if(Launcher.lastDir!=Launcher.home||File.ReadAllText(Launcher.active)!=id)throw new Exception("crash");
 Launcher.fail=false;Launcher.Now=()=>DateTime.UtcNow.Ticks;File.WriteAllText(p,"../invalid");Launcher.Boot();if(Launcher.lastDir!=s)throw new Exception("invalid pending");
 Console.WriteLine("expiry split, scope, active opt-out, crash fallback, invalid pointer OK");
 var m=File.ReadAllBytes(Path.Combine(s,"manifest"));var sig=File.ReadAllBytes(Path.Combine(s,"signature"));
 m[0]++;Reject(()=>Launcher.Verify(m,sig));m[0]--;sig[0]++;Reject(()=>Launcher.Verify(m,sig));
 File.WriteAllText(Path.Combine(s,"extra.dll"),"bad");Reject(()=>Launcher.Validate(s));File.Delete(Path.Combine(s,"extra.dll"));
 File.AppendAllText(Path.Combine(s,"iEleezabet.exe"),"bad");Reject(()=>Launcher.Validate(s));
 Console.WriteLine("opt-in, stage, replay, manifest, signature, extra dll, tamper OK");
 }finally{Directory.Delete(v,true);}
 }
}
