const R=[['Jun 2024','Split','Harness','Developer tools'],['May 2025','Eppo','Datadog','System monitoring'],['Sep 2025','Statsig','OpenAI','Makes ChatGPT'],['Jan 2026','DevCycle','Dynatrace','System monitoring'],['May 2026','Statsig','Amplitude','Partnership deal'],['Sep 2026','VWO + AB Tasty','Wingify','Merged, then relaunched']];
const CAPS=[[0,'Six deals since June 2024.'],[3,'Statsig customers moved twice in 8 months.'],[6.6,'VWO and AB Tasty are now one company.'],[10,'Three questions for your vendor.']];
function scene(t){frame(t,'Who owns your','A/B testing tool now?',CAPS,'Testing tools and their new homes','Newest deals at the bottom','Sources: company announcements, 2024 to 2026');
 const s1=Math.min(seg(t,3,3.4),1-seg(t,6.3,6.6)),s2=Math.min(seg(t,6.6,7),1-seg(t,9.7,10));
 R.forEach(([d,a,b,n],i)=>{const y=552+i*117,h1=i==2||i==4?s1:0,h2=i==5?s2:0,h=Math.max(h1,h2),sw=Math.sin(Math.PI*seg(t,.5+i*.28,1.1+i*.28)),dim=1-.68*Math.max(s1*(1-h1),s2*(1-h2));
  c.fillStyle=ln;c.fillRect(108,y-52,864,2);fadeIn(Math.max(h,sw*.6),()=>rr(84,y-48,912,111,16,'#E6ECFE'));
  fadeIn(dim,()=>{txt(d,108,y+18,'400 31px',mut);txt(a,276,y+18,'600 40px',ink,'left',-1.2);
   const x=590;c.strokeStyle=mut;c.lineWidth=4;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(x,y+5);c.lineTo(x+36,y+5);c.moveTo(x+24,y-7);c.lineTo(x+36,y+5);c.lineTo(x+24,y+17);c.stroke();
   txt(b,650,y+2,'600 40px',A,'left',-1.2);txt(n,650,y+42,'400 29px',mut,'left',-.7)})});
 panel(t,10,'Ask your vendor this week',[['1','Who owns you now?','And who decides what gets built next?'],['2','What happens to our contract?','Ask about price, support and end date.'],['3','Can we export every past test?','Get a copy before you need one.']])}
