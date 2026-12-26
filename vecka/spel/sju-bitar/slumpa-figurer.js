// Slumpar kandidater till figurer: spegelsymmetriska kring x = 0 (stora och små trianglarna i par, mellantriangeln,
// kvadraten och parallellogrammet på mitten), bitarna kant mot kant, utan hål och högst 7×7.
// Kör: node vecka/spel/sju-bitar/slumpa-figurer.js [antal] [frö] > kandidater.json
// Varje kandidat är packad som i ovning.json, med omkretsen som namn (hög omkrets = bitarna syns = lättare).
// Figurerna i spelet valdes för hand ur sådana kandidater, fick namn och nivå och skrevs med figurer.js.
var S=require('./sju-bitar.js');
var N=+process.argv[2]||200,fro=+process.argv[3]||1;
function slump(a){return function(){a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
var r=slump(fro);
function kant(a,c){var tot=0;for(var p=0;p<a.length;p++){var p1=a[p],p2=a[(p+1)%a.length];for(var q=0;q<c.length;q++){var q1=c[q],q2=c[(q+1)%c.length];
 var dx=p2[0]-p1[0],dy=p2[1]-p1[1],L=Math.hypot(dx,dy),ex=q2[0]-q1[0],ey=q2[1]-q1[1];
 if(Math.abs(dx*ey-dy*ex)>1e-6)continue;if(Math.abs(dx*(q1[1]-p1[1])-dy*(q1[0]-p1[0]))/L>1e-6)continue;
 var t1=((q1[0]-p1[0])*dx+(q1[1]-p1[1])*dy)/L,t2=((q2[0]-p1[0])*dx+(q2[1]-p1[1])*dy)/L;tot+=Math.max(0,Math.min(L,Math.max(t1,t2))-Math.max(0,Math.min(t1,t2)));}}return tot;}
function hal(fig){var pol=S.figurPolygoner(fig),st=S.storlek(fig),d=0.1,W=Math.ceil(st[0]/d)+3,H=Math.ceil(st[1]/d)+3,g=new Uint8Array(W*H);
 function inne(x,y,h){var o=false;for(var i=0,j=h.length-1;i<h.length;j=i++){var xi=h[i][0],yi=h[i][1],xj=h[j][0],yj=h[j][1];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)o=!o;}return o;}
 for(var yy=0;yy<H;yy++)for(var xx=0;xx<W;xx++){var x=(xx-1)*d+0.013,y=(yy-1)*d+0.017;
   // utvidga lite så att sprickor syns som fyllda: kolla 5 punkter
   if(pol.some(function(h){return inne(x,y,h)||inne(x+.04,y,h)||inne(x-.04,y,h)||inne(x,y+.04,h)||inne(x,y-.04,h);}))g[yy*W+xx]=1;}
 var st2=[0];g[0]=2;while(st2.length){var c=st2.pop(),cx=c%W,cy=(c-cx)/W;[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(o){var nx=cx+o[0],ny=cy+o[1];if(nx<0||ny<0||nx>=W||ny>=H)return;var n=ny*W+nx;if(!g[n]){g[n]=2;st2.push(n);}});}
 for(var i=0;i<W*H;i++)if(!g[i])return true;return false;}
function axlar(h){var u=[];for(var i=0;i<h.length;i++){var p=h[i],q=h[(i+1)%h.length];u.push([-(q[1]-p[1]),q[0]-p[0]]);}return u;}
function overlappar(a,b){var ax=axlar(a).concat(axlar(b));for(var i=0;i<ax.length;i++){var n=ax[i],L=Math.hypot(n[0],n[1]);n=[n[0]/L,n[1]/L];
 var a0=Infinity,a1=-Infinity,b0=Infinity,b1=-Infinity;a.forEach(function(p){var v=p[0]*n[0]+p[1]*n[1];a0=Math.min(a0,v);a1=Math.max(a1,v);});
 b.forEach(function(p){var v=p[0]*n[0]+p[1]*n[1];b0=Math.min(b0,v);b1=Math.max(b1,v);});if(Math.min(a1,b1)-Math.max(a0,b0)<1e-6)return false;}return true;}
function lika(a,b){return Math.abs(a[0]-b[0])<1e-6&&Math.abs(a[1]-b[1])<1e-6;}
function passa(i,pts){for(var k=0;k<8;k++)for(var f=0;f<2;f++){var h=S.horn(i,{k:k,f:f,x:0,y:0});var t=[pts[0][0]-h[0][0],pts[0][1]-h[0][1]];
  // prova att hörn 0 hamnar på vilket pts som helst
  for(var a=0;a<pts.length;a++){var dx=pts[a][0]-h[0][0],dy=pts[a][1]-h[0][1];if(h.every(function(p){return pts.some(function(q){return lika([p[0]+dx,p[1]+dy],q);});}))return{k:k,f:f,x:dx,y:dy};}}return null;}
function spegla(i,l){return passa(i,S.horn(i,l).map(function(p){return[-p[0],p[1]];}));}
function fri(lagen,i,l){var h=S.horn(i,l);return lagen.every(function(m,j){return !m||j===i||!overlappar(h,S.horn(j,m));});}
function ror(lagen,i,l){var h=S.horn(i,l);return lagen.some(function(m,j){return m&&j!==i&&kant(h,S.horn(j,m))>0.05;});}
function placerade(lagen){var u=[];lagen.forEach(function(m,j){if(m)u.push(j);});return u;}
function allaHorn(lagen){var u=[];lagen.forEach(function(m,j){if(m)S.horn(j,m).forEach(function(p){u.push(p);});});return u;}
// centrerad bit: välj vridning, x så att mitt i x=0, y så att något hörn får samma y som ett befintligt hörn
function centrerad(lagen,i,symkrav){
  for(var f=0;f<300;f++){var l={k:Math.floor(r()*8),f:i===6?Math.floor(r()*2):0,x:0,y:0};
    var h=S.horn(i,l);
    if(symkrav){var sp=h.map(function(p){return[-p[0],p[1]];});var m=S.mitt(i,l);sp=sp.map(function(p){return[p[0]+2*m[0],p[1]];});if(!h.every(function(p){return sp.some(function(q){return lika(p,q);});}))continue;}
    var m=S.mitt(i,l);l.x=-m[0];
    var ah=allaHorn(lagen);if(!ah.length){return l;}
    var q=ah[Math.floor(r()*ah.length)],p=S.horn(i,l)[Math.floor(r()*h.length)];
    var nl=S.flytta(l,0,q[1]-p[1]);
    if(fri(lagen,i,nl)&&ror(lagen,i,nl))return nl;}
  return null;}
function par(lagen,i,j){
  for(var f=0;f<400;f++){var pl=placerade(lagen),b=pl[Math.floor(r()*pl.length)],hb=S.horn(b,lagen[b]);
    var l={k:Math.floor(r()*8),f:0,x:0,y:0},h=S.horn(i,l);
    var a=Math.floor(r()*h.length),c=Math.floor(r()*hb.length);
    var p1=h[a],p2=h[(a+1)%h.length],q1=hb[c],q2=hb[(c+1)%hb.length];
    var d1=[p2[0]-p1[0],p2[1]-p1[1]],d2=[q1[0]-q2[0],q1[1]-q2[1]];
    if(Math.abs(d1[0]*d2[1]-d1[1]*d2[0])>1e-6||d1[0]*d2[0]+d1[1]*d2[1]<0)continue;
    var mal=r()<.5?[q2,p1]:[q1,p2];var nl=S.flytta(l,mal[0][0]-mal[1][0],mal[0][1]-mal[1][1]);
    if(S.mitt(i,nl)[0]<0.2)continue;
    var sp=spegla(i,nl);if(!sp)continue;
    var t=lagen.slice();if(!fri(t,i,nl))continue;t[i]=nl;if(!fri(t,j,sp))continue;
    lagen[i]=nl;lagen[j]=sp;return true;}
  return false;}
var ut=[];
for(var f=0;f<N*50&&ut.length<N;f++){
  var lagen=[];var steg=[['c',2],['p',0,1],['p',3,4],['c',5],['c',6]];
  var forst=steg.shift();steg.sort(function(){return r()-.5;});
  // börja med mellantriangeln eller kvadraten
  if(r()<.5){steg.unshift(forst);forst=steg.splice(steg.findIndex(function(s){return s[1]===5;}),1)[0];}
  lagen[forst[1]]=centrerad(lagen,forst[1],true);
  var ok=!!lagen[forst[1]];
  steg.forEach(function(s){if(!ok)return;if(s[0]==='c'){var l=centrerad(lagen,s[1],s[1]!==6);if(!l)ok=false;else lagen[s[1]]=l;}else if(!par(lagen,s[1],s[2]))ok=false;});
  if(!ok)continue;
  var fig=S.normalisera({namn:'',niva:0,bitar:lagen}),st=S.storlek(fig);
  if(st[0]>7||st[1]>7)continue;
  if(S.kontrollera(fig).length||hal(fig))continue;
  var pol=S.figurPolygoner(fig),om=0;pol.forEach(function(h){for(var q=0;q<h.length;q++){var a=h[q],b=h[(q+1)%h.length];om+=Math.hypot(b[0]-a[0],b[1]-a[1]);}});
  var delad=0;for(var x=0;x<7;x++)for(var y=x+1;y<7;y++)delad+=kant(pol[x],pol[y]);
  try{var p=S.packa(fig);}catch(e){continue;}
  p[0]=(om-2*delad).toFixed(1);ut.push(p);}
console.log(JSON.stringify(ut));
