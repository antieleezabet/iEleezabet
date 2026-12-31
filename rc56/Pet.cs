using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.Windows.Forms;
using System.IO;
using System.Globalization;
using System.Media;
using System.Runtime.InteropServices;
using Microsoft.Web.WebView2.WinForms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Win32;
class Air:Form{
 public Air(){ShowInTaskbar=false;TopMost=true;FormBorderStyle=FormBorderStyle.None;StartPosition=FormStartPosition.Manual;Bounds=new Rectangle(0,0,1,1);}
 protected override bool ShowWithoutActivation{get{return true;}}
 protected override CreateParams CreateParams{get{var p=base.CreateParams;p.ExStyle|=0x80000|0x80|0x8000000|0x20;return p;}}
}
class Pet:Form {
 const string Key=@"HKEY_CURRENT_USER\Software\iEleezabetRC5.6";
 static string root=AppDomain.CurrentDomain.BaseDirectory;
 static string PathOf(string file){return Path.Combine(root,file);}
 WebView2 web=new WebView2();
 Form host=new Form{ShowInTaskbar=false,FormBorderStyle=FormBorderStyle.None,Size=new Size(420,600)};
 NotifyIcon tray=new NotifyIcon();
 ContextMenuStrip menu=new ContextMenuStrip();
 Timer clock=new Timer{Interval=42};
 Air air;
 System.Diagnostics.Stopwatch flight=new System.Diagnostics.Stopwatch();
 bool voiced;
 void ClearAir(){
  if(air!=null){air.Dispose();air=null;}
  if(voiced)Audio.Stop();flight.Reset();voiced=false;
 }
 bool busy,paused,online,ready;
 readonly Motion m=new Motion();
 int serial,pct;
 Point press,start;
 bool held,drag;
 DateTime down;
 System.Diagnostics.Stopwatch speech=new System.Diagnostics.Stopwatch();
 Rectangle area;
 protected override CreateParams CreateParams{get{var p=base.CreateParams;p.ExStyle|=0x80000|0x80|0x8000000;return p;}}
 protected override bool ShowWithoutActivation{get{return true;}}
 [DllImport("user32.dll")] static extern bool UpdateLayeredWindow(IntPtr hwnd,IntPtr dst,ref Point pos,ref Size size,IntPtr src,ref Point from,int key,ref int blend,int flags);
 [DllImport("gdi32.dll")] static extern IntPtr CreateCompatibleDC(IntPtr dc);
 [DllImport("gdi32.dll")] static extern IntPtr SelectObject(IntPtr dc,IntPtr obj);
 [DllImport("gdi32.dll")] static extern bool DeleteObject(IntPtr obj);
 [DllImport("gdi32.dll")] static extern bool DeleteDC(IntPtr dc);
 void Draw(string data,string[] parts,Rectangle monitor){
  int w=m.W,h=m.h;
  Point pos=new Point((int)Math.Round(m.x),(int)Math.Round(m.y));
  PaintWindow(Handle,data,pos,w,h);
  if(parts.Length==6&&m.mode==9){
   int n=int.Parse(parts[4],CultureInfo.InvariantCulture);
   Point origin=new Point(monitor.Left+int.Parse(parts[2],CultureInfo.InvariantCulture),monitor.Top+int.Parse(parts[3],CultureInfo.InvariantCulture));
   if(air==null){air=new Air();air.Bounds=new Rectangle(origin,new Size(n,n));air.Show(this);}
   PaintWindow(air.Handle,parts[5],origin,n,n);
  }
 }
 static void PaintWindow(IntPtr hwnd,string data,Point pos,int w,int h){
  Point zero=Point.Empty;Size size=new Size(w,h);
  using(var stream=new MemoryStream(Convert.FromBase64String(data)))
  using(var img=Image.FromStream(stream))
  using(var bmp=new Bitmap(w,h,PixelFormat.Format32bppPArgb)){
   using(var g=Graphics.FromImage(bmp))g.DrawImage(img,0,0,w,h);
   IntPtr dc=CreateCompatibleDC(IntPtr.Zero),b=bmp.GetHbitmap(Color.FromArgb(0)),prev=SelectObject(dc,b);
   int blend=0x01ff0000;
   try{if(!UpdateLayeredWindow(hwnd,IntPtr.Zero,ref pos,ref size,dc,ref zero,0,ref blend,2))throw new Exception("Ошибка прозрачного окна");}
   finally{SelectObject(dc,prev);DeleteObject(b);DeleteDC(dc);}
  }
 }
 void Act(int mode){ClearAir();serial++;paused=false;Audio.Stop();speech.Reset();m.Set(mode);}
 void ScalePet(int v){
  pct=v==75||v==130||v==163||v==195?v:100;
  Startup.Save(Key,"Size",pct);
  double center=m.x+m.W*.5;
  m.h=Math.Min(3*pct,Math.Min(area.Height,area.Width*10/7));m.x=center-m.W*.5;m.y=area.Bottom-m.h;m.Limit(area);Act(0);
 }
 int Preference(string name,int fallback){
  foreach(string suffix in new[]{"5.6","5.5","5.4","5.3","5.2","5.1","5"}){
   int value=Startup.Read(@"HKEY_CURRENT_USER\Software\iEleezabetRC"+suffix,name,-1);
   if(value<0)continue;
   if(suffix!="5.6")Startup.Save(Key,name,value);
   return value;
  }
  return fallback;
 }
 void Center(){area=Screen.FromPoint(Cursor.Position).WorkingArea;m.x=area.Left+area.Width*.45;ScalePet(Preference("Size",100));}
 void ReleasePet(bool click){
  if(!held)return;
  held=false;Capture=false;serial++;
  if(drag)Act(8);
  else if(click&&!paused&&m.Free&&(DateTime.UtcNow-down).TotalMilliseconds<500)m.Click();
  drag=false;
 }
 public Pet(){
  FormBorderStyle=FormBorderStyle.None;ShowInTaskbar=false;TopMost=true;StartPosition=FormStartPosition.Manual;Bounds=new Rectangle(0,0,1,1);Center();
  online=Preference("DecAPI",1)!=0;
  menu.Items.Add("Автопрогулки",null,(s,e)=>Act(1));
  menu.Items.Add("Стоять",null,(s,e)=>Act(3));
  menu.Items.Add("Плевок",null,(s,e)=>Act(2));
  menu.Items.Add("Крик с жестом",null,(s,e)=>Act(6));
  menu.Items.Add("Бросить бутылку",null,(s,e)=>Act(9));
  menu.Items.Add("LIVE · тест",null,(s,e)=>Act(5));
  menu.Items.Add(new ToolStripSeparator());
  var pause=menu.Items.Add("Пауза",null,(s,e)=>{paused=!paused;if(paused){Act(0);paused=true;}});
  var dec=menu.Items.Add("Twitch",null,(s,e)=>{online=!online;Startup.Save(Key,"DecAPI",online?1:0);});
  menu.Opening+=(s,e)=>{pause.Text=paused?"Продолжить":"Пауза";dec.Text="DecAPI · "+(online?"выключить":"включить")+" (кэш ~5 мин)";};
  var sizes=new ToolStripMenuItem("Размер");
  foreach(int v in new[]{75,100,130,163,195}){
   int n=v;var option=new ToolStripMenuItem((n==163?"XL · ":n==195?"XXL · ":"")+n+"%",null,(s,e)=>ScalePet(n));
   sizes.DropDownItems.Add(option);menu.Opening+=(s,e)=>option.Checked=pct==n;
  }
  menu.Items.Add(sizes);
  var sound=new ToolStripMenuItem("Проверить звук");
  foreach(string file in new[]{"spit.wav","scold.wav","bottle.wav"}){
   string f=file;
   sound.DropDownItems.Add(f=="spit.wav"?"Плевок":f=="scold.wav"?"Крик":"Бутылка",null,(s,e)=>{if(m.Free||paused)Audio.Play(f);});
  }
  menu.Opening+=(s,e)=>sound.Enabled=m.Free||paused;
  menu.Items.Add(sound);
  Updates.Menu(menu);
  menu.Items.Add("К курсору",null,(s,e)=>Center());
  menu.Items.Add("Выход",null,(s,e)=>Close());
  tray.Icon=SystemIcons.Application;tray.Text="iEleezabet RC5.6";tray.ContextMenuStrip=menu;tray.Visible=true;
  MouseDown+=(s,e)=>{
   if(e.Button!=MouseButtons.Left||paused||m.mode==9)return;
   held=true;Capture=true;press=Cursor.Position;start=Location;down=DateTime.UtcNow;serial++;
  };
  MouseMove+=(s,e)=>{
   if(!held)return;
   Point p=Cursor.Position;int dx=p.X-press.X,dy=p.Y-press.Y;
   if(!drag&&Math.Abs(dx)+Math.Abs(dy)<6)return;
   if(!drag){drag=true;Act(7);}
   m.x=start.X+dx;m.y=start.Y+dy;m.Limit(area);
   Location=new Point((int)m.x,(int)m.y);
  };
  MouseCaptureChanged+=(s,e)=>{if(!Capture&&held)BeginInvoke((Action)(()=>{if(!Capture)ReleasePet(false);}));};
  MouseUp+=(s,e)=>{if(e.Button==MouseButtons.Right)menu.Show(Cursor.Position);else if(e.Button==MouseButtons.Left)ReleasePet(true);};
  clock.Tick+=Frame;
 }
 protected override async void OnShown(EventArgs e){
  base.OnShown(e);
  var watch=new Timer{Interval=45000};watch.Tick+=(s,a)=>{watch.Stop();if(!painted&&!IsDisposed&&!paused)Fail("Нет первого кадра за 45 с. Проверьте WebView2 и поддержку WebGL 2.");};watch.Start();
  try{
   Startup.Log("WebView2 "+CoreWebView2Environment.GetAvailableBrowserVersionString());host.Controls.Add(web);web.Dock=DockStyle.Fill;var handle=host.Handle;web.CreateControl();handle=web.Handle;
   var env=await CoreWebView2Environment.CreateAsync(null,Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"iEleezabetRC5.6","WebView"));
   await web.EnsureCoreWebView2Async(env);
   var core=web.CoreWebView2;core.Settings.AreHostObjectsAllowed=false;core.Settings.IsWebMessageEnabled=false;core.Settings.AreDevToolsEnabled=false;
   core.SetVirtualHostNameToFolderMapping("el.local.test",PathOf("scene"),CoreWebView2HostResourceAccessKind.Deny);
   const string url="https://el.local.test/scene.html";
   core.NavigationStarting+=(a,b)=>b.Cancel=b.Uri!=url;
   core.NewWindowRequested+=(a,b)=>b.Handled=true;
   core.NavigationCompleted+=(a,b)=>{if(b.IsSuccess){Startup.Log("Scene loaded");ready=true;clock.Start();}else Fail("Ошибка загрузки сцены "+b.WebErrorStatus);};
   core.Navigate(url);
  }catch(Exception ex){Fail("Проверьте Microsoft Edge WebView2 Runtime. "+ex);}
 }
 bool painted;int retries=0;
 async void Frame(object sender,EventArgs args){
  if(!ready||busy||paused)return;
  busy=true;
  try{
   if(held&&!drag)return;
   Rectangle r=Screen.FromRectangle(new Rectangle((int)m.x,(int)m.y,m.W,m.h)).WorkingArea;
   if(r!=area){area=r;ScalePet(pct);}
   int n=serial;
   m.Step(area);
   double time=m.t/24.0;
   if(m.mode==9){
    if(!flight.IsRunning)flight.Start();
    time=flight.Elapsed.TotalSeconds;
    if(!voiced&&time>=2.205){Audio.Play("bottle.wav");voiced=true;flight.Restart();}
    if(voiced)time=2.205+flight.Elapsed.TotalSeconds;
    if(time>=8.865){ClearAir();m.Set(0);time=0;}
   }
   if(m.mode==6){
    if(!speech.IsRunning){speech.Restart();Audio.Play("scold.wav");}
    time=speech.Elapsed.TotalSeconds;m.t=Math.Min(95,(int)(time*24));
    if(time>=4){m.Set(4);time=0;speech.Reset();}
   }else speech.Reset();
   if(m.mode==2&&m.t==3)Audio.Play("spit.wav");
   double yaw=m.mode==0||m.mode==3?Math.Max(-.48,Math.Min(.48,(Cursor.Position.X-m.x-m.W*.5)/600)):0;
   Rectangle monitor=Screen.FromRectangle(area).Bounds;
   string js=string.Format(CultureInfo.InvariantCulture,"tick({0},{1},{2},{3},{4},{5},{6},{7},{8},{9},{10},{11})",m.mode,time,yaw,m.dir,m.W,m.h,online?"true":"false",m.Free?"true":"false",m.x+m.W*.5-monitor.Left,m.y+m.h*.5-monitor.Top,monitor.Width,monitor.Height);
   string result=await web.ExecuteScriptAsync(js);
   if(IsDisposed||paused||serial!=n)return;
   if(result=="null"||result.Length<5){if(++retries>240)Fail("Не удалось отрисовать сцену");return;}
   retries=0;
   string[] parts=result.Trim(new char[]{'"'}).Split(new char[]{'|'});
   Draw(parts[1],parts,monitor);if(!painted){painted=true;Startup.Log("First frame OK");Updates.Ready();Startup.Log("build "+typeof(Pet).Assembly.GetName().Version);}
   if(parts[0]=="1"&&online&&m.Free)Act(5);
  }catch(Exception ex){if(!IsDisposed)Fail(ex.Message);}finally{busy=false;}
 }
 void Fail(string message){clock.Stop();Startup.Error(message);Close();}
 protected override void OnFormClosed(FormClosedEventArgs e){clock.Stop();ClearAir();tray.Dispose();host.Dispose();Audio.Stop();base.OnFormClosed(e);}
 [DllImport("user32.dll")] static extern bool SetProcessDPIAware();
 public static void Run(){
  bool first;using(var mutex=new System.Threading.Mutex(true,"Local\\iEleezabetRC5.6",out first)){
   if(!first){MessageBox.Show("iEleezabet уже запущена. Проверьте трей.");return;}Startup.Log("Creating form");SetProcessDPIAware();Application.EnableVisualStyles();Application.Run(new Pet());
  }
 }
}