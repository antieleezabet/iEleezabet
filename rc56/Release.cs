using System;
using System.IO;
using System.Diagnostics;
using System.Windows.Forms;
static class Release {
 [STAThread] static void Main(){
  try {
   string root=AppDomain.CurrentDomain.BaseDirectory;
   Process.Start(new ProcessStartInfo(Path.Combine(root,"iEleezabet.exe")){UseShellExecute=false,WorkingDirectory=root});
  }catch(Exception e){ MessageBox.Show(e.Message,"iEleezabet RC5.6"); }
 }
}
