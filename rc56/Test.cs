using System;
using System.Drawing;
class Test{
 static void Check(bool b){if(!b)throw new Exception();}
 static void Main(){
 foreach(int h in new[]{225,300,390,489,585}){
 var r=new Rectangle(-1920,0,1920,1040);
 var m=new Motion{h=h,x=-1500,y=10};
 m.Click();Check(m.mode==2);m.Click();Check(m.mode==2);
 m.Set(7);m.Step(r);m.Set(8);
 for(int i=0;i<42;i++)m.Step(r);
 Check(m.y==10&&m.mode==1);
 for(int i=0;i<850;i++){m.Step(r);Check(m.x>=r.Left&&m.x+m.W<=0&&m.y+h<=1040);}
 Check(m.y+h==1040);m.Click();Check(m.mode==6);
 for(int i=0;i<96;i++)m.Step(r);
 Check(m.mode==4);m.Click();Check(m.mode==2);
 m.Set(5);for(int i=0;i<192;i++)m.Step(r);Check(m.mode==0);
 }
 Console.WriteLine("Motion OK");
 }}
