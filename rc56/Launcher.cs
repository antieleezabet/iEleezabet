using System;
using System.IO;
using System.IO.Pipes;
using System.Diagnostics;
using System.Text;
using System.Net;
using System.Threading;
using System.Threading.Tasks;
using System.Security.Cryptography;
using System.Runtime.InteropServices;
using System.Windows.Forms;
class Launcher {
 internal static string Scope(string path){
  return BitConverter.ToString(SHA256.Create().ComputeHash(Encoding.UTF8.GetBytes(Path.GetFullPath(path).ToUpperInvariant()+Pin.Modulus))).Replace("-","");
 }
 internal static string home=AppDomain.CurrentDomain.BaseDirectory;
 internal static string vault=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"iEleezabetRC5.6","Lab",Scope(home));
 internal static string active=Path.Combine(vault,"active");
 internal static string pending=Path.Combine(vault,"pending");
 static string[] files="iEleezabet.exe Microsoft.Web.WebView2.Core.dll Microsoft.Web.WebView2.WinForms.dll WebView2Loader.dll bottle.wav scold.wav spit.wav scene/model.js scene/scene.bundle.js scene/scene.html scene/windows.js scene/twitch.js".Split(new char[]{' '});
 static readonly string productionOrigin="",productionKey="";
 static readonly bool production=false;
 static void Need(bool ok){if(!ok)throw new InvalidDataException("Пакет отклонён");}
 static void Log(string s){try{File.AppendAllText(Path.Combine(vault,"launcher.log"),DateTime.UtcNow.ToString("s")+" "+s+Environment.NewLine);}catch(IOException){}}
 static byte[] Read(string name){
  if(!production)return File.ReadAllBytes(Path.Combine(home,"TestFeed",name));
  Need(productionKey.Length>300 && productionOrigin.StartsWith("https://",StringComparison.Ordinal));
  var origin=new Uri(productionOrigin);var uri=new Uri(origin,name);
  Need(origin.IsDefaultPort&&origin.AbsolutePath=="/"&&uri.Host==origin.Host&&uri.Scheme=="https"&&!origin.IsLoopback&&origin.UserInfo=="");
  var req=(HttpWebRequest)WebRequest.Create(uri);req.AllowAutoRedirect=false;req.Timeout=12000;req.ReadWriteTimeout=12000;
  using(var res=(HttpWebResponse)req.GetResponse()){
   Need(res.StatusCode==HttpStatusCode.OK&&res.ContentLength>0&&res.ContentLength<=64000000);
   using(var b=new BinaryReader(res.GetResponseStream())){var data=b.ReadBytes((int)res.ContentLength);Need(data.Length==res.ContentLength);return data;}
  }
 }
 static string Hash(byte[] b){using(var h=SHA256.Create())return Convert.ToBase64String(h.ComputeHash(b));}
 internal static string[] Verify(byte[] b,byte[] sig,bool fresh=true){
  Need(b.Length<4096&&sig.Length==384);
  using(var rsa=new RSACryptoServiceProvider()){rsa.PersistKeyInCsp=false;rsa.ImportParameters(new RSAParameters{Modulus=Convert.FromBase64String(production?productionKey:Pin.Modulus),Exponent=new byte[]{1,0,1}});
  Need(rsa.VerifyData(b,CryptoConfig.MapNameToOID("SHA256"),sig));}
  string[] lines=Encoding.ASCII.GetString(b).Split(new char[]{'\n'});
  Need(lines.Length==files.Length+3&&lines[0]==(production?"IEL-x64":"IEL-test-x64")&&Version.Parse(lines[1]).ToString(4)==lines[1]&&long.Parse(lines[2])>0&&(!fresh||long.Parse(lines[2])>Now()));
  return lines;
 }
 internal static Func<long> Now=()=>DateTime.UtcNow.Ticks;
 static void Write(string p,string val){
  var tmp=p+Guid.NewGuid().ToString("N");File.WriteAllText(tmp,val);
  if(File.Exists(p))File.Replace(tmp,p,null);else File.Move(tmp,p);
 }
 static string Slot(string id){Guid.ParseExact(id,"N");return Path.Combine(vault,id);}
 internal static Version Validate(string path,bool fresh=false){
  string[] lines=Verify(File.ReadAllBytes(Path.Combine(path,"manifest")),File.ReadAllBytes(Path.Combine(path,"signature")),fresh);
  for(int i=0;i<files.Length;i++)Need(Hash(File.ReadAllBytes(Path.Combine(path,files[i])))==lines[i+3]);
  Need(Directory.GetFiles(path,"*",SearchOption.AllDirectories).Length==files.Length+2);
  return Version.Parse(lines[1]);
 }
 static Version BaseVersion=new Version(5,6,0,0);
 static string Current(){return File.Exists(active)?Slot(File.ReadAllText(active)):home;}
 internal static void Stage(){
  bool first;using(var gate=new Mutex(false,"Local\\IEL56stage",out first)){
   if(!first||!Updates.Enabled||File.Exists(pending))return;
   var raw=Read("manifest");var sig=Read("signature");var lines=Verify(raw,sig);
   if(Version.Parse(lines[1])<=(Current()==home?BaseVersion:Validate(Current())))return;
   var id=Guid.NewGuid().ToString("N");var folder=Slot(id);Directory.CreateDirectory(Path.Combine(folder,"scene"));
   try{
    File.WriteAllBytes(Path.Combine(folder,"manifest"),raw);File.WriteAllBytes(Path.Combine(folder,"signature"),sig);
    for(int i=0;i<files.Length;i++){
     var data=production?Read(lines[1]+"/"+files[i]):File.ReadAllBytes(Path.Combine(home,i==0?"TestFeed/candidate.exe":files[i]));
     Need(Hash(data)==lines[i+3]);File.WriteAllBytes(Path.Combine(folder,files[i]),data);
    }
    Validate(folder,true);Need(Updates.Enabled);Write(pending,id);Log("ready "+lines[1]);
   }catch{Directory.Delete(folder,true);throw;}
  }
 }
 [DllImport("kernel32.dll",SetLastError=true)]static extern bool GetNamedPipeClientProcessId(IntPtr pipe,out uint pid);
#if LAB
 internal static bool fail=true;
 internal static string lastDir;
#endif
 static Process Start(string dir,bool test){
#if LAB
  lastDir=dir;if(test&&fail)throw new InvalidDataException("mock readiness failure");
  return null;
#else
  string nonce="iel"+Guid.NewGuid().ToString("N");
  var info=new ProcessStartInfo(Path.Combine(dir,"iEleezabet.exe")){WorkingDirectory=dir,UseShellExecute=false};
  info.EnvironmentVariables["IEL_HOME"]=home;info.EnvironmentVariables["IEL_SCOPE"]=Scope(home);
  if(!test)return Process.Start(info);
  info.EnvironmentVariables["IEL_READY"]=nonce;
  using(var pipe=new NamedPipeServerStream(nonce,PipeDirection.In,1,PipeTransmissionMode.Byte,PipeOptions.Asynchronous)){
   var wait=pipe.WaitForConnectionAsync();var child=Process.Start(info);
   try{
    uint pid;Need(wait.Wait(35000)&&GetNamedPipeClientProcessId(pipe.SafePipeHandle.DangerousGetHandle(),out pid)&&pid==child.Id);
    byte[] b=new byte[1];var read=pipe.ReadAsync(b,0,1);Need(read.Wait(3000)&&read.Result==1&&b[0]==85&&!child.WaitForExit(3500));
    return child;
   }catch{if(!child.HasExited){child.Kill();child.WaitForExit();}throw;}
  }
#endif
 }
 internal static Process Boot(){
  if(!Updates.Enabled)return Start(home,false);
  string old=home;
  Version current=BaseVersion;
  try{
   var dir=Current();
   if(dir!=home){var valid=Validate(dir);Need(valid>BaseVersion);current=valid;old=dir;}
  }catch(Exception e){Log("invalid active "+e.Message);}
  if(File.Exists(pending)&&(!File.Exists(active)||old!=home)){
   try{
    var id=File.ReadAllText(pending);
    File.Delete(pending);
    var dir=Slot(id);
    Need(Validate(dir,true)>current&&Updates.Enabled);
    var child=Start(dir,true);
    try{
     Need(Updates.Enabled);
     Write(Path.Combine(vault,"previous"),old==home?"base":Path.GetFileName(old));
     Write(active,id);
    }catch{
#if !LAB
     if(!child.HasExited){child.Kill();child.WaitForExit();}
#endif
     throw;
    }
    return child;
   }catch(Exception e){Log("rollback "+e.Message);}
  }
  if(old!=home&&Updates.Enabled){
   try{return Start(old,true);}catch(Exception e){Log("active startup failed "+e.Message);}
  }
  if(Updates.Enabled&&File.Exists(active)){
   try{
    string prior=File.ReadAllText(Path.Combine(vault,"previous"));
    if(prior!="base"){
     string dir=Slot(prior);
     Need(dir!=old&&Validate(dir)>BaseVersion);
     return Start(dir,true);
    }
   }catch(Exception e){Log("previous slot "+e.Message);}
  }
  return Start(home,false);
 }
 [STAThread]static void Main(string[] args){
  try{
   Environment.SetEnvironmentVariable("IEL_SCOPE",Scope(home));
   Directory.CreateDirectory(vault);
   if(args.Length>0){if(args[0]=="--check"&&Updates.Enabled){Stage();MessageBox.Show(File.Exists(pending)?"Обновление подготовлено. Выйдите через трей и снова запустите Launcher.exe.":"Новой версии нет.");}return;}
   bool first;using(var gate=new Mutex(false,"Local\\IEL56launch",out first)){
    if(!first)return;
    var child=Boot();
    if(Updates.Enabled)Task.Run(()=>{try{Stage();if(Updates.Enabled&&File.Exists(pending))MessageBox.Show("Готово локальное обновление. При следующем запуске Launcher.exe проверит его и запустит. Можно отключить тест в трее.","iEleezabet · тест");}catch(Exception e){Log(e.Message);}});
    child.WaitForExit();
   }
  }catch(Exception e){MessageBox.Show(e.Message,"iEleezabet Launcher");}
 }
}
