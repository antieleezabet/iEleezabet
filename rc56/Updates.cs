using System;
using System.IO;
using System.IO.Pipes;
using System.Diagnostics;
using System.Windows.Forms;
using Microsoft.Win32;
static class Updates {
 static readonly string Key=@"HKEY_CURRENT_USER\Software\iEleezabetRC5.6\Lab\"+Environment.GetEnvironmentVariable("IEL_SCOPE");
#if LAB
 public static bool Enabled=true;
#else
 public static bool Enabled {get{return (int)Registry.GetValue(Key,"LocalTest",0)==1;}}
#endif
 public static void Ready(){
  var id=Environment.GetEnvironmentVariable("IEL_READY");
  if(string.IsNullOrEmpty(id))return;
  try{using(var p=new NamedPipeClientStream(".",id,PipeDirection.Out)){
   p.Connect(1200);p.WriteByte(85);p.Flush();p.WaitForPipeDrain();
  }}catch(Exception ex){File.AppendAllText(Path.Combine(Path.GetTempPath(),"IEL56-ready.log"),ex.Message);}
 }
 public static void Menu(ContextMenuStrip menu){
  string home=Environment.GetEnvironmentVariable("IEL_HOME");
  var sub=new ToolStripMenuItem("Обновления · локальный тест");
  menu.Items.Add(sub);sub.Enabled=home!=null;
  var toggle=new ToolStripMenuItem("Проверять при запуске"){Checked=Enabled,CheckOnClick=true};
  sub.DropDownItems.Add(toggle);
  var check=sub.DropDownItems.Add("Подготовить к перезапуску",null,(s,e)=>{
    if(Enabled)Process.Start(Path.Combine(home,"Launcher.exe"),"--check");
  });
  check.Enabled=Enabled;
  toggle.CheckedChanged+=(s,e)=>{Registry.SetValue(Key,"LocalTest",toggle.Checked?1:0);check.Enabled=toggle.Checked;if(!toggle.Checked)MessageBox.Show("При следующем запуске откроется базовая версия. Тестовые пакеты не запускаются.");};
  sub.DropDownItems.Add("Публичный канал выключен").Enabled=false;
 }
}
