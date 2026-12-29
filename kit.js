const W=1080,H=1350,T=16;const cv=document.createElement('canvas');cv.width=W;cv.height=H;document.body.style.margin=0;document.body.append(cv);const c=cv.getContext('2d');
const F=['600 60px "Geist"','400 30px "Geist"','500 30px "Geist"'],N='"Geist"',ink='#15171C',mut='#5B616D',ln='#E3E5EA',A='#2F5BEA',B='#0E9F6E',bot='#D93A40',pg='#E9E6DF';
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),seg=(t,a,b)=>cl((t-a)/(b-a)),out=x=>1-Math.pow(1-x,4),io=x=>x<.5?8*x**4:1-Math.pow(-2*x+2,4)/2,mix=(a,b,x)=>a+(b-a)*x;
const rnd=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const over=[];
const txt=(s,x,y,font,col,al='left',sp=0,a=1)=>{c.save();c.globalAlpha*=a;c.font=font+' '+N;c.fillStyle=col;c.textAlign=al;c.letterSpacing=sp+'px';const w=c.measureText(s).width,l=al=='right'?x-w:al=='center'?x-w/2:x;if(l<40||l+w>1040)over.push(s);c.fillText(s,x,y);c.restore();return w};
const rr=(x,y,w,h,r,col)=>{if(w<=0)return;c.beginPath();c.roundRect(x,y,w,h,Math.min(r,w/2));c.fillStyle=col;c.fill()};
const fadeIn=(a,f)=>{if(a<=0)return;c.save();c.globalAlpha*=a;f();c.restore()};
const LOOP=T-.45;
function render(t){scene(Math.min(t,LOOP));const f=seg(t,LOOP,T);if(f>0)fadeIn(f,()=>scene(0))}
function frame(t,h1,h2,caps,title,sub,src){c.fillStyle=pg;c.fillRect(0,0,W,H);
 txt(h1,64,128,'600 88px',ink,'left',-4);txt(h2,64,224,'600 88px',ink,'left',-4);
 caps.forEach(([a,s],i)=>{const b=i<caps.length-1?caps[i+1][0]:99;if(t>=a&&t<b){const k=i?out(seg(t,a,a+.35)):1,e=b<99?1-seg(t,b-.18,b):1;txt(s,66,300+(1-k)*20,'500 41px',mut,'left',-1,Math.min(k,e))}});
 c.save();c.shadowColor='rgba(40,34,20,.16)';c.shadowBlur=50;c.shadowOffsetY=20;rr(64,350,952,890,28,'#fff');c.restore();
 txt(title,108,424,'600 38px',ink,'left',-1);txt(sub,108,468,'400 30px',mut);
 txt(src,66,1302,'400 27px',mut);txt('@valentinyeo',1014,1302,'600 31px',ink,'right')}
function panel(t,at,title,items){const k=out(seg(t,at,at+.6));if(k<=0)return;c.save();c.beginPath();c.roundRect(64,350,952,890,28);c.clip();c.translate(0,(1-k)*900);
 c.fillStyle='#fff';c.fillRect(64,350,952,890);txt(title,108,452,'600 52px',ink,'left',-2);
 items.forEach(([m,h,d,col],i)=>{const q=out(seg(t,at+.35+i*.3,at+.85+i*.3)),y=590+i*220+(1-q)*24;fadeIn(q,()=>{c.fillStyle=ln;c.fillRect(108,y-80,864,2);c.beginPath();c.arc(144,y+16,36,0,7);c.fillStyle=col||ink;c.fill();
  if(m=='x'||m=='v'){c.beginPath();if(m=='x'){c.moveTo(131,y+3);c.lineTo(157,y+29);c.moveTo(157,y+3);c.lineTo(131,y+29)}else{c.moveTo(128,y+17);c.lineTo(140,y+29);c.lineTo(161,y+4)}c.strokeStyle='#fff';c.lineWidth=6;c.lineCap='round';c.lineJoin='round';c.stroke()}
  else txt(m,144,y+29,'600 38px','#fff','center');
  txt(h,206,y+8,'600 42px',ink,'left',-1.2);txt(d,206,y+58,'400 34px',mut,'left',-.4)})});c.restore()}
function cursor(x,y,pr){c.save();c.translate(x,y);c.scale(1.9*pr,1.9*pr);c.beginPath();c.moveTo(0,0);c.lineTo(0,27);c.lineTo(6.6,21);c.lineTo(11,31);c.lineTo(16,29);c.lineTo(11.6,19.3);c.lineTo(20,19);c.closePath();c.fillStyle='#000';c.fill();c.lineWidth=2;c.strokeStyle='#fff';c.stroke();c.restore()}
