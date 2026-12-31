using System;
using System.IO;
using System.Windows.Forms;
using Microsoft.Win32;
class Startup {
 public static string Folder=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"iEleezabetRC5.6");
 public static void Log(string text){try{Directory.CreateDirectory(Folder);File.AppendAllText(Path.Combine(Folder,"startup.log"),DateTime.Now.ToString("s")+" "+text+Environment.NewLine);}catch{}}
 public static int Read(string key,string name,int fallback){
  try{object value=Registry.GetValue(key,name,fallback);return value is int?(int)value:fallback;}catch(Exception e){Log(e.Message);return fallback;}
 }
 public static void Save(string key,string name,int value){try{Registry.SetValue(key,name,value);}catch(Exception e){Log(e.Message);}}
 public static void Error(string text){Log(text);MessageBox.Show(text+"\nЖурнал: "+Path.Combine(Folder,"startup.log"),"iEleezabet RC5.6");}
 [STAThread] static void Main(){
  try{
   Log("RC5.6 x64="+Environment.Is64BitProcess+" OS="+Environment.OSVersion+" CLR="+Environment.Version+" arch="+Environment.GetEnvironmentVariable("PROCESSOR_ARCHITECTURE"));
   Application.ThreadException+=(s,e)=>{Error(e.Exception.ToString());Application.Exit();};
   AppDomain.CurrentDomain.UnhandledException+=(s,e)=>Log(e.ExceptionObject.ToString());
   Directory.SetCurrentDirectory(AppDomain.CurrentDomain.BaseDirectory);
   foreach(string f in new[]{"Microsoft.Web.WebView2.Core.dll","Microsoft.Web.WebView2.WinForms.dll","WebView2Loader.dll","scene/scene.html","scene/model.js","scene/scene.bundle.js","scene/windows.js","scene/twitch.js","spit.wav","scold.wav","bottle.wav"})if(!File.Exists(f))throw new FileNotFoundException("Отсутствует "+f+". Извлеките весь архив.");
   Pet.Run();
  }catch(Exception e){Error(e.ToString());}
 }
}
