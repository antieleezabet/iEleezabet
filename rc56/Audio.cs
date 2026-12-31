using System;
using System.IO;
using System.Runtime.InteropServices;
using System.Text;
using System.Windows.Forms;
static class Audio {
 [DllImport("winmm.dll",CharSet=CharSet.Unicode)] static extern int mciSendStringW(string cmd,StringBuilder output,int size,IntPtr hwnd);
 [DllImport("winmm.dll",CharSet=CharSet.Unicode)] static extern bool mciGetErrorStringW(int code,StringBuilder text,int size);
 [DllImport("winmm.dll",CharSet=CharSet.Unicode)] static extern bool PlaySoundW(string path,IntPtr module,uint flags);
 [DllImport("winmm.dll")] static extern uint waveOutGetNumDevs();
 static bool active,fallback;
 static Timer check;
 static string Call(string cmd){
  var text=new StringBuilder(256);int code=mciSendStringW(cmd,text,256,IntPtr.Zero);
  if(code!=0){mciGetErrorStringW(code,text,256);throw new IOException(cmd.Split(new char[]{' '})[0]+" "+code+": "+text);}
  return text.ToString();
 }
 public static void Stop(){
  if(check!=null)check.Stop();
  try{if(active)Call("close iel");if(fallback)PlaySoundW(null,IntPtr.Zero,0);}
  catch(Exception e){Startup.Log(e.Message);}active=fallback=false;
 }
 static void Check(object sender,EventArgs args){
  check.Stop();if(!active)return;
  try{Startup.Log("MCI "+Call("status iel mode")+" position="+Call("status iel position")+" ms");}
  catch(Exception ex){Startup.Log(ex.Message);}
 }
 public static void Play(string name){
  Stop();string file=Path.Combine(AppDomain.CurrentDomain.BaseDirectory,name);
  try{
   Startup.Log("Audio "+name+" bytes="+new FileInfo(file).Length+" outputs="+waveOutGetNumDevs());
   Call("open \""+file+"\" type waveaudio alias iel");active=true;
   Call("set iel time format milliseconds");Call("play iel from 0");
   if(check==null){check=new Timer{Interval=170};check.Tick+=Check;}check.Start();
  }catch(Exception e){
   Startup.Log(e.ToString());Stop();
   try{fallback=PlaySoundW(file,IntPtr.Zero,0x20003);Startup.Log("PlaySound fallback="+fallback);}
   catch(Exception ex){Startup.Log(ex.ToString());}
   if(!fallback)Startup.Error("Нет звука "+name+". Проверьте устройство вывода и микшер Windows.");
  }
 }
}
