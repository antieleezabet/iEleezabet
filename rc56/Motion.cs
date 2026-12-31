using System;
using System.Drawing;
class Motion {
 public int mode,t,side=1,h=300;
 public double x,y,dir;
 public int W {get{return (int)Math.Round(h*.7);}}
 public bool Free {get{return mode==0||mode==1||mode==3||mode==4;}}
 bool shout;
 public void Set(int m){mode=m;t=0;dir=0;}
 public void Click(){if(Free){Set(shout?6:2);shout=!shout;}}
 public void Limit(Rectangle r){
  x=Math.Max(r.Left,Math.Min(r.Right-W,x));y=Math.Max(r.Top,Math.Min(r.Bottom-h,y));
 }
 public void Step(Rectangle r){
  t++;dir=0;
  if(mode==1){
   double speed=h*.01833;
   if(y<r.Bottom-h)y=Math.Min(r.Bottom-h,y+speed);
   else {dir=side*1.48;x+=side*speed;if(x<=r.Left||x>=r.Right-W){side=-side;Set(0);}}
  }else if((mode==0||mode==4||mode==8)&&t>=42)Set(1);
  else if(mode==2&&t>=33||mode==6&&t>=96)Set(4);
  else if(mode==5&&t>=192)Set(0);
  Limit(r);
 }
}
