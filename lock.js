(function(){"use strict";const bn=["TopLeft","TopRight","BottomRight","BottomLeft"];function ho(t,e,o){const i=t.borderRadius;if(i&&!i.includes("%")&&!i.includes(" ")&&!i.includes("/"))return Math.min(parseFloat(i)||0,e/2,o/2);const n=t.borderTopLeftRadius;return!n.includes("%")&&!n.includes(" ")&&n===t.borderTopRightRadius&&n===t.borderBottomRightRadius&&n===t.borderBottomLeftRadius?Math.min(parseFloat(n)||0,e/2,o/2):bn.map(s=>{const[f="0",l=f]=t[`border${s}Radius`].split(" ");return{x:Math.max(0,Dt(f,e)),y:Math.max(0,Dt(l,o))}})}const fo=t=>typeof t=="number"?t>0:t.some(e=>e.x>0&&e.y>0),yn=(t,e)=>typeof t=="number"?Math.max(0,t-e):t.map(o=>({x:Math.max(0,o.x-e),y:Math.max(0,o.y-e)})),ra=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function yt(t,e){const o=[];let i=0,n=0;for(let s=0;s<t.length;s++){const f=t[s];f==="("?i++:f===")"?i--:f===e&&i===0&&(o.push(t.slice(n,s)),n=s+1)}return o.push(t.slice(n)),o.map(s=>s.trim()).filter(Boolean)}const Dt=(t,e)=>t.endsWith("%")?e*parseFloat(t)/100:parseFloat(t)||0;function Ht(t,e){if(!t)return e/2;const o=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(t);return o?e*Number(o[1])/100+(o[2]==="-"?-1:1)*Number(o[3]):/^-?[\d.]/.test(t)?Dt(t,e):t==="left"||t==="top"?0:t==="right"||t==="bottom"?e:e/2}function za(t,e,o){let[i,n,s,f]=yt(t," ");return f?[i==="right"?e-Ht(n,e):Ht(n,e),s==="bottom"?o-Ht(f,o):Ht(f,o)]:((i==="top"||i==="bottom"||n==="left"||n==="right")&&([i,n]=[n,i]),[Ht(i,e),Ht(n,o)])}const mo=new WeakMap;function $t(t,e=""){const o=mo.get(t);if(o&&o.key===e)return o.ok;let i=!1;try{const n=document.createElement("canvas");n.width=n.height=1;const s=n.getContext("2d",{willReadFrequently:!0});s&&(s.drawImage(t,0,0,1,1),s.getImageData(0,0,1,1),i=!0)}catch{}return mo.set(t,{key:e,ok:i}),i}const Ia=new WeakMap;function Oa(t,e){if(t.complete)return t.naturalWidth>0;if(!e)return!1;let o=Ia.get(t);if(!o){const i=o=new Set;Ia.set(t,i),t.addEventListener("load",()=>{Ia.delete(t),i.forEach(n=>n())},{once:!0})}return o.add(e),!1}const Mn=t=>{try{const e=new URL(t,location.href);return e.protocol==="data:"||e.protocol==="blob:"||e.origin===location.origin}catch{return!1}},xa=new Map;function po(t){let e=xa.get(t);return e||(xa.size>200&&xa.clear(),e=new Image,Mn(t)||(e.crossOrigin="anonymous"),e.decoding="async",e.src=t,xa.set(t,e)),e}function go(t,e,o,i,n,s,f){const l=f.objectFit;let c=n.w,h=n.h;if(l!=="fill"){const M=Math.min(n.w/o,n.h/i),C=l==="cover"?Math.max(n.w/o,n.h/i):l==="none"?1:l==="scale-down"?Math.min(1,M):M;c=o*C,h=i*C}const[x,m]=za(f.objectPosition,n.w-c,n.h-h),b=fo(s)||c>n.w+.5||h>n.h+.5;b&&(t.save(),t.beginPath(),t.roundRect(n.x,n.y,n.w,n.h,s),t.clip()),t.drawImage(e,n.x+x,n.y+m,c,h),b&&t.restore()}const wo=new WeakMap;let xo=!1;function Sn(t,e,o,i,n,s){if(xo)return;const f=`${o}|${s}|${Math.round(i.w)}x${Math.round(i.h)}`;let l=wo.get(e);if(!l||l.key!==f){const c=e.cloneNode(!0),h=[e,...e.querySelectorAll("*")],x=[c,...c.querySelectorAll("*")];h.forEach((b,M)=>{const C=getComputedStyle(b),z=x[M];z.removeAttribute("class"),z.style.fill=C.fill,z.style.stroke=C.stroke,z.style.animation="none"}),c.setAttribute("xmlns","http://www.w3.org/2000/svg"),c.setAttribute("width",String(i.w)),c.setAttribute("height",String(i.h)),c.style.color=o;const m=new Image;m.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(c))}`,l={key:f,image:m},wo.set(e,l)}Oa(l.image,n)&&($t(l.image)?t.drawImage(l.image,i.x,i.y,i.w,i.h):xo=!0)}function vo(t,e){const o=[];for(const i of t){const n=yt(i," "),s=[];for(;n.length&&/^-?[\d.]+(%|px)$/.test(n[n.length-1]);)s.unshift(n.pop());if(!n.length)continue;const f=n.join(" ").replace(/currentcolor/gi,e);s.length||o.push({color:f,at:null,px:!1});for(const l of s)o.push({color:f,at:parseFloat(l),px:l.endsWith("px")})}return o.length>1?o:null}function bo(t,e){const o=/^url\((['"]?)(.*)\1\)$/.exec(t);if(o)return{kind:"url",src:o[2]};const i=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(t);if(!i)return null;const n=!!i[1],s=yt(i[3],","),f=s[0]??"",l=f.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),c=l===""&&f!=="";if(i[2]==="linear"){let C=Math.PI,z="",O=c;if(/^to\s/.test(l)){const N=/top/.test(l)?"t":/bottom/.test(l)?"b":"",w=/left/.test(l)?"l":/right/.test(l)?"r":"";N&&w?z=N+w:C={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[N||w]??Math.PI,O=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(l)){const N=parseFloat(l);C=l.endsWith("turn")?N*Math.PI*2:l.endsWith("grad")?N*Math.PI/200:l.endsWith("rad")?N:N*Math.PI/180,O=!0}const P=vo(O?s.slice(1):s,e);return P&&{kind:"linear",repeating:n,stops:P,angle:C,corner:z}}const h=c||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(l),[x="",m="center"]=h?l.split(/\s*\bat\s+/):[],b=x.match(/-?[\d.]+(px|%)/g)??[],M=vo(h?s.slice(1):s,e);return M&&{kind:"radial",repeating:n,stops:M,circle:/circle/.test(x)||b.length===1,extent:/(closest|farthest)-(side|corner)/.exec(x)?.[0]??"farthest-corner",size:b,at:m}}const va=new Map;function Tn(t){const e=t.backgroundImage,o=/currentcolor/i.test(e)?`${e}|${t.color}`:e;let i=va.get(o);return i||(va.size>300&&va.clear(),i=yt(e,",").map(n=>bo(n,t.color)),va.set(o,i)),i}function yo(t){const e=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(t);if(e)return`rgba(${e[1]}, ${e[2]}, ${e[3]}, 0)`;const o=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(t);return o?`${o[1]} / 0)`:t}function Mo(t,e,o,i=1){const n=t.map(x=>x.at===null?null:x.px?x.at/Math.max(e,1e-6):x.at/100);n[0]===null&&(n[0]=0),n[n.length-1]===null&&(n[n.length-1]=1);for(let x=1;x<n.length;x++){if(n[x]===null){let m=x;for(;n[m]===null;)m++;const b=n[x-1],M=Math.max(n[m],b);for(let C=x;C<m;C++)n[C]=b+(M-b)*(C-x+1)/(m-x+1)}n[x]=Math.max(n[x],n[x-1])}let s=[];t.forEach((x,m)=>{const b=n[m],M=t[m-1],C=t[m+1],z=!ra(x.color),O=z&&!!M&&ra(M.color),P=z&&!!C&&ra(C.color);O&&s.push([b,yo(M.color)]),P&&s.push([b,yo(C.color)]),!O&&!P&&s.push([b,x.color])});let f=s[0][0],l=s[s.length-1][0];const c=l-f;if(o&&c>1e-4){const x=Math.floor(-f/c),m=Math.ceil((i-f)/c)-x;if(m>200)return null;const b=s;s=[];for(let M=x;M<x+m;M++)for(const[C,z]of b)s.push([C+M*c,z]);f+=x*c,l=f+m*c}const h=Math.max(l-f,.02/Math.max(e,1e-6));return{from:f,to:f+h,stops:s.map(([x,m])=>[Math.min(1,Math.max(0,(x-f)/h)),m])}}function So(t,e,o,i){if(e.kind==="linear"){let C=e.angle;if(e.corner){const k=Math.atan2(i,o);C={tr:k,br:Math.PI-k,bl:Math.PI+k,tl:-k}[e.corner]??k}const z=Math.sin(C),O=Math.cos(C),P=Math.abs(o*z)+Math.abs(i*O),N=Mo(e.stops,P,e.repeating);if(!N)return;const w=k=>o/2+z*P*(k-.5),p=k=>i/2-O*P*(k-.5),A=t.createLinearGradient(w(N.from),p(N.from),w(N.to),p(N.to));for(const[k,G]of N.stops)A.addColorStop(k,G);t.fillStyle=A,t.fillRect(0,0,o,i);return}const[n,s]=za(e.at,o,i),f=[Math.abs(n),Math.abs(o-n)],l=[Math.abs(s),Math.abs(i-s)],c=e.extent.startsWith("closest")?Math.min:Math.max;let h=c(...f),x=c(...l);if(e.size.length?(h=Dt(e.size[0],o),x=e.size[1]?Dt(e.size[1],i):h):e.circle?h=x=e.extent.endsWith("corner")?Math.hypot(h,x):c(h,x):e.extent.endsWith("corner")&&(h*=Math.SQRT2,x*=Math.SQRT2),h<.01||x<.01)return;const m=Mo(e.stops,h,e.repeating,Math.hypot(Math.max(...f)/h,Math.max(...l)/x));if(!m)return;const b=Math.max(0,h*m.from),M=t.createRadialGradient(0,0,b,0,0,Math.max(h*m.to,b+.001));for(const[C,z]of m.stops)M.addColorStop(C,z);t.save(),t.translate(n,s),t.scale(1,x/h),t.fillStyle=M,t.fillRect(-n,-s*h/x,o,i*h/x),t.restore()}function En(t,e,o,i,n){const s=Tn(e),f=yt(e.backgroundSize,","),l=yt(e.backgroundPosition,","),c=yt(e.backgroundRepeat,",");for(let h=s.length-1;h>=0;h--){const x=s[h];if(!x)continue;let m=null,b=o.w,M=o.h;if(x.kind==="url"){if(m=po(x.src),!Oa(m,n)||!$t(m))continue;b=m.naturalWidth,M=m.naturalHeight}const C=f[h%f.length]??"auto";if(C==="cover"||C==="contain"){const Q=(C==="cover"?Math.max:Math.min)(o.w/b,o.h/M);b*=Q,M*=Q}else{const[Q="auto",ce="auto"]=yt(C," "),me=b/M;Q!=="auto"&&(b=Dt(Q,o.w)),ce!=="auto"&&(M=Dt(ce,o.h)),m&&Q!=="auto"&&ce==="auto"&&(M=b/me),m&&Q==="auto"&&ce!=="auto"&&(b=M*me)}if(!(b>=.5&&M>=.5))continue;const[z,O]=za(l[h%l.length]??"0% 0%",o.w-b,o.h-M),P=c[h%c.length]??"repeat",[N,w=N]=P.split(" "),p=P!=="repeat-y"&&N!=="no-repeat",A=P!=="repeat-x"&&w!=="no-repeat",k=o.x+z,G=o.y+O,U=p?Math.floor((i.x-k)/b):0,q=p?Math.floor((i.x+i.w-k-.01)/b):0,Z=A?Math.floor((i.y-G)/M):0,ue=A?Math.floor((i.y+i.h-G-.01)/M):0;if(!((q-U+1)*(ue-Z+1)>400))try{for(let Q=Z;Q<=ue;Q++)for(let ce=U;ce<=q;ce++)t.save(),t.translate(k+ce*b,G+Q*M),m?t.drawImage(m,0,0,b,M):So(t,x,b,M),t.restore()}catch{t.restore()}}}function Rn(t,e,o,i,n,s,f,l){const c=e.textContent??"";let h=c.replace(/\s+/g," ").trim();if(!h)return;l.selectNodeContents(e);const x=[...l.getClientRects()].filter(w=>w.width>.5);if(!x.some(f))return;const m=o.textTransform;m==="uppercase"?h=h.toLocaleUpperCase(s):m==="lowercase"?h=h.toLocaleLowerCase(s):m==="capitalize"&&(h=h.replace(/(^|\s)(\S)/g,(w,p,A)=>p+A.toUpperCase()));const b=o.direction==="rtl";t.font=`${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`,"letterSpacing"in t&&(t.letterSpacing=o.letterSpacing==="normal"?"0px":o.letterSpacing),t.direction=b?"rtl":"ltr",t.textAlign="left",t.fillStyle=o.color,t.textBaseline="alphabetic";const M=t.measureText("Hgİş"),C=M.fontBoundingBoxAscent,z=M.fontBoundingBoxDescent,O=t.measureText(" ").width,P=h.split(" ");let N=0;x.forEach((w,p)=>{let A="";if(p===x.length-1)A=P.slice(N).join(" ");else for(;N<P.length;){const U=A?`${A} ${P[N]}`:P[N];if(A&&t.measureText(U).width>w.width+1)break;A=U,N++}if(!A||!f(w))return;const k=p===0&&!b&&/^\s/.test(c)&&w.width-t.measureText(A).width>O*.5?O:0,G=w.top-n+(w.height-(C+z))/2+C;t.fillText(A,w.left-i+k,G)})}let Mt;function kn(t,e,o,i){const n=t.getTransform(),s=n.a,f=n.d,l=Math.max(0,Math.floor(e.x*s+n.e)),c=Math.max(0,Math.floor(e.y*f+n.f)),h=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*s+n.e))-l,x=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*f+n.f))-c;if(h<1||x<1)return;const m=Math.ceil(i*s*3);Mt??=document.createElement("canvas"),Mt.width=h+2*m,Mt.height=x+2*m;const b=Mt.getContext("2d");b&&(b.imageSmoothingEnabled=!1,b.drawImage(t.canvas,l,c,h,x,m,m,h,x),b.drawImage(Mt,m,m,1,x,0,m,m,x),b.drawImage(Mt,m+h-1,m,1,x,m+h,m,m,x),b.drawImage(Mt,0,m,h+2*m,1,0,0,h+2*m,m),b.drawImage(Mt,0,m+x-1,h+2*m,1,0,m+x,h+2*m,m),t.save(),t.beginPath(),t.roundRect(e.x,e.y,e.w,e.h,o),t.clip(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.clearRect(l,c,h,x),t.filter=`blur(${i*s}px)`,t.drawImage(Mt,l-m,c-m),t.restore())}function An(t,e){const o=t.maskImage||t.webkitMaskImage;if(!o||o==="none"||!o.includes("gradient(")||yt(o,",").length!==1)return null;const i=t.maskSize||"auto",n=t.maskPosition||"0% 0%";if(i!=="auto"&&i!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(n))return null;const f=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(o)?e.w:e.h,l=o.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(h,x,m,b)=>`${f*Number(x)/100+(m==="-"?-1:1)*Number(b)}px`);if(l.includes("calc("))return null;const c=bo(l,t.color);return c&&c.kind!=="url"?c:null}const Cn=[];let Wa=0;function Fn(t,e,o,i){const n=t.getTransform(),s=Math.max(0,Math.floor(e.x*n.a+n.e)),f=Math.max(0,Math.floor(e.y*n.d+n.f)),l=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*n.a+n.e))-s,c=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*n.d+n.f))-f;if(l<1||c<1)return;const h=Cn[Wa]??=[document.createElement("canvas"),document.createElement("canvas")],x=h.map(M=>(M.width=l,M.height=c,M.getContext("2d"))),[m,b]=x;if(!m||!b)return void i();m.drawImage(t.canvas,s,f,l,c,0,0,l,c),t.save(),t.beginPath(),t.rect(e.x,e.y,e.w,e.h),t.clip(),Wa++;try{i()}finally{Wa--,t.restore()}b.drawImage(t.canvas,s,f,l,c,0,0,l,c);try{for(const[M,C]of[[m,"destination-out"],[b,"destination-in"]])M.globalCompositeOperation=C,M.setTransform(n.a,0,0,n.d,n.e-s+e.x*n.a,n.f-f+e.y*n.d),So(M,o,e.w,e.h),M.setTransform(1,0,0,1,0,0),M.globalCompositeOperation="source-over"}catch{return}t.save(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.filter="none",t.clearRect(s,f,l,c),t.drawImage(h[0],s,f),t.globalCompositeOperation="lighter",t.drawImage(h[1],s,f),t.restore()}function Pn(t,e){const o=t.position!=="static",i=(o||e)&&t.zIndex!=="auto"&&parseInt(t.zIndex,10)||0;return i?[i<0?0:3,i]:[o||t.opacity!=="1"||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||(t.backdropFilter||"none")!=="none"?2:1,0]}function Bn(t,e){if(!t||t==="none")return null;const o=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(t);if(o){const z=new Path2D;return z.addPath(new Path2D(o[1]),new DOMMatrix().translate(e.x,e.y)),z}const i=/^inset\((.*)\)$/s.exec(t);if(!i)return null;const[n,s=""]=i[1].split(/\s+round\s+/),f=(z,O)=>z.endsWith("%")?parseFloat(z)/100*O:parseFloat(z)||0,l=n.trim().split(/\s+/),c=f(l[0],e.h),h=f(l[1]??l[0],e.w),x=f(l[2]??l[0],e.h),m=f(l[3]??l[1]??l[0],e.w),b=Math.max(0,e.w-m-h),M=Math.max(0,e.h-c-x),C=new Path2D;return C.roundRect(e.x+m,e.y+c,b,M,Math.min(s?f(s.trim().split(/\s+/)[0],Math.min(b,M)):0,b/2,M/2)),C}const Ln=["Top","Right","Bottom","Left"],qt=(t,e)=>[2*t[0]-e[0],2*t[1]-e[1]],To=t=>t.width<=0||t.height<=0||t.width<=1&&t.height<=1;let Xa;function Dn(t){if(Xa?.of===t)return Xa.is;let e;try{e=Intl.getCanonicalLocales(t)[0]}catch{}return Xa={of:t,is:e},e}function Eo(t,e,o){const{origin:i,region:n,pinnedIn:s,skip:f,onStale:l,cacheKey:c=document.documentElement.className,found:h}=o,x=i.left,m=i.top,b=[],M=w=>!n||w.right>n.left&&w.left<n.right&&w.bottom>n.top&&w.top<n.bottom,C=Dn(document.documentElement.lang),z=document.createRange(),O=(w,p,A=!1,k=getComputedStyle(w),G)=>{if(f?.(w))return;const U=k.display;if(U==="none"||k.visibility==="hidden")return;const q=p*Number(k.opacity);if(q<.01)return;const Z=A||w===e?"":k.position;if(Z==="fixed"||Z==="sticky"){b.push({element:w,opacity:p}),h?.pinned.push(w);return}const ue=()=>{const Y=/flex|grid/.test(U),$=[];if(k.contentVisibility==="hidden")return;const K=w instanceof HTMLDetailsElement&&!w.open?w.querySelector(":scope > summary"):void 0;for(const ee of w.childNodes){if(K!==void 0&&ee!==K)continue;if(!(ee instanceof Element)){$.push({node:ee,childStyle:null,layer:1,z:0});continue}const te=getComputedStyle(ee);let V;const be=te.position;if(be!=="fixed"&&be!=="sticky"&&te.display!=="contents"&&(V=ee.getBoundingClientRect(),To(V)||!M(V)))continue;const[ve,L]=Pn(te,Y);$.push({node:ee,childStyle:te,layer:ve,z:L,rect:V})}$.sort((ee,te)=>ee.layer-te.layer||ee.z-te.z);for(const{node:ee,childStyle:te,rect:V}of $)te?O(ee,q,!1,te,V):ee.nodeType===Node.TEXT_NODE&&(t.globalAlpha=q,Rn(t,ee,k,x,m,C,M,z))};if(U==="contents"){ue();return}const Q=G??w.getBoundingClientRect();if(To(Q)||!M(Q))return;if(h){if(A)h.touched=!0;else if(!h.loose){const Y=w.style;h.loose=k.animationName!=="none"||k.backgroundImage!=="none"&&k.backgroundAttachment.includes("fixed")||!!Y&&!!(Y.transform||Y.translate||Y.rotate||Y.scale)}}const ce={x:Q.left-x,y:Q.top-m,w:Q.width,h:Q.height},me=Bn(k.clipPath,ce);me&&(t.save(),t.clip(me));try{const Y=An(k,ce);Y?Fn(t,ce,Y,()=>N(w,k,Q,ce,q,ue,U==="inline")):N(w,k,Q,ce,q,ue,U==="inline")}finally{me&&t.restore()}},P=(w,p,A)=>{const k=w.backgroundClip!=="text",G=k?w.backgroundColor:"";if(k&&ra(G)&&(t.beginPath(),t.roundRect(p.x,p.y,p.w,p.h,A()),t.fillStyle=G,t.fill()),k&&w.backgroundImage!=="none"){const U={...p};n&&(U.x=Math.max(p.x,n.left-x),U.y=Math.max(p.y,n.top-m),U.w=Math.min(p.x+p.w,n.right-x)-U.x,U.h=Math.min(p.y+p.h,n.bottom-m)-U.y);const q=w.backgroundAttachment.includes("fixed")?{x:-x,y:-m,w:innerWidth,h:innerHeight}:p;t.save(),t.beginPath(),t.roundRect(p.x,p.y,p.w,p.h,A()),t.clip(),En(t,w,q,U,l),t.restore()}if(w.borderWidth!=="0px"){const U=Ln.map($=>({width:parseFloat(w[`border${$}Width`])||0,line:w[`border${$}Style`],color:w[`border${$}Color`]})),[q,Z,ue,Q]=U.map($=>$.width),ce=U.every($=>$.width===q&&$.line===U[0].line&&$.color===U[0].color),me=[[p.x,p.y],[p.x+p.w,p.y],[p.x+p.w,p.y+p.h],[p.x,p.y+p.h]],Y=[[p.x+Q,p.y+q],[p.x+p.w-Z,p.y+q],[p.x+p.w-Z,p.y+p.h-ue],[p.x+Q,p.y+p.h-ue]];U.forEach(({width:$,line:K,color:ee},te)=>{if(!(!($>0)||K==="none"||!ra(ee)||ce&&te>0)){if(t.save(),t.beginPath(),ce)t.roundRect(p.x+$/2,p.y+$/2,p.w-$,p.h-$,yn(A(),$/2));else{const[V,be,ve,L]=[me[te],me[(te+1)%4],Y[(te+1)%4],Y[te]];fo(A())&&(t.roundRect(p.x,p.y,p.w,p.h,A()),t.clip(),t.beginPath());for(const[Te,H]of[qt(V,L),qt(be,ve),qt(ve,be),qt(L,V)])t.lineTo(Te,H);t.clip(),t.beginPath();const ye=[(V[0]+L[0])/2,(V[1]+L[1])/2],Ae=[(be[0]+ve[0])/2,(be[1]+ve[1])/2];t.moveTo(...qt(ye,Ae)),t.lineTo(...qt(Ae,ye))}t.lineWidth=$,t.strokeStyle=ee,t.setLineDash(K==="dashed"?[4,3]:[]),t.stroke(),t.restore()}})}},N=(w,p,A,k,G,U,q)=>{let Z;const ue=()=>Z??=ho(p,A.width,A.height),Q=/blur\(([\d.]+)px\)/.exec(p.backdropFilter);Q&&kn(t,k,ue(),Number(Q[1])),t.globalAlpha=G;const ce=q?w.getClientRects():void 0;if(ce&&ce.length>1){const Y=(p.boxDecorationBreak||p.getPropertyValue("-webkit-box-decoration-break"))==="clone",$=p.direction==="rtl";let K=0;for(const te of ce)K+=te.width;let ee=0;for(const te of ce){const V={x:te.left-x,y:te.top-m,w:te.width,h:te.height};t.save(),t.beginPath(),t.rect(V.x,V.y,V.w,V.h),t.clip(),Y||(V.x-=$?K-ee-te.width:ee,V.w=K),ee+=te.width;let be;P(p,V,()=>be??=ho(p,V.w,V.h)),t.restore()}}else P(p,k,ue);if(w instanceof SVGSVGElement){Sn(t,w,p.color,k,l,c);return}if(w instanceof HTMLCanvasElement){w.width&&w.height&&$t(w)&&t.drawImage(w,k.x,k.y,k.w,k.h);return}if(w instanceof HTMLImageElement){const Y=w.currentSrc||w.src;if(!Y)return;const $=w.complete&&w.naturalWidth&&$t(w,Y)?w:po(Y);Oa($,l)&&$t($,Y)&&go(t,$,$.naturalWidth,$.naturalHeight,k,ue(),p);return}if(w instanceof HTMLVideoElement){w.readyState>=2&&w.videoWidth&&$t(w,w.currentSrc)&&go(t,w,w.videoWidth,w.videoHeight,k,ue(),p);return}const me=w!==e&&p.overflow!=="visible"&&w!==document.body&&w!==document.documentElement;me&&(t.save(),t.beginPath(),t.roundRect(k.x,k.y,k.w,k.h,ue()),t.clip()),U(),me&&t.restore()};O(e,1);for(let w=0;w<b.length;w++){if(s){const p=b[w].element.getBoundingClientRect();if(!(p.right>s.left&&p.left<s.right&&p.bottom>s.top&&p.top<s.bottom))continue}O(b[w].element,b[w].opacity,!0)}t.globalAlpha=1}function ia(t,e,{omega:o,zeta:i},n){const s=t.x-e;if(i>.9995){const c=t.v+o*s,h=Math.exp(-o*n);t.x=e+(s+c*n)*h,t.v=(t.v-o*c*n)*h}else{const c=o*Math.sqrt(1-i*i),h=(t.v+i*o*s)/c,x=Math.exp(-i*o*n),m=Math.cos(c*n),b=Math.sin(c*n),M=(s*m+h*b)*x;t.x=e+M,t.v=x*c*(h*m-s*b)-i*o*M}const f=Math.max(1,Math.abs(e)),l=Math.abs(t.x-e)<5e-4*f&&Math.abs(t.v)<.005*f;return l&&(t.x=e,t.v=0),!l}const sa={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},de={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},Ga={...sa,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},_n={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10};({...sa},{...Ga});const wt={strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},Le={smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},Rt={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function Nn(t){return Math.min(Math.max(Rt.reach*t,Rt.reachMin),Math.max(Rt.reachMin,Rt.reachMax))}const Ha=new WeakSet;function Ro(t,e,o=.55){return e>0?Math.sign(t)*e*(1-1/(Math.abs(t)*o/e+1)):0}const ko=(t,e,o)=>t+(e-t)*o,_=(t,e=0,o=1)=>Math.max(e,Math.min(o,t)),ba=(t,e,o)=>{const i=_((o-t)/(e-t));return i*i*(3-2*i)},Un=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function $a(t){for(let e=t;e;e=e.parentElement){const o=getComputedStyle(e).backgroundColor;if(Un(o))return o}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}const zn=120,Ao=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],In=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,On=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,Wn=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir, uRoom;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom
// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each
// (as uRadius and uFieldRadius, which all four equal on every other glass).
uniform vec4 uCorners, uFieldCorners;
uniform vec3 uDrop;
// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.
uniform vec4 uDrops[4];
uniform float uDropCount;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
// An outline (GlassLens.outline): its colour and opacity, and its width.
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
uniform vec2 uRadial;
uniform vec4 uBezel;
uniform float uBezelShine;
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLine;
uniform vec4 uBlobLook;
// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the
// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw
// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each
// way, and 1 / (that x the picture's size), to find a pixel in it.
uniform sampler2D uFrostPic;
uniform vec4 uFrostPass;
// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its
// mip levels are read that many lower.
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre
// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as
// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint
// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine
// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),
// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as
// uMirror.z, uReach and uSoft, and how much it mirrors, × this glass's) and the light of a press,
// uNearGlow and uNearLight (as uGlow and uLight).
// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =
// the bridge between them has some body: the light of a press on either fills both).
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
// How far the light of a press runs into the glass it reaches before it has faded (× its half height).
uniform float uNearFade;
out vec4 outColor;

// design units -> texture uv (textures are uploaded flipped: top row at v = 1)
vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and
// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),
// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a
// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
// The body: a rounded box with a radius of its own in each corner. (The four distances agree
// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)
float bodyRect(vec2 p, vec4 r) {
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
// The glass shape: a pill body, smoothly unioned with a separating droplet.
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
  return body;
}
// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  // On a small body the bridge belongs to the side that faces the second box: towards the far
  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
// The glass's own shape: the body, its droplet and its blob.
float selfShape(vec2 p) {
  float s = bodyShape(p);
  if (uBlobShape.y <= 0.0) return s;
  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));
}
// A glass this one melts into (COHESION): a rounded box.
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
// The shape: its own, melted into every glass within reach.
float shape(vec2 p) {
  float s = selfShape(p);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
  return s;
}
// What casts the drop shadow: the body alone once a blob has a glass of its own.
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
// The body with corners at least as round as the bend is deep (see uBand in main).
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
  return f;
}
// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the
// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
// d = shape(q): the caller has it already.
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
// Frost after the bend: every tap is bent on its own, and taps outside the glass are left
// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    // One shape per tap: it masks the tap and bends it.
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
// How much of the frost this deep in the glass is read from the picture (0 = worked out here).
// Within four of the picture's texels of the rim it is worked out in full: it changes too fast
// there for a smaller picture. The picture fades in over the inner half of that band.
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;
}

void main() {
  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little
  // past the rim, so that a pixel on the rim finds its neighbours in the picture.
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);

  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line
  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What
  // the look depends on is shared across the bridge: a neighbour takes r / (1 + Σ r) of it, none
  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out
  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.
  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      // The light of a press on either glass: shared like the rest while they are apart, and all of
      // it everywhere once they are joined, so it runs on through the whole body.
      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    // Lengths built into the look (in design units) follow the shared design unit.
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.
  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)
  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
  // (uRoom: what the canvas keeps at its sides and top for the glass alone. The shadow ends before it.)
  float border = min(min(px.x - uRoom.x, px.y - uRoom.y), min(uSize.x - px.x - uRoom.x, uSize.y - px.y));
  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
  // One glass over the other, the upper one's shadow falls across the line between the two, onto
  // the lower one's side, and the shared place (ny) there says "above my middle: no shadow": the
  // shadow would stop at the line. So stacked glasses each cast their own shadow whole, on both
  // sides of the line, as two that have not melted do (see share below). stacked: 0 for glasses
  // side by side, where nothing of this is done, to 1 for one right over the other.
  float stacked = 0.0;
  if (uNearCount > 0.0) {
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      vec4 n = uNear[i];
      float gapX = abs(n.x - uBodyX) - uHalf.x - n.z;
      float gapY = abs(n.y) - uHalf.y - n.w;
      stacked = max(stacked, smoothstep(0.0, 1.0, (gapY - gapX) / max(min(uHalf.y, n.w), 1e-3)));
    }
    if (stacked > 0.0) {
      bool alone = uBlobShape.y > 0.0 && uBlobLine.z > 0.5;
      vec2 nearAt = local - vec2(0.0, uShadowOffset);
      vec2 farAt = local - vec2(0.0, uShadowOffset * 1.6);
      float ownNear = 1.0 - smoothstep(-6.0, uShadowSoft, alone ? bodyShape(nearAt) : selfShape(nearAt));
      float ownFar = 1.0 - smoothstep(-10.0, uShadowSoft * 1.5, alone ? bodyShape(farAt) : selfShape(farAt));
      float ownFade = smoothstep(-0.1, 0.9, local.y / uHalf.y) * 0.92 + 0.08;
      float ownOutside = mix(smoothstep(-4.0, 14.0, mine), 1.0, uShadowFlush);
      float own = clamp((ownNear + ownFar) * uShadow * ownFade * ownOutside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
      sh = mix(sh, own, stacked);
    }
  }
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));

  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for
  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).
  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      // Past that edge it brightens the page the same way: the page's own colour at its
      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas
  // stops here, before the bevel, the bend and the light are worked out.
  float aa = max(fwidth(dist), 1e-4);
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the
  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the
  // one beneath draws its glass a little past the line, and the one above fades in over it, so
  // what little the two pictures differ by (each blurs its own picture of the page) does not show
  // as a line. cover: how much of the glass this canvas draws here.
  float cover = 1.0;
  if (uNearCount > 0.0) {
    // (Stacked, each casts its own shadow on both sides: see stacked above.)
    outsideCol *= stacked > 0.0 ? mix(share, 1.0, stacked) : share;
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner
  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  // Surface normal from the bevel height field.
  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge
    // (design units), the zoom, and how far apart the colours are read along the pull.
    // The way in from the rim turns smoothly round each corner: that of a shape whose corners
    // are at least as round as the bevel is wide (the field; see uFieldRadius).
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    // (Read apart by under a fifth of a device px, the colours are one reading.)
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted: each colour gathers its own patch, where the weight of its readings lies.
      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      // Seven readings along the bend: red weighted to the far end, blue to the near, green
      // between, each as soft as the readings are apart, so the colours run into each other.
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    // Radial bend, then frost: the old SVG card's rim.
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.
    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The
    // bend then follows a shape whose corners are at least that round: on the real
    // shape its direction would break along the diagonals. Mask and light keep the real shape.
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the
      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    // Tinted glass: its own colour in the middle, thinning towards the rim.
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  // (The frost's own pass ends here: where there is no frost, its picture is empty.)
  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  // Top reflection.
  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  // Frosted resting state: a still lens is the flat highlight colour.
  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the
  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot
  // draw what lies behind: that one keeps its own look, and the clear side meets it there.
  float mirrorShare = 1.0;
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades
    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across
    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }

  // Inner shading: just inside the rim, a wide band on the left, a deep ring.
  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  // Rim light + fresnel; leans a little towards the cursor when there is one.
  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far
  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the
  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest
  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,
  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the
  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.
  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the
  // look goes out (no further than the glass's shorter half): the mirror shows what differs from
  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs
  // from the page's surface by more than a neighbour's colour can reach in through those soft
  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  // The light is white where it lands; the far side and the bottom are lit by what bounces back
  // from the surroundings, and take their colour (white from anything dark or grey).
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or
  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker
  // one dims it a little. What lies under the glass itself shows through it and is mirrored
  // nowhere: the tint covers the glass to its edge.
  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)
  // much: how far what is seen differs from what is under; hue: that difference at full strength.
  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  // What it lacks of the colour under the glass is taken out of the glass; then the glass is
  // lifted towards the neighbour's colour: dark glass mirrors it on any page.
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass
  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),
  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).
  // Melted, the light of a press on a neighbour runs on into this side of the bridge.
  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling
  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  // Caustic: warm light gathering inside the bottom edge.
  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  // Bordered body (outline buttons): a flat line just inside the edge.
  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  // An outline on the very edge, over that line: what is left of the line shows just inside it.
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge
  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the
  // top, its echo the right side and the bottom; it fades out over the corners between and is a
  // little wider on the two it faces.
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  // ...and the line of a blob with its own glass, in its own shade.
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.
  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
}
`;function Xn(){const t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e)return null;const o=(a,r)=>{const d=e.createShader(a);return d?(e.shaderSource(d,r),e.compileShader(d),d):null},i=o(e.VERTEX_SHADER,In),n=o(e.FRAGMENT_SHADER,Wn),s=e.createProgram();if(!i||!n||!s)return null;if(e.attachShader(s,i),e.attachShader(s,n),e.linkProgram(s),!e.getProgramParameter(s,e.LINK_STATUS)){for(const a of[i,n])e.getShaderParameter(a,e.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",e.getShaderInfoLog(a));return null}e.useProgram(s),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const f=e.getAttribLocation(s,"a");e.enableVertexAttribArray(f),e.vertexAttribPointer(f,2,e.FLOAT,!1,0,0);const l=()=>{const a=document.createElement("canvas");return{canvas:a,ctx:a.getContext("2d")}},c=a=>{e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,a?e.LINEAR_MIPMAP_LINEAR:e.LINEAR)},h=a=>{const r=e.createTexture();return e.bindTexture(e.TEXTURE_2D,r),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),c(a),a&&e.generateMipmap(e.TEXTURE_2D),r},x=l(),m=(a,r,d,g)=>a.tex&&a.w===r&&a.h===d?(e.bindTexture(e.TEXTURE_2D,a.tex),!1):(a.tex&&e.deleteTexture(a.tex),a.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,a.tex),c(g),e.texStorage2D(e.TEXTURE_2D,g?Math.floor(Math.log2(Math.max(r,d)))+1:1,e.RGBA8,r,d),a.w=r,a.h=d,!0),b=(a,r,d,g)=>{const y=r.width,v=r.height;if(m(a,y,v,d)&&(g=null),g&&x.ctx){const u=Math.min(y,Math.max(x.canvas.width,g.w)),R=Math.min(v,Math.max(x.canvas.height,g.h));(x.canvas.width!==u||x.canvas.height!==R)&&(x.canvas.width=u,x.canvas.height=R),g={x:Math.min(g.x,y-u),y:Math.min(g.y,v-R),w:u,h:R};const F=x.ctx;F.globalCompositeOperation="copy",F.imageSmoothingEnabled=!1,F.drawImage(r,g.x,g.y,g.w,g.h,0,0,g.w,g.h),e.texSubImage2D(e.TEXTURE_2D,0,g.x,v-g.y-g.h,e.RGBA,e.UNSIGNED_BYTE,x.canvas)}else g=null,e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,r);return d&&e.generateMipmap(e.TEXTURE_2D),g??null},M=l(),C=l();if(!M.ctx||!C.ctx)return null;const z=12,O=new Map;let P=0;const N=(a,r)=>{const d=l();return d.canvas.width=a,d.canvas.height=r,d},w=(a,r,d,g)=>{const y=`${a}x${r}|${d}x${g}`;let v=O.get(y);if(!v){if(O.size>=z){let u="",R=1/0;for(const[I,J]of O)J.used<R&&([u,R]=[I,J.used]);const F=O.get(u);for(const I of F?[F.back,F.front]:[])I&&(I.canvas.width=I.canvas.height=0);O.delete(u)}O.set(y,v={back:N(a,r),front:null,used:0})}return d&&!v.front&&(v.front=N(d,g)),v.used=++P,v},p={most:2},A=(a,r)=>{const d=a.refraction;if(!d||a.blob?.material||_(d.blurMix??1)<1)return 0;const g=Math.max(0,d.blur??0)*Math.min(1,Math.max(.05,a.tune?.frostEdge??1))*r;return g>0?_(Math.floor(Math.log2(g*.8)-.5),0,p.most):0},k=new Map,G=l();if(!G.ctx)return null;const U=[],q=new Map,Z=.5,ue=new Set,Q=.25,ce=2,me=document.createElement("canvas"),Y=me.getContext("2d",{willReadFrequently:!0}),$=a=>{if(!Y)return null;const r=Math.max(1,Math.round(a.width*Q)),d=Math.max(1,Math.round(a.height*Q));return(me.width<r||me.height<d)&&(me.width=Math.max(me.width,r),me.height=Math.max(me.height,d)),Y.globalCompositeOperation="copy",Y.imageSmoothingQuality="high",Y.drawImage(a,0,0,a.width,a.height,0,0,r,d),Y.getImageData(0,0,r,d).data},K=(a,r)=>{if(a.length!==r.length)return!0;for(let d=0;d<a.length;d++)if(Math.abs(a[d]-r[d])>ce)return!0;return!1};let ee;const te=()=>{if(ee!==void 0)return ee;ee=null;const a=o(e.FRAGMENT_SHADER,On),r=e.createProgram(),d=e.createFramebuffer();return!a||!r||!d||(e.attachShader(r,i),e.attachShader(r,a),e.bindAttribLocation(r,f,"a"),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))?null:(e.useProgram(r),e.uniform1i(e.getUniformLocation(r,"uWas"),4),e.uniform1i(e.getUniformLocation(r,"uNext"),5),e.useProgram(s),ee={program:r,at:e.getUniformLocation(r,"uMix"),fbo:d,sure:!1})},V=a=>{[a.pic,a.next]=[a.next,a.pic],a.since=0},be=(a,r,d,g)=>{const y=te();if(!y)return V(a);if(e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,a.was.tex),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,a.next.tex),e.activeTexture(e.TEXTURE2),m(a.pic,a.w,a.h,!0),e.bindFramebuffer(e.FRAMEBUFFER,y.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,a.pic.tex,0),!y.sure&&(y.sure=!0,e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE))return e.bindFramebuffer(e.FRAMEBUFFER,null),ee=null,V(a);e.viewport(0,0,a.w,a.h),e.useProgram(y.program),e.uniform4f(y.at,a.dx,a.dy,r,0),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.useProgram(s),e.viewport(0,0,d,g),e.generateMipmap(e.TEXTURE_2D)},ve=400,L=2e3;let ye=!1,Ae=!1;const Te={back:h(!0),front:h(!1)};e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,Te.front),e.activeTexture(e.TEXTURE0);const H=120,we={reach:48,after:600};e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.uniform1i(e.getUniformLocation(s,"uBack"),0),e.uniform1i(e.getUniformLocation(s,"uFront"),1),e.uniform1i(e.getUniformLocation(s,"uAround"),2);const oe={area:15e4,sigma:5,texel:2.5,most:3};e.uniform1i(e.getUniformLocation(s,"uFrostPic"),3);const je=e.getUniformLocation(s,"uFrostPass");let Ce=0;const fe={tex:null,fbo:null,w:0,h:0,broken:!1},dt=(a,r)=>{if(fe.broken)return!1;if(fe.tex&&fe.w>=a&&fe.h>=r)return!0;const d=Math.max(fe.w,a),g=Math.max(fe.h,r);return fe.tex&&e.deleteTexture(fe.tex),fe.tex=e.createTexture(),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,fe.tex),c(!1),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,d,g),fe.fbo??=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,fe.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,fe.tex,0),fe.broken=e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE,e.bindFramebuffer(e.FRAMEBUFFER,null),fe.w=d,fe.h=g,!fe.broken},ze=new Map,kt=a=>(ze.has(a)||ze.set(a,e.getUniformLocation(s,a)),ze.get(a)??null),Ge=[],ht=[],nt=[],E=(a,r,d,g,y)=>{ht.push(a),nt.push(d===void 0?1:g===void 0?2:y===void 0?3:4),Ge.push(r,d??0,g??0,y??0)},zt=new Map,Fe=()=>{for(let a=0;a<ht.length;a++){const r=a*4,d=Ge[r],g=Ge[r+1],y=Ge[r+2],v=Ge[r+3];let u=zt.get(ht[a]);if(u&&u[0]===d&&u[1]===g&&u[2]===y&&u[3]===v)continue;u?[u[0],u[1],u[2],u[3]]=[d,g,y,v]:zt.set(ht[a],u=[d,g,y,v]);const R=kt(ht[a]);nt[a]===1?e.uniform1f(R,d):nt[a]===2?e.uniform2f(R,d,g):nt[a]===3?e.uniform3f(R,d,g,y):e.uniform4f(R,d,g,y,v)}},ea=new WeakMap,Ze=new Set,rt=window.matchMedia("(prefers-reduced-motion: reduce)");let xt=!1;const mt=document.createElement("canvas");mt.width=mt.height=1;const Qe=mt.getContext("2d",{willReadFrequently:!0}),it=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,qe=new Map,et=a=>{if(!Qe)return[1,1,1,1];const r=it.test(a)&&!/currentcolor/i.test(a),d=r?qe.get(a):void 0;if(d)return[d[0],d[1],d[2],d[3]];const g=document.createElement("span");g.style.color=a,document.body.appendChild(g);const y=getComputedStyle(g).color;g.remove(),Qe.clearRect(0,0,1,1),Qe.fillStyle=y,Qe.fillRect(0,0,1,1);const[v,u,R,F]=Qe.getImageData(0,0,1,1).data;return r&&(qe.size>400&&qe.clear(),qe.set(a,[v/255,u/255,R/255,F/255])),[v/255,u/255,R/255,F/255]},ge={x:0,y:0,active:!1,moved:!1,mix:0},xe={x:0,y:0,over:null,id:-1},Ie=new Map;let At=!1;const Oe=a=>a.canvas.parentElement,It=a=>!!a.blob&&Math.abs(xe.x-(a.sx-a.bodyX+a.blob.x))<=a.blob.hx&&Math.abs(xe.y-(a.sy+a.blob.y))<=a.blob.hy,Ct=(a,r)=>{if((Math.abs(xe.x-r.sx)>r.hx||Math.abs(xe.y-r.sy)>r.hy)&&!It(r))return!1;if(r.free)return!0;const d=Oe(a);return!!d&&xe.over instanceof Node&&d.contains(xe.over)&&!d.matches(':disabled, [data-disabled], [aria-disabled="true"]')},j=a=>{const r=Oe(a);for(const[d,g]of Ie){const y=Oe(d);if(d!==a&&!g.free&&d.visible&&r&&y&&y!==r&&r.contains(y)&&Ct(d,g))return!1}return!0},Me=(a,r,d)=>{const g=Ie.get(a);if(!g)return!1;const y=g.press||g.key,v=y?wt.press:0;if(d){const u=g.glow.x!==v;return g.glow.x=v,g.glow.v=0,u}return ia(g.glow,v,y?{omega:2*Math.PI/Math.max(wt.rise,.01),zeta:_(1-wt.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(wt.fade,.01),zeta:1},r)},Ue=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",D=new Map,le=(a,r=!1)=>{if(r)return{...le(a),..._n};if(a<=0)return sa;if(a>=1)return Ga;const d={...sa};for(const g of Object.keys(d))d[g]=ko(sa[g],Ga[g],a);return d},ne=(a,r,d,g,y,v=!1,u=!1)=>{const R=Oe(a);if(!R)return null;let F=D.get(a);F||D.set(a,F={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});const I=R.getBoundingClientRect();F.glow.x<.08&&(F.spread.x=F.spread.v=0),F.x=r===void 0?0:_(r-(I.left+I.width/2),-I.width/2,I.width/2),F.y=d===void 0?0:_(d-(I.top+I.height/2),-I.height/2,I.height/2),F.choice=!!g,F.halo=v,F.brief=u,F.height=(g??y??R).offsetHeight,F.small=g?0:1-ba(2,2.4,(y??R).offsetWidth/Math.max(F.height,1));const J=le(F.small,F.brief);return F.level=Math.min(Math.max(F.glow.x,0)+(g?J.select:1),J.stack),F.hold=J.hold,ke(),F},re=(a,r,d)=>{const g=D.get(a);if(!g)return!1;if(d){const I=g.glow.x!==0;return g.glow.x=g.glow.v=g.spread.x=g.spread.v=g.hold=0,I}const y=g.by!==-1||g.key||g.hold>0,v=g.hold>0;g.hold=Math.max(0,g.hold-r);const u=le(g.small,g.brief),R=ia(g.glow,y?g.level:0,{omega:y?u.riseSpeed:u.fadeSpeed,zeta:1},r),F=ia(g.spread,y||g.glow.x>.004?1:0,{omega:u.spreadSpeed,zeta:1},r);return v||R||F&&g.glow.x>.004},ae=a=>{const r=D.get(a);if(!r||r.glow.x<=.004)return;const d=le(r.small,r.brief),g=Math.max(.5,a.grow??1),y=_(r.spread.x),v=r.choice?d.selectReach+d.selectSpread*y:d.reach+d.spread*y;return{x:r.x/g,y:r.y/g,r:r.height*v,amount:Math.max(0,r.glow.x)*d.amount,blob:1,halo:r.halo?{around:"body",amount:d.halo}:void 0}},ie=new Map,pe=a=>{let r=ie.get(a);return r||ie.set(a,r={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),r},Se=(a,r)=>{const d=a.getBoundingClientRect();return{x:d.left+d.width/2-r.x.x,y:d.top+d.height/2-r.y.x}},lt=(a,r)=>{r.by=null,a.held=!1},Ot=(a,r,d)=>{const g=ie.get(a);if(!g&&a.grow===void 0)return!1;const y=Oe(a);if(!y)return!1;const v=g??pe(a);v.by&&a.pull!==!0&&lt(a,v);let u=1,R=1,F=!1;if(d)v.x.x=v.x.v=v.y.x=v.y.v=v.driftX=v.driftY=0;else if(v.by||v.x.x!==0||v.y.x!==0||v.x.v!==0||v.y.v!==0||v.driftX!==0||v.driftY!==0){const Be=Math.max(y.offsetWidth,1),Ee=Math.max(y.offsetHeight,1),He=Math.max(Be,Ee),De=He<=Le.smallUntil;let We=0,_e=0;const he=v.by;if(he){const Xe=Se(y,v),aa=De?he.nowX-he.x-(Xe.x-he.cx):he.nowX-_(he.nowX,Xe.x-Be/2,Xe.x+Be/2),oa=De?he.nowY-he.y-(Xe.y-he.cy):he.nowY-_(he.nowY,Xe.y-Ee/2,Xe.y+Ee/2),ga=De?Le.smallReach+Le.smallReachPerPx*He:Math.min(Le.reachMax,Le.reach+Le.reachPerPx*He);We=Ro(aa,ga,Le.resistance),_e=Ro(oa,ga,Le.resistance),r>0&&(v.driftX+=((Xe.x-he.lastX)/r-v.driftX)*Math.min(1,r*Le.driftIn),v.driftY+=((Xe.y-he.lastY)/r-v.driftY)*Math.min(1,r*Le.driftIn)),he.lastX=Xe.x,he.lastY=Xe.y}else v.driftX=Math.abs(v.driftX)<1?0:v.driftX*Math.exp(-r*Le.driftOut),v.driftY=Math.abs(v.driftY)<1?0:v.driftY*Math.exp(-r*Le.driftOut);const Bt=he?{omega:2*Math.PI/(Le.follow+Le.followPerPx*he.size),zeta:1}:{omega:2*Math.PI/Le.release,zeta:1-Le.releaseBounce},Xt=ia(v.x,We,Bt,r),ma=ia(v.y,_e,Bt,r),Na=De?Le.smallStretchMax:Le.stretchMax,tt=(Xe,aa,oa)=>Math.min(Na,Le.stretch*Math.abs(Xe.x)/aa+Le.stretchPerSpeed*Math.abs(Xe.v)+Le.stretchPerDrift*Math.abs(oa)),St=tt(v.x,Be,v.driftX),pa=tt(v.y,Ee,v.driftY);u=(1+St)/Math.sqrt(1+pa),R=(1+pa)/Math.sqrt(1+St),F=!!he||Xt||ma||v.driftX!==0||v.driftY!==0}const I=Math.abs(v.x.x)>.01||Math.abs(v.y.x)>.01,J=`${v.x.x.toFixed(3)}px`,B=`${v.y.x.toFixed(3)}px`,T=I?v.own?`calc(${v.own[0]} + ${J}) calc(${v.own[1]??"0px"} + ${B})`:`${J} ${B}`:"",W=a.grow??1,X=Math.abs(u-1)<1e-4&&Math.abs(R-1)<1e-4,se=X?W===1?"":W.toFixed(4):`${(W*u).toFixed(5)} ${(W*R).toFixed(5)}`;(T!==v.moved||se!==v.scaled)&&(F=!0),T!==v.moved&&(y.style.translate=v.moved=T),se!==v.scaled&&(y.style.scale=v.scaled=se);const Pe=a.pulled??(a.pulled={x:0,y:0,sx:1,sy:1});return Pe.x=I?v.x.x:0,Pe.y=I?v.y.x:0,Pe.sx=X?1:u,Pe.sy=X?1:R,F},Ft=a=>{const r=ge.x-a.screenX,d=ge.y-a.screenY,g=Math.hypot(r,d),y=a.cursorLight?ge.mix:0;return{aim:y>0&&g>.5?Math.round(Math.atan2(d,r)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:y}},Wt=(a,r)=>{const d=r.pointerLight!==!1?_(a.glow.x):0;if(d<=0)return null;const g=.2126*r.surface[0]+.7152*r.surface[1]+.0722*r.surface[2],y=a.onBlob&&a.blob?Math.max(a.blob.hx,a.blob.hy):Math.max(r.hx,r.hy),v=_(wt.size*2*y,wt.sizeMin,Math.max(wt.sizeMin,wt.sizeMax));return[a.x,a.y,v,d*_(ko(wt.strengthDark,wt.strength,ba(.25,.6,g)))]},vt=4,ha=Array.from({length:vt},(a,r)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(d=>`${d}[${r}]`)),Or=Array.from({length:vt},(a,r)=>`uNearPair[${r}]`),ta=ha[0].length*4+2,ao=a=>a.refraction?a.strength*Math.max(0,a.tune?.mirror??1)*_((1-a.refraction.frost)/.4):0,Wr=a=>{const r=a.reflection?_(a.reflection.height*de.reach,de.reachMin,Math.max(de.reachMin,de.reachMax)):0;return{deep:Math.max(.01,de.depth)*Math.max(1,Math.min(a.hx,a.hy,r||1/0)),reach:ao(a)>0&&a.reflection?r:0,soft:Math.max(0,de.soft)*r}},Pt=new Map;let oo=new Set,Fa=!1;const Xr=(a,r)=>{const d=Oe(a);if(!d||!r||r.width<2||r.height<2)return null;const g=r.scale&&r.scale>0?r.scale:1,y=Math.max(0,Math.min(r.radius,r.hx-.5,r.hy-.5)),v=r.refraction?(r.band??0)*r.unit:0;return{v:a,m:r,host:d,g,sx:r.screenX,sy:r.screenY,x:r.screenX+r.bodyX*g,y:r.screenY,hx:Math.max(r.hx,.5*r.unit)*g,hy:Math.max(r.hy,.5*r.unit)*g,r:y*g,fr:Math.min(Math.max(y,v),Math.max(0,Math.min(r.hx,r.hy)-.5))*g,rest:zn*r.unit*g,du:r.unit*g}},Qo=a=>Number.parseInt(getComputedStyle(a).zIndex)||0,Gr=(a,r,d,g,y)=>{const v=1/a.du,u=r.m,R=u.refraction,F=u.border?Math.max(0,u.borderWidth??1):0,I=u.border??u.color;y.push((r.x-a.sx)*v,(r.y-a.sy)*v,r.hx*v,r.hy*v),y.push(r.r*v,r.fr*v,Math.max(d*v,.001),Math.max(u.bevel,2)*r.du*v),y.push(u.color[0],u.color[1],u.color[2],R?_(R.frost):0),y.push(I[0],I[1],I[2],F>0?_(u.borderAlpha??1):0),y.push((R?.refract??0)*r.du*v,R?1:0,F*r.g*v,Ft(u).aim),y.push(u.shadow*u.strength,u.shadowSoftness*r.du*v,u.shadowOffset*r.du*v,r.du*v);const J=Wr(u),B=ao(a.m);y.push(J.deep*r.g*v,J.reach*r.g*v,J.soft*r.g*v,B>0?ao(u)/B:0);const T=u.glow??ae(r.v);T?y.push((r.sx+T.x*r.g-a.sx)*v,(r.sy+T.y*r.g-a.sy)*v,T.r*r.g*v,Math.max(0,T.amount)):y.push(0,0,1,0);const W=Ie.get(r.v),X=W?Wt(W,u):null;X?y.push((r.sx+X[0]*r.g-a.sx)*v,(r.sy+X[1]*r.g-a.sy)*v,X[2]*r.g*v,X[3]):y.push(0,0,1,0);const[se,Pe]=[Qo(a.host),Qo(r.host)];y.push((se!==Pe?Pe>se:a.host.compareDocumentPosition(r.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,g)},Hr=a=>{const r=[],d=new Set;for(const u of Ze){if(u.button!==!0||!u.visible)continue;d.add(u);let R=a.get(u);R===void 0&&a.set(u,R=u.lens(!1));const F=Xr(u,R);F&&r.push(F)}oo=d;const g=new Set,y=new Set,v=new Set;for(const u of r){const R=[];for(const T of r){if(T===u||u.host.contains(T.host)||T.host.contains(u.host))continue;const W=Nn(Math.min(u.rest,T.rest));if(W<=0)continue;const X=Math.max(Math.abs(T.x-u.x)-u.hx-T.hx,Math.abs(T.y-u.y)-u.hy-T.hy),se=W*(1-ba(.5,1,X/W));se>.05&&R.push({b:T,gap:X,k:se,join:(1-ba(W/4,W/2,X))*_(Rt.light)})}R.sort((T,W)=>T.gap-W.gap);const F=[],I=[];for(const{b:T,k:W,join:X}of R.slice(0,vt))Gr(u,T,W,X,F),I.push(T.host);const J=Pt.get(u.v);((J?.length??0)!==F.length||F.some((T,W)=>T!==J[W]))&&g.add(u.v),F.length?(Pt.set(u.v,F),v.add(u.v)):Pt.delete(u.v);const B=u.v.near??[];(B.length!==I.length||I.some(T=>!B.includes(T)))&&(u.v.near=I.length?I:void 0,y.add(u.v))}for(const u of[...Pt.keys()])v.has(u)||(Pt.delete(u),g.add(u));return{changed:g,regrouped:y}},no={grain:32,most:.85},$r=(a,r,d,g,y,v)=>{const u=r.refraction;if(!u?.part||v||(u.blur??0)>0||(u.radial??0)>0||u.bezel&&u.bezel.depth>0||u.magnify<=-1||r.blob||r.droplet&&r.droplet.r>0||r.droplets?.length||a.button===!0&&Rt.on&&Pt.get(a)?.length)return null;const R=r.unit,F=u.magnify>=0?1:1/(1+u.magnify),I=Math.max(r.hx,R/2)+2,J=Math.max(r.hy,R/2)+2,B=Math.abs(u.refract)*(1+.35*Math.abs(u.dispersion))*R,T=Math.max(u.blurCenter,u.blurEdge)+Math.log2(Math.max(R*d/2.27,.001)),W=2**(Math.ceil(Math.max(T,0))+2)+4,X=(He,De,We)=>{const _e=Math.max(0,Math.floor(_(He*d,0,We)-W)),he=Math.min(We,Math.ceil(_(De*d,0,We)+W)),Bt=Math.min(We,Math.ceil((he-_e)/no.grain)*no.grain);return[Math.max(0,Math.min(_e,We-Bt)),Bt]},[se,Pe]=X(r.cx+Math.min(0,F*(r.bodyX-I))-B,r.cx+Math.max(0,F*(r.bodyX+I))+B,g),[Be,Ee]=X(r.cy-F*J-B,r.cy+F*J+B,y);return Pe*Ee<no.most*g*y?{x:se,y:Be,w:Pe,h:Ee}:null},qr=(a,r)=>!a||!!r&&a.x<=r.x&&a.y<=r.y&&a.x+a.w>=r.x+r.w&&a.y+a.h>=r.y+r.h,fa={pad:3,most:.85},Yr=(a,r,d,g,y,v)=>{if(y||v||a.blob||a.droplet&&a.droplet.r>0||a.droplets?.length)return null;const u=a.unit,R=Math.max(a.hx/u,.5),F=Math.max(a.hy/u,.5);let I=R,J=F,B=F;if(a.shadow*a.strength>0){const He=a.shadowSoftness,De=a.shadowOffset;if(!(He>0)||!Number.isFinite(De))return null;I=R+1.5*He,J=F+Math.max(0,He-De,1.5*He-1.6*De),B=F+Math.max(0,He+De,1.5*He+1.6*De)}const T=u*r,W=(a.cx+a.bodyX)/u,X=a.cy/u,se=Math.max(0,Math.floor((W-I)*T)-fa.pad),Pe=Math.min(d,Math.ceil((W+I)*T)+fa.pad),Be=Math.max(0,Math.floor((X-J)*T)-fa.pad),Ee=Math.min(g,Math.ceil((X+B)*T)+fa.pad);return Pe>se&&Ee>Be&&(Pe-se)*(Ee-Be)<fa.most*d*g?{x:se,y:Be,w:Pe-se,h:Ee-Be}:null},ro=(a,r,d,g,y=!1,v=!1)=>{const u=g!==void 0?g:a.lens(r);let R=ea.get(a);if(R||ea.set(a,R={sent:[],box:""}),!u||u.width<2||u.height<2){a.ctx.clearRect(0,0,a.canvas.width,a.canvas.height),R.sent.length=0;return}const F=`${u.left}|${u.top}|${u.width}|${u.height}`;if(F!==R.box){R.box=F;const S=a.canvas.style;S.left=`${u.left}px`,S.top=`${u.top}px`,S.width=`${u.width}px`,S.height=`${u.height}px`}const I=Math.min(window.devicePixelRatio||1,2),J=Math.max(2,Math.round(u.width*I)),B=Math.max(2,Math.round(u.height*I));(a.canvas.width!==J||a.canvas.height!==B)&&(a.canvas.width=J,a.canvas.height=B,R.sent.length=0);const T=u.unit,W=u.refraction;let X=!0,se,Pe;const Be=!!W&&W.paint.length>1,Ee=A(u,I),He=W?.part?$r(a,u,I,J,B,Ee):null;if(W){se=k.get(a),se||k.set(a,se={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});const S=performance.now(),Je=se.w===J&&se.h===B&&se.skip===Ee,Ye=qr(se.held,He);ge.active&&Math.abs(ge.x-u.screenX)<=u.width/2+we.reach&&Math.abs(ge.y-u.screenY)<=u.height/2+we.reach&&(se.near=S);const st=v&&S-se.near>we.after;if(X=!d&&Je&&Ye&&(y||st||S-se.at<H),!X){const pt=Ee?Math.max(2,Math.ceil(J/2**Ee)):J,gt=Ee?Math.max(2,Math.ceil(B/2**Ee)):B,Ne=w(pt,gt,Be?J:0,Be?B:0);Ne.back.ctx.setTransform(1,0,0,1,0,0),Ne.back.ctx.clearRect(0,0,pt,gt),Ee?Ne.back.ctx.setTransform(pt/u.width,0,0,gt/u.height,0,0):Ne.back.ctx.setTransform(I,0,0,I,0,0),Be&&Ne.front&&(Ne.front.ctx.setTransform(1,0,0,1,0,0),Ne.front.ctx.clearRect(0,0,J,B),Ne.front.ctx.setTransform(I,0,0,I,0,0)),X=W.paint(Ne.back.ctx,(Ne.front??C).ctx)===!1&&Je&&Ye,X||(Pe=Ne,se.w=J,se.h=B,se.skip=Ee,se.at=S)}}Ge.length=ht.length=nt.length=0;const De=W?_((1-W.frost)/.4):0,We=u.strength*Math.max(0,u.tune?.mirror??1)*De,_e=We>.001?u.reflection:void 0;if(r&&u.reflection&&!_e){const S=q.get(a);S&&(S.due=!0)}let he,Bt=!1,Xt,ma=-1;if(_e){let S=q.get(a);S||(te(),q.set(a,S={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),Xt=S;const Je=S,Ye=_(_e.height*de.reach,de.reachMin,Math.max(de.reachMin,de.reachMax)),st=Math.max(2,Math.ceil((u.width+2*Ye)*Z)),pt=Math.max(2,Math.ceil((u.height+2*Ye)*Z)),gt=performance.now();if((r||_e.live&&d||S.w!==st||S.h!==pt||S.reach!==Ye)&&(S.due=!0),!(S.due&&S.w&&a.around==="moving"&&!_e.live)){if(S.due&&S.w&&ye&&!_e.live&&gt-S.at<L)S.busy=!0;else if(S.due&&S.w&&gt-S.at<ve)S.timer||(S.timer=window.setTimeout(()=>{Je.timer=0,q.get(a)===Je&&(a.repaint=!0,ke())},ve-(gt-S.at)));else if(S.due){S.due=!1,(G.canvas.width!==st||G.canvas.height!==pt)&&(G.canvas.width=st,G.canvas.height=pt);const Ne=G.ctx;Ne.setTransform(1,0,0,1,0,0),Ne.clearRect(0,0,st,pt),Ne.setTransform(Z,0,0,Z,Ye*Z,Ye*Z),_e.paint(Ne,Ye),he=S,S.since&&gt-S.since>=S.over&&V(S);const xn=Math.max(0,_e.live?Math.min(de.fade,ve):de.fade),vn=S.pic.tex!==null&&S.w===st&&S.h===pt&&S.reach===Ye,uo=xn>0?$(G.canvas):null;vn&&uo&&S.glance&&K(uo,S.glance)&&te()?(Bt=!0,S.since=gt,S.over=xn,S.even=!!_e.live,S.dx=(u.left-S.left)*Z/st,S.dy=-(u.top-S.top)*Z/pt):vn||(S.since=0),S.glance=uo,S.w=st,S.h=pt,S.at=gt,S.left=u.left,S.top=u.top,S.reach=Ye,U.push(S),X=!1}}if(S.since){X=!1;const Ne=(gt-S.since)/S.over;ma=Ne>=1?1:S.even?Ne:.5-.5*Math.cos(Math.PI*Ne),Ne<1&&ue.add(a)}E("uAroundBox",(S.left-u.left-S.reach)/T,(S.top-u.top-S.reach)/T,S.w/Z/T,S.h/Z/T),E("uAroundScale",Z*T),E("uReach",Ye/T)}else E("uAroundBox",0,0,1,1),E("uAroundScale",1),E("uReach",0);E("uTextured",W?1:0),E("uRefract",W?.refract??0),E("uMag",W?.magnify??0),E("uDisp",W?.dispersion??0),E("uBlurCenter",W?.blurCenter??0),E("uBlurEdge",W?.blurEdge??0),E("uBlurShift",Math.log2(Math.max(T*I/2.27,.001))),E("uFrost",W?.frost??0),E("uBackSkip",Ee),E("uFrostBlur",Math.max(0,W?.blur??0)/T),E("uFrostMix",_(W?.blurMix??1));const Na=Math.max(0,W?.radial??0);E("uRadial",Na*window.innerWidth/T,Na*window.innerHeight/T);const tt=W?.bezel&&W.bezel.depth>0?W.bezel:void 0;E("uBezel",tt?tt.depth/T:0,tt?tt.bend/T:0,tt?_(tt.zoom??1,.25,8):1,tt?Math.max(0,tt.split??0):0),E("uBezelShine",tt?_(tt.shine??0):0),E("uCssPx",1/T),E("uSize",J,B),E("uRoom",Math.max(0,u.room?.x??0)*I,Math.max(0,u.room?.top??0)*I),E("uUnit",T*I),E("uDevicePx",1/(T*I)),E("uCenter",u.cx/T,u.cy/T),E("uHalf",Math.max(u.hx/T,.5),Math.max(u.hy/T,.5));const St=Math.max(0,Math.min(u.radius,u.hx-.5,u.hy-.5)/T);E("uRadius",St);const pa=W?tt?tt.depth/T:u.band??0:0;E("uBand",pa);const Xe=S=>Math.min(Math.max(S,pa),Math.max(0,(Math.min(u.hx,u.hy)-.5)/T));E("uFieldRadius",Xe(St));const[aa,oa,ga,hn]=u.corners?u.corners.map(S=>Math.max(0,Math.min(S,u.hx-.5,u.hy-.5)/T)):[St,St,St,St];E("uCorners",aa,oa,ga,hn),E("uFieldCorners",Xe(aa),Xe(oa),Xe(ga),Xe(hn)),E("uBodyX",u.bodyX/T),E("uDrop",(u.droplet?.x??0)/T,(u.droplet?.r??0)/T,(u.droplet?.k??0)/T);const na=u.droplets,fn=na?Math.min(Ao.length,na.length):0;E("uDropCount",fn);for(let S=0;S<fn;S++)E(Ao[S],na[S].x/T,na[S].y/T,na[S].r/T,na[S].k/T);const $e=u.blob;E("uBlob",($e?.x??0)/T,($e?.y??0)/T,($e?.hx??0)/T,($e?.hy??0)/T),E("uBlobShape",($e?.r??0)/T,($e?.k??0)/T),E("uBlobNeck",($e?.neck?.x??0)/T,($e?.neck?.w??0)/T),E("uBlobFade",$e?.fade?.amount??0,$e?.fade?.reach??.5);const bt=$e?.material;E("uBlobMat",_(bt?.frost??0),Math.max(0,bt?.blur??0)/T,Math.max(.05,bt?.bendCurve??1.6),.35*Math.max(.05,bt?.bendDepth??1)),E("uBlobLine",Math.max(0,bt?.borderWidth??0)/T,_(bt?.borderAlpha??0),bt?1:0,_(bt?.borderShade??1));const so=bt?.color??u.color;E("uBlobLook",so[0],so[1],so[2],Math.max(0,bt?.saturation??u.tune?.saturation??1)),E("uBevel",Math.max(u.bevel,2));const ft=u.tune??{};E("uRim",.55*u.strength*(ft.rim??1)),E("uCaustic",.08*u.strength*(ft.caustic??1)),E("uInner",.1*u.strength*(ft.inner??1)),E("uTopRefl",.3*u.strength*(ft.reflection??1)),E("uTopBase",.02*u.strength*(ft.reflection??1)),E("uRimWidth",Math.max(.05,ft.rimWidth??1)),E("uFresnel",.02*(ft.fresnel??1));const dn=u.reflection?_(u.reflection.height*de.reach,de.reachMin,Math.max(de.reachMin,de.reachMax)):0,Vr=Math.max(.01,de.depth)*Math.max(1,Math.min(u.hx,u.hy,dn||1/0))/T;E("uMirror",_(de.line)*We,de.band*We,Vr,_(de.dim)),E("uSoft",Math.max(0,de.soft)*dn/T);const lo=Math.max(de.near+de.mid+de.far,.001);E("uSeen",de.near/lo,de.mid/lo,de.far/lo,Math.max(0,de.gain)),E("uBounce",Math.max(0,de.bounce),_(de.tint)*De),E("uFall",Math.max(.05,de.fall)),E("uUnder",Math.max(0,de.under),Math.max(de.under+.001,de.underFull)),E("uBendCurve",Math.max(.05,ft.bendCurve??1.6)),E("uEdgeBand",.35*Math.max(.05,ft.bendDepth??1)),E("uSaturation",Math.max(0,ft.saturation??1)),E("uFrostEdge",Math.max(.05,ft.frostEdge??1)),E("uShadow",u.shadow*u.strength),E("uShadowSoft",u.shadowSoftness),E("uShadowOffset",u.shadowOffset),E("uShadowFlush",u.shadowFlush?1:0),E("uSurface",...u.surface),E("uColor",...u.color),E("uEdgeClear",u.edgeClear),E("uBorder",...u.border??u.color);const co=u.outline&&u.outline.alpha>0?Math.max(0,u.outline.width):0;E("uBorderWidth",u.border?(Math.max(0,u.borderWidth??1)+co)/T:0),E("uOutline",...u.outline?.color??u.color,co?_(u.outline.alpha):0),E("uOutlineWidth",co/T),E("uBorderAlpha",_(u.borderAlpha??1));const{aim:mn,mix:jr}=Ft(u);E("uLightDir",Math.cos(mn),Math.sin(mn)),E("uLightMix",jr);const Tt=u.glow??ae(a);E("uGlow",(Tt?.x??0)/T,(Tt?.y??0)/T,(Tt?.r??0)/T,Math.max(0,Tt?.amount??0)),E("uGlowHalo",Tt?.halo?Tt.halo.around==="blob"&&$e?2:1:0,_(Tt?.halo?.amount??0)),E("uGlowBlob",_(Tt?.blob??1));let Re=Ie.get(a);const Gt=u.lightOf&&u.lightOf!==a?Ie.get(u.lightOf):void 0;if(Gt)Re={...Gt,x:Gt.x+Gt.sx-Gt.bodyX-u.screenX,y:Gt.y+Gt.sy-u.screenY};else if(u.pointerLight!==!1){if(!Re){const Je=Oe(a);Re={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!Je&&getComputedStyle(Je).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},Ie.set(a,Re)}Re.sx=u.screenX+u.bodyX,Re.sy=u.screenY,Re.hx=u.hx,Re.hy=u.hy,Re.bodyX=u.bodyX,Re.blob=$e?{x:$e.x,y:$e.y,hx:$e.hx,hy:$e.hy}:null;const S=Re.press||xe.id!==-1&&Ct(a,Re)&&j(a);S!==Re.press&&(At=!0,S&&(Re.x=xe.x-u.screenX,Re.y=xe.y-u.screenY,Re.onBlob=It(Re)&&(Math.abs(xe.x-Re.sx)>Re.hx||Math.abs(xe.y-Re.sy)>Re.hy))),Re.press=S}const wa=Re?Wt(Re,u):null;wa?E("uLight",wa[0]/T,wa[1]/T,wa[2]/T,wa[3]):E("uLight",0,0,1,0);const Lt=a.button===!0&&Rt.on?Pt.get(a):void 0,Ua=Lt?Math.min(vt,Lt.length/ta):0;E("uNearCount",Ua),Ua&&E("uNearFade",Math.max(.01,Rt.lightFade));for(let S=0;S<Ua;S++){const Je=ha[S];for(let Ye=0;Ye<Je.length;Ye++){const st=S*ta+Ye*4;E(Je[Ye],Lt[st],Lt[st+1],Lt[st+2],Lt[st+3])}E(Or[S],Lt[S*ta+ta-2],Lt[S*ta+ta-1])}if(X&&R.sent.length===Ge.length&&Ge.every((S,Je)=>S===R.sent[Je]))return;R.sent=Ge.slice(),(t.width<J||t.height<B)&&(t.width=Math.max(t.width,J),t.height=Math.max(t.height,B)),e.viewport(0,0,J,B),e.activeTexture(e.TEXTURE0),se&&Pe?se.held=b(se.back,Pe.back.canvas,!0,He):e.bindTexture(e.TEXTURE_2D,se?.back.tex??Te.back),e.activeTexture(e.TEXTURE1),se&&Pe?.front&&Be?b(se.front,Pe.front.canvas,!1):e.bindTexture(e.TEXTURE_2D,Be&&se?.front.tex||Te.front),he&&Bt?([he.pic,he.was]=[he.was,he.pic],e.activeTexture(e.TEXTURE5),b(he.next,G.canvas,!0)):he&&(e.activeTexture(he.since?e.TEXTURE5:e.TEXTURE2),b(he.since?he.next:he.pic,G.canvas,!0)),Xt?.since&&(ma>=1?V(Xt):be(Xt,ma,J,B)),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,Xt?.pic.tex||Te.back),Fe();const pn=W&&!$e?.material?Math.max(0,W.blur??0)*Math.min(1,Math.max(.05,ft.frostEdge??1))*I:0,Et=pn>=oe.sigma&&4*u.hx*u.hy*I*I>=oe.area?Math.min(oe.most,Math.floor(pn/oe.texel)):0,gn=Et>=2?Math.ceil(J/Et)+1:0,wn=Et>=2?Math.ceil(B/Et)+1:0;if(Et>=2&&dt(gn,wn)){const S=1/(Et*fe.w),Je=1/(Et*fe.h);e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,Te.front),e.bindFramebuffer(e.FRAMEBUFFER,fe.fbo),e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR_ATTACHMENT0]),e.viewport(0,0,gn,wn),e.uniform4f(je,1,Et,S,Je),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,J,B),e.bindTexture(e.TEXTURE_2D,fe.tex),e.uniform4f(je,2,Et,S,Je),Ce=2}else Ce&&(e.uniform4f(je,0,1,0,0),Ce=0);const at=Yr(u,I,J,B,Ua,!!Tt?.halo);at&&(e.enable(e.SCISSOR_TEST),e.scissor(at.x,B-at.y-at.h,at.w,at.h)),e.drawArrays(e.TRIANGLES,0,3),a.ctx.clearRect(0,0,J,B),at?(e.disable(e.SCISSOR_TEST),a.ctx.drawImage(t,at.x,t.height-B+at.y,at.w,at.h,at.x,at.y,at.w,at.h)):a.ctx.drawImage(t,0,t.height-B,J,B,0,0,J,B),a.drawn?.()},da=new Set,en=a=>{let r=!1;for(const d of[...da])d(a)?r=!0:da.delete(d);return r};let Pa=!1,Ba=0;const tn=a=>{const r=Ba?Math.min((a-Ba)/1e3,.03333333333333333):.016666666666666666;Ba=a,Pa=en(r),Pa?requestAnimationFrame(tn):Ba=0},an=()=>{Pa||!da.size||(Pa=!0,requestAnimationFrame(tn))};let La=0,Da=0;const Kr=a=>{if(La=0,xt)return;const r=Da?Math.min((a-Da)/1e3,1/30):1/60;Da=a;const d=rt.matches,g=ge.active&&!d?1:0,y=ge.mix;ge.mix+=(g-ge.mix)*Math.min(1,r*6),Math.abs(ge.mix-g)<.002&&(ge.mix=g);const v=ge.moved||ge.mix!==y;ge.moved=!1;let u=ge.mix!==g;ye=Ae||u,en(r)&&(u=ye=!0);const R=[];let F=!1,I=!1,J=Fa;Fa=!1;for(const B of Ze){const T=B.step(r,d),W=Ot(B,r,d),X=T||W,se=Me(B,r,d),Pe=re(B,r,d),Be=se||Pe;(X||Be)&&(u=ye=!0);const Ee=B.button===!0;Ee&&B.visible!==oo.has(B)&&(J=!0);let He=ue.delete(B);if(!B.visible)continue;const De=B.repaint===!0;if(B.around==="changed"){const We=q.get(B);We&&F?I=!0:(B.around=void 0,We&&(F=He=We.due=!0))}if(X||Be||B.dirty||De||v||He){const We=!(X||Be||B.dirty||De||v),_e=B.dirty;B.dirty=!1,B.repaint=!1;const he=!(X||Be||_e||De);Ee?R.push({v:B,refresh:_e,repaint:X||_e||De,kept:We,lightOnly:he}):ro(B,_e,X||_e||De,void 0,We,he)}}if(R.length||J){const B=new Map;for(const X of R)B.set(X.v,X.v.lens(X.refresh));const{changed:T,regrouped:W}=Hr(B);for(const X of R)ro(X.v,X.refresh,X.repaint||W.has(X.v),B.get(X.v),X.kept,X.lightOnly&&!T.has(X.v)&&!W.has(X.v));for(const X of T)X.visible&&!R.some(se=>se.v===X)&&ro(X,!1,W.has(X),B.get(X))}if(At&&(u=!0),At=!1,u)for(const B of U)B.busy=!0;if(U.length=0,Ae=u,u)ke();else{La||(Da=0);let B=!1;for(const[T,W]of q)W.busy&&(W.busy=!1,W.due=!0,W.at=0,T.repaint=!0,B=!0);B&&ke()}(ue.size||I)&&ke()},ke=()=>{!La&&!xt&&(La=requestAnimationFrame(Kr))},_a=()=>{for(const a of Ze)a.dirty=!0;ke()},on=120,ct={at:0,timer:0,boxes:new Set,beside:new Set},nn=()=>{const a=on-(performance.now()-ct.at);if(a>1){ct.timer=window.setTimeout(nn,a);return}ct.timer=0,ct.boxes.clear();let r=!1;for(const d of ct.beside)Ze.has(d)&&(d.around="changed",r=!0);ct.beside.clear(),r&&ke()};window.addEventListener("scroll",a=>{const r=a.target instanceof Element?a.target:null;if(!(!r||!q.size)){if(!ct.boxes.has(r)){ct.boxes.add(r);let d;for(const[g,y]of q){if(!g.visible||!y.w||ct.beside.has(g)||r.contains(g.canvas))continue;d??=r.getBoundingClientRect();const v=g.canvas.getBoundingClientRect();d.right>v.left-y.reach&&d.left<v.right+y.reach&&d.bottom>v.top-y.reach&&d.top<v.bottom+y.reach&&(ct.beside.add(g),g.around="moving")}}ct.at=a.timeStamp,ct.timer||(ct.timer=window.setTimeout(nn,on))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",a=>{a.pointerType==="mouse"&&(ge.x=a.clientX,ge.y=a.clientY,ge.active=!0,ge.moved=!0,ke())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{ge.active=!1,ge.moved=!0,ke()}),window.addEventListener("pointerdown",a=>{if(a.button!==0||rt.matches||!(a.target instanceof Node)||Ha.has(a))return;let r=null,d=null;for(const v of Ze){const u=Oe(v);if(!(v.pull!==!0||!u||!u.contains(a.target)||u.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(ie.get(v)?.by)return;(!d||d.contains(u))&&(r=v,d=u)}}if(!r||!d)return;const g=pe(r);if(!g.moved){const v=getComputedStyle(d).translate;g.own=!v||v==="none"?null:v.split(" ")}const y=Se(d,g);g.by={id:a.pointerId,x:a.clientX,y:a.clientY,nowX:a.clientX,nowY:a.clientY,cx:y.x,cy:y.y,lastX:y.x,lastY:y.y,size:Math.max(d.offsetWidth,d.offsetHeight)},g.driftX=g.driftY=0,r.held=!0,ke()},{passive:!0,capture:!0}),window.addEventListener("pointermove",a=>{for(const r of ie.values())r.by?.id===a.pointerId&&(r.by.nowX=a.clientX,r.by.nowY=a.clientY,ke())},{passive:!0,capture:!0});const rn=a=>{for(const[r,d]of ie)d.by?.id===a.pointerId&&(lt(r,d),ke())};window.addEventListener("pointerup",rn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",rn,{passive:!0,capture:!0});const io=()=>{ge.moved=!0,ke()};window.addEventListener("pointermove",a=>{a.pointerId===xe.id&&(xe.x=a.clientX,xe.y=a.clientY,xe.over=a.target,io())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",a=>{a.button!==0||Ha.has(a)||(xe.x=a.clientX,xe.y=a.clientY,xe.over=a.target,xe.id=a.pointerId,io())},{passive:!0,capture:!0});const sn=a=>{if(a.pointerId===xe.id){xe.id=-1;for(const r of Ie.values())r.press=!1;io()}};window.addEventListener("pointerup",sn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",sn,{passive:!0,capture:!0}),window.addEventListener("pointerdown",a=>{if(a.button!==0||Ha.has(a)||!(a.target instanceof Node))return;const r=a.target instanceof Element?a.target.closest(Ue):null,d=r&&!r.matches('[data-disabled], [aria-disabled="true"]')?r:null;let g=null,y=null;for(const u of Ze){const R=Oe(u);!R||R.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(u.button===!0?!(u.pressArea??R).contains(a.target):!d||u.choices===!1||!u.visible||!R.contains(d))||(!y||y.contains(R))&&(g=u,y=R)}const v=g&&ne(g,a.clientX,a.clientY,g.button===!0?void 0:d??void 0);v&&(v.by=a.pointerId)},{passive:!0,capture:!0});const ln=a=>{for(const r of D.values())r.by===a.pointerId&&(r.by=-1,ke())};window.addEventListener("pointerup",ln,{passive:!0,capture:!0}),window.addEventListener("pointercancel",ln,{passive:!0,capture:!0});const cn=a=>{if(a.key!==" "&&a.key!=="Enter")return;const r=a.type==="keydown";if(r&&a.repeat)return;if(!r){for(const R of D.values())R.key=!1;return ke()}const d=document.activeElement;if(!d)return;const g=d.closest(Ue),y=g&&!g.matches('[data-disabled], [aria-disabled="true"]')?g:null;let v=null,u=null;for(const R of Ze){const F=Oe(R);if(!(!F||F.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(R.button===!0){if(!d.contains(R.canvas))continue;const I=ne(R);I&&(I.key=!0)}else y&&R.choices!==!1&&R.visible&&F.contains(y)&&(!u||u.contains(F))&&(v=R,u=F)}if(v&&y){const R=y.getBoundingClientRect(),F=ne(v,R.left+R.width/2,R.top+R.height/2,y);F&&(F.key=!0)}ke()};window.addEventListener("keydown",cn,!0),window.addEventListener("keyup",cn,!0),window.addEventListener("focusout",()=>{for(const a of D.values())a.key=!1;ke()},!0);const un=a=>{if(a.key!==" "&&a.key!=="Enter")return;const r=a.type==="keydown";if(r&&a.repeat)return;const d=document.activeElement;for(const[g,y]of Ie){const v=r&&!y.free&&!!d&&d.contains(g.canvas);v&&!y.key&&!y.press&&(y.x=y.bodyX,y.y=0),y.key=v}ke()};return window.addEventListener("keydown",un,!0),window.addEventListener("keyup",un,!0),window.addEventListener("focusout",()=>{for(const a of Ie.values())a.key=!1;ke()},!0),new MutationObserver(_a).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(_a).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",_a),window.addEventListener("resize",_a,{passive:!0}),t.addEventListener("webglcontextlost",()=>{xt=!0;for(const a of Ze)a.lost(),a.ctx.clearRect(0,0,a.canvas.width,a.canvas.height);for(const[a,r]of ie){const d=Oe(a);a.held=!1,d&&r.moved&&(d.style.translate=""),d&&r.scaled&&(d.style.scale="")}ie.clear(),an(),ya=void 0}),{add:a=>{Ze.add(a),Fa=!0,ke()},remove:a=>{Ze.delete(a),Ie.delete(a),D.delete(a),a.button===!0&&(Fa=!0,ke()),Pt.delete(a),oo.delete(a),a.near=void 0;const r=ie.get(a);if(r){ie.delete(a),a.held=!1;const y=Oe(a);y&&r.moved&&(y.style.translate=""),y&&r.scaled&&(y.style.scale="")}const d=q.get(a);d&&(q.delete(a),ue.delete(a),clearTimeout(d.timer),e.deleteTexture(d.pic.tex),e.deleteTexture(d.was.tex),e.deleteTexture(d.next.tex));const g=k.get(a);g&&(k.delete(a),e.deleteTexture(g.back.tex),e.deleteTexture(g.front.tex))},wake:ke,light:(a,r)=>{a.button===!0||r?.press?ne(a,void 0,void 0,void 0,r?.on,r?.press===!0&&a.button!==!0,r?.brief):ne(a,void 0,void 0,r?.on??Oe(a)??void 0,void 0,!1,r?.brief)},lit:a=>(D.get(a)?.glow.x??0)>.004||(Ie.get(a)?.glow.x??0)>.004,drive:a=>(da.add(a),xt?an():ke(),()=>{da.delete(a)}),resolveColor:et}}let ya;function qa(){return typeof window>"u"?null:(ya===void 0&&(ya=Xn()),ya)}const Ke={span:420,reach:1.15,peek:.08,tight:28,pull:.16,falloff:.45,haze:16,crest:22,trough:8,wake:14,split:2},Gn=120,Hn=`#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,$n=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uPage;
uniform vec2  uRes;     // the field, CSS px
uniform float uDpr;
uniform vec2  uO;       // the point, CSS px from the field's top left
uniform float uSpan;    // the length the lean is measured by, CSS px
uniform float uReach;   // where the field ends, CSS px from the point
uniform float uScale;   // 0..1, how hard the page moves, by the span
uniform float uGather;  // 0..1, pull towards the point (a lean its caller drives: up to 2)
uniform float uHaze;    // 0..1, how much the gather softens
uniform float uFront;   // the crest, CSS px from the point
uniform float uWidth;   // crest half-width, CSS px
uniform float uRing;    // 0..1, ripple strength (fades as it travels)
uniform vec2  uLean;    // the pull at the point, and the share of the span it fades over
uniform vec4  uWave;    // the haze, the crest, the trough and the wake, CSS px
uniform float uSplit;   // how far apart the colours are read at the crest, CSS px
uniform vec4  uKeep;    // what is left as it is: its centre and its half size, CSS px (no size: nothing is)
uniform float uKeepR;   // its corner radius, CSS px
uniform float uKeepSoft; // how far in from its edge the picture fades out, CSS px (0: at the edge)

vec4 page(vec2 p, float lod) {
  return textureLod(uPage, clamp(p / uRes, vec2(0.0), vec2(1.0)), lod);
}

vec4 soft(vec2 p, float r) {
  if (r < 0.4) return page(p, 0.0);
  float lod = max(0.0, log2(r * uDpr / 5.0));
  vec4 acc = page(p, lod);
  for (int i = 1; i < 16; i++) {
    float fi = float(i);
    float a = fi * 2.39996;
    acc += page(p + vec2(cos(a), sin(a)) * sqrt(fi / 16.0) * r, lod);
  }
  return acc / 16.0;
}

void main() {
  vec2 px = vUV * uRes;
  vec2 d = px - uO;
  float dist = length(d);
  vec2 dir = dist > 0.001 ? d / dist : vec2(0.0);
  // The field ends where nothing is moved any more: past it the page itself shows.
  float within = 1.0 - smoothstep(0.6 * uReach, uReach, dist);

  // Gather: read further out near the point, so the page there is drawn in towards it. The
  // softening rings it: the point is where something is about to stand, and the blur comes in around it.
  float near = exp(-dist / (uLean.y * uSpan));
  vec2 move = d * uGather * uLean.x * near;
  float blur = uHaze * uWave.x * uScale * near * near * smoothstep(48.0, 48.0 + 0.22 * uSpan, dist);

  // The crest pushes the page on as it passes and a weaker trough behind it pulls back, so the
  // surface ripples and springs flat. It runs out of the point, every way alike.
  float u = (dist - uFront) / uWidth;
  float crest = exp(-u * u);
  float trough = exp(-pow(abs((u + 2.6) / 1.4), 2.0));
  move -= dir * (crest * uWave.y - trough * uWave.z) * uRing * uScale;
  // Heaviest just behind the crest, easing out ahead of it and over a longer run behind.
  blur += uWave.w * uScale * uRing * exp(-pow(abs((u * 0.5 + 0.2) / 0.9), 2.0));

  move *= within;
  blur *= within;

  // The picture shows only where it differs from the page under it.
  float shown = smoothstep(0.2, 1.2, length(move) + blur);
  // What was pressed is left as it is, live: the page leans in around it.
  if (uKeep.z > 0.0) {
    vec2 q = abs(px - uKeep.xy) - uKeep.zw + uKeepR;
    // (A box of room around what was pressed lets the picture go softly, over its room: light
    // that reaches past the glass, a lit thumb's halo, fades there and is not cut off on a line.)
    shown *= smoothstep(-0.5 - uKeepSoft, 0.5, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uKeepR);
  }
  // Where it does not show, the picture is not read at all. (Only this: the lines above stay as
  // they are written. Keeping the ripple's own lines for when a ripple runs would spare three
  // exponentials a pixel, and the compiler then rounds one value in two million another way.)
  if (shown <= 0.0) {
    outColor = vec4(0.0);
    return;
  }

  vec2 sp = px + move;
  vec4 col = soft(sp, blur);

  // A hairline of colour either side of the crest, as soft as the page around it.
  float split = crest * uRing * uSplit * uScale * within;
  if (split > 0.3) {
    float lod = max(0.0, log2(blur * uDpr / 5.0));
    col.r = page(sp + dir * split, lod).r;
    col.b = page(sp - dir * split, lod).b;
  }

  outColor = vec4(col.rgb * shown, shown);
}`,Ma=.19;function qn(t,e,o,i){const n=l=>l*t*Math.exp(-l/o)+e*Math.exp(-2*l/o);if(t*o/Math.E+e*Math.exp(-96/o)<Ma)return 0;if(n(i)>=Ma)return i;let s=Math.min(o,i);if(n(s)<Ma)return s;let f=i;for(let l=0;l<24;l++){const c=(s+f)/2;n(c)>=Ma?s=c:f=c}return f}let Yt;function Co(){if(Yt!==void 0)return Yt;Yt=null;const t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1}),o=document.createElement("canvas"),i=o.getContext("2d");if(!e||!i)return null;const n=(x,m)=>{const b=e.createShader(x);return b?(e.shaderSource(b,m),e.compileShader(b),b):null},s=n(e.VERTEX_SHADER,Hn),f=n(e.FRAGMENT_SHADER,$n),l=e.createProgram();if(!s||!f||!l)return null;if(e.attachShader(l,s),e.attachShader(l,f),e.linkProgram(l),!e.getProgramParameter(l,e.LINK_STATUS)){for(const x of[s,f])e.getShaderParameter(x,e.COMPILE_STATUS)||console.warn("[liquid-glass] gather shader failed to compile",e.getShaderInfoLog(x));return null}e.useProgram(l),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const c=e.getAttribLocation(l,"aPos");e.enableVertexAttribArray(c),e.vertexAttribPointer(c,2,e.FLOAT,!1,0,0),e.uniform1i(e.getUniformLocation(l,"uPage"),0);const h={};for(const x of["uRes","uDpr","uO","uSpan","uReach","uScale","uGather","uHaze","uFront","uWidth","uRing","uLean","uWave","uSplit","uKeep","uKeepR","uKeepSoft"])h[x]=e.getUniformLocation(l,x);return t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-glass-gather",""),t.style.cssText="position:fixed;z-index:2147482999;pointer-events:none;margin:0",t.addEventListener("webglcontextlost",()=>{Kt?.end(),Yt=null}),Yt={canvas:t,gl:e,at:h,tex:null,tw:0,th:0,picture:o,ctx:i},Yt}let Kt=null;function Yn(t,e,o,i){if(!Kn())return null;const n=qa(),s=Co();if(!n||!s)return null;const{canvas:f,gl:l,at:c,picture:h,ctx:x}=s,m=Math.max(120,e.span??Ke.span),b=m*Ke.reach,M=Math.max(0,Math.floor(t.x-b)),C=Math.max(0,Math.ceil(e.above??0),Math.floor(t.y-b)),z=Math.min(innerWidth,Math.ceil(t.x+b)),O=Math.min(innerHeight,Math.ceil(t.y+b)),P=z-M,N=O-C;if(P<8||N<8)return null;const w=Math.min(2,devicePixelRatio||1),p=Kt?.gather??0;Kt?.end();const A=H=>H.hasAttribute("data-glass-skip")||!!e.skip?.(H);let k=!1;const G=()=>{k=!1,x.setTransform(w,0,0,w,0,0),x.fillStyle=$a(document.body),x.fillRect(0,0,P,N),Eo(x,document.body,{origin:{left:M,top:C},region:{left:M,top:C,right:z,bottom:O},skip:A,onStale:()=>{k=!0}}),l.texSubImage2D(l.TEXTURE_2D,0,0,0,l.RGBA,l.UNSIGNED_BYTE,h),l.generateMipmap(l.TEXTURE_2D)},U=()=>document.getAnimations().some(H=>{if(H.playState!=="running")return!1;const we=H.effect?.target;if(!we)return!1;for(let je=we;je;je=je.parentElement)if(A(je))return!1;const oe=we.getBoundingClientRect();return oe.width>0&&oe.height>0&&oe.right>M&&oe.left<z&&oe.bottom>C&&oe.top<O});h.width=Math.round(P*w),h.height=Math.round(N*w),f.width=h.width,f.height=h.height,f.style.left=`${M}px`,f.style.top=`${C}px`,f.style.width=`${P}px`,f.style.height=`${N}px`,l.viewport(0,0,f.width,f.height),l.activeTexture(l.TEXTURE0),!s.tex||s.tw!==h.width||s.th!==h.height?(s.tex&&l.deleteTexture(s.tex),s.tex=l.createTexture(),l.bindTexture(l.TEXTURE_2D,s.tex),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MAG_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR_MIPMAP_LINEAR),l.texStorage2D(l.TEXTURE_2D,Math.floor(Math.log2(Math.max(h.width,h.height)))+1,l.RGBA8,h.width,h.height),s.tw=h.width,s.th=h.height):l.bindTexture(l.TEXTURE_2D,s.tex),G();let q=performance.now();const Z=_(m/600,.25,1),ue=.5*b/Math.sqrt(Ke.tight);l.uniform2f(c.uRes,P,N),l.uniform1f(c.uDpr,w),l.uniform2f(c.uO,t.x-M,t.y-C),l.uniform1f(c.uSpan,m),l.uniform1f(c.uReach,b),l.uniform1f(c.uScale,Z),l.uniform1f(c.uWidth,ue);const Q=Ke.pull,ce=Ke.falloff*m,me=(e.haze??Ke.haze)*Z;l.uniform2f(c.uLean,Q,Ke.falloff),l.uniform4f(c.uWave,e.haze??Ke.haze,Ke.crest,Ke.trough,Ke.wake),l.uniform1f(c.uSplit,Ke.split);const Y=e.keep&&parseFloat(getComputedStyle(e.keep).borderTopLeftRadius)||0,$=Math.max(0,e.soft??0);let K="";const ee=()=>{const H=e.keep?.getBoundingClientRect(),we=H?`${H.left},${H.top},${H.width},${H.height}`:"";if(!H||we===K)return;K=we,l.uniform4f(c.uKeep,H.left+H.width/2-M,H.top+H.height/2-C,H.width/2,H.height/2),l.uniform1f(c.uKeepR,Math.min(H.width/2,H.height/2,Y));const oe=e.keep instanceof HTMLElement&&e.keep.offsetWidth?H.width/e.keep.offsetWidth:1;l.uniform1f(c.uKeepSoft,$*oe)};l.uniform4f(c.uKeep,0,0,0,0),l.uniform1f(c.uKeepR,0),l.uniform1f(c.uKeepSoft,0),ee();const te=performance.now();let V=!1,be=()=>{};const ve=()=>{V||(V=!0,be(),removeEventListener("scroll",L,{capture:!0}),removeEventListener("resize",ve),f.remove(),Kt===ye&&(Kt=null))},L=()=>{i?.()||ve()},ye={end:ve,gather:p};Kt=ye;let Ae=!0;const Te=()=>{if(V)return!1;const H=performance.now();i?.()||(k?G():H-q>=Gn&&(q=H,U()&&G())),e.keep?.isConnected&&!i?.()&&ee();const we=o(H-te,p,b);if(!we)return ve(),!1;ye.gather=we.gather;const oe=we.ring>0?b:qn(Math.abs(we.gather)*Q,Math.abs(we.haze)*me,ce,b);if(oe<=0)return Ae||(Ae=!0,l.clearColor(0,0,0,0),l.clear(l.COLOR_BUFFER_BIT)),!0;Ae=!1,l.uniform1f(c.uGather,we.gather),l.uniform1f(c.uHaze,we.haze),l.uniform1f(c.uFront,we.front),l.uniform1f(c.uRing,we.ring),l.clearColor(0,0,0,0),l.clear(l.COLOR_BUFFER_BIT);const je=Math.max(0,Math.floor((t.x-M-oe-1)*w)),Ce=Math.min(f.width,Math.ceil((t.x-M+oe+1)*w)),fe=Math.max(0,Math.floor((t.y-C-oe-1)*w)),dt=Math.min(f.height,Math.ceil((t.y-C+oe+1)*w)),ze=Ce-je<f.width||dt-fe<f.height;return ze&&(l.enable(l.SCISSOR_TEST),l.scissor(je,f.height-dt,Math.max(0,Ce-je),Math.max(0,dt-fe))),l.drawArrays(l.TRIANGLES,0,3),ze&&l.disable(l.SCISSOR_TEST),!0};return addEventListener("scroll",L,{capture:!0,passive:!0}),addEventListener("resize",ve),l.clearColor(0,0,0,0),l.clear(l.COLOR_BUFFER_BIT),document.body.appendChild(f),be=n.drive(Te),{end:ve,canvas:f}}function Kn(){return typeof window>"u"||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches?!1:!!qa()&&!!Co()}const Fo=2;function Vn(t,e={}){let o=0,i=0,n=0,s=0,f=!1;const l=Yn(t,e,(c,h,x)=>({gather:o,haze:i,front:n*x,ring:s}),()=>f);return l&&{lean:(c,h=c)=>{o=_(c,0,Fo),i=_(h)},ripple:(c,h)=>{n=_(c),s=_(h,0,Fo)},still:()=>{f=!0},end:l.end,canvas:l.canvas}}const la={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]},ocean:{colors:[[40,120,255],[90,200,255],[20,80,200],[120,230,240],[60,150,255],[150,180,255],[0,180,220]],ahead:[150,230,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[255,200,80],[240,70,90],[255,170,120],[220,90,200],[255,120,80]],ahead:[255,220,120],behind:[200,60,160]},mono:{colors:[[240,240,245],[200,205,215],[255,255,255],[170,175,190],[225,228,235],[190,195,205],[245,245,250]],ahead:[255,255,255],behind:[160,165,180]}},Po={colorful:{colors:[[255,186,0],[70,160,255],[180,40,230],[235,90,150],[255,140,80],[120,110,255],[40,190,220]],ahead:[235,90,150],behind:[70,160,255]},green:{colors:[[53,186,0],[40,160,60],[0,196,110],[90,210,40],[0,150,70],[60,200,120],[70,180,20]],ahead:[53,186,0],behind:[0,150,70]},ocean:{colors:[[40,120,255],[20,80,200],[60,150,255],[0,140,220],[30,70,220],[90,130,255],[0,160,230]],ahead:[60,150,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[240,150,40],[240,70,90],[255,120,80],[220,90,200],[235,100,60]],ahead:[255,140,60],behind:[200,60,160]},mono:{colors:[[150,154,162],[120,124,134],[175,178,186],[105,109,118],[140,144,152],[165,168,176],[128,132,140]],ahead:[175,178,186],behind:[100,104,112]}};function jn(t){for(const e in la)if(la[e]===t)return Po[e];return t}const Vt={colour:.6,blur:.35,trail:.5};function Zn(t){const e={...t};return e.strength*=Vt.colour,e.rimStrength*=Vt.colour,e.hairlineOpacity*=Vt.colour,e.gatherGlow*=Vt.colour,e.blur*=Vt.blur,e.blurBehind*=Vt.trail,(t.palette===la.mono||t.palette===Po.mono)&&(e.hairlineOpacity=0),e.palette=jn(t.palette),e}function Jn(t){const e={type:t,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:la.colorful};return t!=="center"?e:{...e,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:la.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}}function Bo(t){return t.anticipation+Math.max(t.travel*.6,t.linger+t.rimFade,t.linger+t.hairlineLinger+t.hairlineFade,t.particleLife)}function Ya(t,e,o,i){const n=(s,f,l)=>{const c=1-s;return 3*c*c*s*f+3*c*s*s*l+s*s*s};return s=>{if(s<=0)return 0;if(s>=1)return 1;let f=0,l=1;for(let c=0;c<24;c++){const h=(f+l)/2;n(h,t,o)<s?f=h:l=h}return n((f+l)/2,e,i)}}const Lo=Ya(.22,1,.36,1);let ca=[.22,1,.36,1],Do=Lo;function Qn(t){const e=t.easeX1??.22,o=t.easeY1??1,i=t.easeX2??.36,n=t.easeY2??1;return e===.22&&o===1&&i===.36&&n===1?Lo:((e!==ca[0]||o!==ca[1]||i!==ca[2]||n!==ca[3])&&(ca=[e,o,i,n],Do=Ya(Math.min(Math.max(e,0),1),o,Math.min(Math.max(i,0),1),n)),Do)}const _o=Ya(.42,0,.58,1),Ve=(t,e,o)=>{const i=Math.min(Math.max((o-t)/(e-t),0),1);return i*i*(3-2*i)};function No(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}const Sa=60,er=1.4,tr=.22,ar=.5,or=100,nr=.45,rr=.2,ir=.55;function sr(t,e,o,i,n,s,f){const l=Bo(n),c=Math.min(Math.max(t,0),1)*l,h=c-n.anticipation,x=Ve(0,Math.max(n.anticipation,.001),c),m=Math.min(Math.max(h/n.travel,0),1),b=Qn(n)(m),M=n.type==="center",C=n.type==="horizontal",z=M?1:er,O=e.x+e.w/2,P=e.y+e.h/2,N=Math.min(e.w,e.h)/2,w=C?e.h:e.w,p=M?0:Math.max(0,w/2-N),A=C?Math.PI/2:0,k=Math.cos(A),G=Math.sin(A);let U=0;const q=U*w/2*n.orientation,Z=U*n.orientation*nr,ue=A+Z,Q=Ve(0,.45,b),ce=Math.cos(ue),me=Math.sin(ue);let Y=0;for(let Ae=0;Ae<4;Ae++){const Te=(Ae&1?o:0)-O-q*k,H=(Ae&2?i:0)-P-q*G;Y=Math.max(Y,Math.hypot((ce*Te+me*H)*z,-me*Te+ce*H))}const $=Y+(n.swell+Sa)*z,K=1-Ve(rr,ir,m),ee=N+Math.max(n.launchGap,0),te=h<0?ee+n.inhale*(1-x):ee+($+or-ee)*b,V=Math.min(ar*Math.max(n.gatherGlow,0),1),be=N-n.rimSoftness,ve=Y+(n.rimSoftness+n.swell)*z,L=f??No(),ye=Ve(0,.1,b);return L.ox=O+q*ye*k,L.oy=P+q*ye*G,L.tilt=A+Z*ye,L.spine=p*(1-Q),L.radius=te,L.moved=b,L.squash=1+(z-1)*Ve(0,.5,b),L.time=c,L.energy=Ve(0,.05,m)*K,L.swell=n.swell*Ve(0,.3,b),L.width=o,L.height=i,L.gravity=n.pull*x*(1-Ve(0,tr,h)),L.glow=h<0?V*x:(V+(1-V)*Ve(0,.07,m))*K,L.clearRadius=be+(ve-be)*_o((h-n.linger)/Math.max(n.rimFade,.01)),L.hairClearRadius=be+(ve-be)*_o((h-n.linger-n.hairlineLinger)/Math.max(n.hairlineFade,.01)),L.rim=n.rimStrength*Ve(0,.1,m)*(1-Ve(.9,1,c/l)),L.sparkle=Ve(0,Math.max(n.anticipation,.001)*.35,c),L.flying=Math.max(h,0),L.launched=h>0,L.hasCleared=te>$,L.ring=M,L.sideways=C,L.hold=M?N:0,L}const jt=7,lr=new Float32Array(jt*3),Ka=(t,e,o)=>{const i=Math.sin(t*e+o)*43758.5453;return i-Math.floor(i)};function cr(t,e,o,i,n){const s=Math.max(e/2-i,0),f=Math.max(o/2-i,0),l=4*(s+f+.5*Math.PI*i),c=lr;for(let h=0;h<jt;h++){const x=Ka(h,12.9898,1.3),m=Ka(h,78.233,4.1),b=Ka(h,39.425,2.7),M=l*(h+.35*x)/jt+t*(-22+44*m)*(1+2*n),C=l/jt*(.2+.25*b),z=(.25+.3*n)*Math.sin(t*(1.1+1.2*x)*(1+n)+h*2.4);c[h*3]=M,c[h*3+1]=C,c[h*3+2]=(.2+2.6*m)*(1+z)}return c}const ur=.22,hr=.3,Ta=(t,e,o)=>{const i=Math.sin(t*12.9898+e*78.233+o*37.719)*43758.5453;return i-Math.floor(i)};function fr(t){const e=[];for(let o=0;o<Math.round(t.particleCount);o++){const i=o+1,n=f=>i*f%1,s=n(.5497004779);e.push({index:i,column:(n(.7548776662)*2-1)*.92,heading:n(.7548776662)*2*Math.PI,pace:.35+.72*Math.sqrt(n(.8191725134)),drift:15+50*n(.6710436067),sway:3+11*n(.4142135624),swayRate:2.5+3.5*n(.7320508076),twinkleRate:8+12*n(.2360679775),phase:n(.6180339887)*2*Math.PI,life:t.particleLife*(.4+.6*n(.6457513111)),size:t.particleSize*(.55+.45*s*s),brightness:.3+.7*n(.6055512755),hop:.16+.14*n(.1231056256),hopOffset:n(.472135955)})}return e}function dr(t,e,o,i,n={x:0,y:0,a:0}){const s=.5+.5*Math.sin(e.time*t.twinkleRate+t.phase),f=t.brightness*(.7+.3*s),l=Math.min(Math.max(i.particleSpread,0),1),c=o.x+o.w/2,h=o.y+o.h/2;if(!e.launched){const w=e.time/t.hop+t.hopOffset,p=Math.floor(w),A=w-p,k=Ve(0,.25,A)*(1-Ve(.55,1,A)),G=1-Ve(i.anticipation*.75,i.anticipation,e.time),U=e.sparkle*k*G*f*i.gatherDots;if(e.ring){const L=Ta(t.index,p,1)*2*Math.PI,ye=Math.min(o.w,o.h)/2+i.particleGap+i.particleFlight,Te=ye+Math.max(i.particleReach-ye,0)*Ta(t.index,p,2)-i.particleFlight*A*A;return n.x=c+Math.cos(L)*Te,n.y=h+Math.sin(L)*Te,n.a=U,n}const q=(e.sideways?o.h:o.w)/2,Z=(e.sideways?o.w:o.h)/2,ue=(Ta(t.index,p,1)*2-1)*(q+24),Q=i.particleGap+i.particleFlight,ce=Q+Math.max(i.particleReach-Q,0)*Ta(t.index,p,2),me=Math.min(o.w,o.h)/2,Y=Z+ce,$=Math.min(Math.max(ue,-q+me),q-me),K=e.sideways?c+Y:c+ue,ee=e.sideways?h+ue:h-Y,te=(e.sideways?c+Z:c+$)-K,V=(e.sideways?h+$:h-Z)-ee,be=Math.max(Math.hypot(te,V),1),ve=i.particleFlight*A*A;return n.x=K+te/be*ve,n.y=ee+V/be*ve,n.a=U,n}const m=(1-Ve(t.life*.55,t.life,e.flying))*f,b=t.sway*Math.sin(t.swayRate*e.flying+t.phase)*Math.min(e.flying/.25,1);if(e.ring){const w=Math.min(o.w,o.h)/2,p=w+((e.radius-w)*t.pace+t.drift*e.flying)*l,A=Math.cos(t.heading),k=Math.sin(t.heading);return n.x=e.ox+A*p-k*b,n.y=e.oy+k*p+A*b,n.a=m,n}const M=Math.min(o.w,o.h)/2,C=1+ur*e.moved*t.pace*l,z=t.column*(e.sideways?o.h:o.w)/2*C+b,O=(M+(e.radius-M)*t.pace*l)*(1-hr*t.column*t.column)+t.drift*e.flying*l,P=Math.cos(e.tilt),N=Math.sin(e.tilt);return n.x=e.ox+P*z+N*O,n.y=e.oy+N*z-P*O,n.a=m,n}function Va(t){const e=c=>{const h=c/255;return h<=.04045?h/12.92:Math.pow((h+.055)/1.055,2.4)},[o,i,n]=[e(t[0]),e(t[1]),e(t[2])],s=Math.cbrt(.4122214708*o+.5363325363*i+.0514459929*n),f=Math.cbrt(.2119034982*o+.6806995451*i+.1073969566*n),l=Math.cbrt(.0883024619*o+.2817188376*i+.6299787005*n);return[.2104542553*s+.793617785*f-.0040720468*l,1.9779984951*s-2.428592205*f+.4505937099*l,.0259040371*s+.7827717662*f-.808675766*l]}const ja=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,mr=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uStep;
uniform float uSigma;
out vec4 outColor;
void main() {
  float r = ceil(uSigma * 3.0);
  vec4 acc = vec4(0.0);
  float wsum = 0.0;
  for (float i = -48.0; i <= 48.0; i += 1.0) {
    if (abs(i) > r) continue;
    float w = exp(-0.5 * i * i / (uSigma * uSigma));
    acc += texture(uTex, vUv + uStep * i) * w;
    wsum += w;
  }
  outColor = acc / wsum;
}`,pr=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,gr=`#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec2 uPx;
uniform float uF[19];
uniform sampler2D uC0;
uniform sampler2D uC1;
uniform sampler2D uC2;
uniform sampler2D uR0;
uniform sampler2D uR1;
uniform sampler2D uR2;
uniform int uContent;
uniform int uRevealed;
uniform int uLens;
uniform int uLive;
uniform int uSame;
uniform int uRound;
uniform float uFloor;
uniform float uRelease;
uniform float uAmplitude;
uniform float uLensWidth;
uniform float uAberration;
uniform float uBlur;
uniform float uBlurAhead;
uniform float uBlurBehind;
uniform float uNear;
uniform vec3 uPal[9];
uniform int uPalCount;
uniform vec3 uAhead;
uniform vec3 uBehind;
uniform float uLead;
uniform float uTail;
uniform float uStrength;
uniform float uRimWidth;
uniform float uRimSoftness;
uniform float uCorner;
uniform float uUneven;
uniform float uPulse;
uniform float uHairW;
uniform float uHairO;
uniform float uHairWhite;
uniform float uLight;
uniform vec3 uLumps[${jt}];
out vec4 outColor;

const float coverZone = ${Sa.toFixed(1)};
const float PI = 3.14159265;

struct Field { float d; vec2 n; vec2 q; vec2 raw; float g; };

float heldAt(vec2 p) {
  if (uF[16] <= 0.0) return 1.0;
  return smoothstep(uF[16] * 0.9, uF[16] * 1.8, length(p - vec2(uF[0], uF[1])));
}

Field fieldAt(vec2 p) {
  vec2 raw = p - vec2(uF[0], uF[1]);
  float cs = cos(uF[14]), sn = sin(uF[14]);
  vec2 q = vec2(cs * raw.x + sn * raw.y, -sn * raw.x + cs * raw.y);
  float spine = uF[2], radius = uF[3], squash = uF[4], time = uF[5], swell = uF[7];
  float mx = q.x * squash;
  vec2 v = vec2(max(abs(mx) - spine, 0.0), q.y);
  float l = max(length(v), 1e-3);
  vec2 grad = vec2(v.x * sign(q.x) * squash, v.y) / l;
  float g = max(length(grad), 1e-3);
  float bend;
  if (uF[15] > 0.5) {
    float a = atan(q.y, q.x);
    bend = 0.62 * sin(2.0 * a + time * 1.1) + 0.38 * sin(3.0 * a - time * 1.5 + 1.7);
  } else {
    float s = mx * 0.0058;
    bend = 0.62 * sin(s + time * 1.1) + 0.38 * sin(s * 2.1 - time * 1.5 + 1.7);
  }
  vec2 n = grad / g;
  Field o;
  o.d = (l - radius) / g + swell * bend;
  o.n = vec2(cs * n.x - sn * n.y, sn * n.x + cs * n.y);
  o.q = q;
  o.raw = raw;
  o.g = g;
  return o;
}

/* The progressive blur, as the stacked blurred copies: near over sharp, far
   over that, each taking over where the last ends.

   Every read names its level. These calls sit inside branches that differ
   from one pixel to the next, where the derivatives a plain texture() picks
   its mip level from are undefined: along each branch's boundary it would
   read a far smaller level, and draw the boundary as a thin dotted line. */
vec3 side(sampler2D a, sampler2D b, sampler2D c, vec2 s, float tn, float tf) {
  vec2 uv = clamp(s, vec2(0.5), uSize - 0.5) / uSize;
  vec3 col = textureLod(a, uv, 0.0).rgb;
  if (tn > 0.0) col = mix(col, textureLod(b, uv, 0.0).rgb, tn);
  if (tf > 0.0) col = mix(col, textureLod(c, uv, 0.0).rgb, tf);
  return col;
}

const vec3 spectrum[5] = vec3[5](
  vec3(0.571, 0.0, 0.0), vec3(0.343, 0.206, 0.0), vec3(0.086, 0.588, 0.086), vec3(0.0, 0.206, 0.343), vec3(0.0, 0.0, 0.571)
);

vec3 lensed(int which, vec2 s, vec2 split, float tn, float tf) {
  if (dot(split, split) < 0.0625) {
    return which == 0 ? side(uC0, uC1, uC2, s, tn, tf) : side(uR0, uR1, uR2, s, tn, tf);
  }
  vec3 o = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float along = float(i) / 4.0 * 2.0 - 1.0;
    vec3 c = which == 0 ? side(uC0, uC1, uC2, s + split * along, tn, tf) : side(uR0, uR1, uR2, s + split * along, tn, tf);
    o += c * spectrum[i];
  }
  return o;
}

float continuousRectSDF(vec2 p, vec2 halfSize, float radius) {
  float a = min(radius * 1.528665, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - a);
  if (q.x <= 0.0 || q.y <= 0.0) return max(abs(p.x) - halfSize.x, abs(p.y) - halfSize.y);
  const float n = 3.26;
  vec2 u = q / a;
  float norm = pow(pow(u.x, n) + pow(u.y, n), 1.0 / n);
  vec2 gg = pow(u / max(norm, 1e-4), vec2(n - 1.0));
  return (norm - 1.0) * a / max(length(gg), 1e-3);
}

/* The area's edge: the continuous corners of an iOS screen, or the circular
   ones CSS draws. */
float edgeSDF(vec2 p, vec2 halfSize, float radius) {
  if (uRound == 0) return continuousRectSDF(p, halfSize, radius);
  float r = min(radius, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 perimeterAt(vec2 p, vec2 halfSize, float r) {
  float ex = max(halfSize.x - r, 0.0);
  float ey = max(halfSize.y - r, 0.0);
  float arc = 0.5 * PI * r;
  float P = 4.0 * (ex + ey + arc);
  float ax = abs(p.x), ay = abs(p.y);
  if (ax > ex && ay > ey) {
    vec2 v = p - vec2(sign(p.x) * ex, sign(p.y) * ey);
    float a, base;
    if (p.x >= 0.0 && p.y < 0.0) { a = atan(v.x, -v.y); base = ex; }
    else if (p.x >= 0.0) { a = atan(v.y, v.x); base = ex + arc + 2.0 * ey; }
    else if (p.y >= 0.0) { a = atan(-v.x, v.y); base = 3.0 * ex + 2.0 * arc + 2.0 * ey; }
    else { a = atan(-v.y, -v.x); base = 3.0 * ex + 3.0 * arc + 4.0 * ey; }
    return vec2(base + r * clamp(a, 0.0, 0.5 * PI), P);
  }
  bool sideHit = ax > ex ? true : (ay > ey ? false : (halfSize.x - ax) < (halfSize.y - ay));
  if (sideHit) return vec2(p.x >= 0.0 ? ex + arc + (p.y + ey) : 3.0 * ex + 3.0 * arc + 2.0 * ey + (ey - p.y), P);
  return vec2(p.y < 0.0 ? (p.x >= 0.0 ? p.x : P + p.x) : ex + 2.0 * arc + 2.0 * ey + (ex - p.x), P);
}

float rimThickness(float s, float P) {
  float t = 0.08;
  for (int i = 0; i < ${jt}; i++) {
    float ds = s - uLumps[i].x;
    ds -= P * floor(ds / P + 0.5);
    float k = ds / uLumps[i].y;
    t += uLumps[i].z * exp(-k * k);
  }
  return t / 1.0498;
}

float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5; }

vec3 paletteAt(float u) {
  float x = fract(u) * float(uPalCount);
  int i = min(int(x), uPalCount - 1);
  int j = i + 1 == uPalCount ? 0 : i + 1;
  float m = fract(x);
  m = m * m * (3.0 - 2.0 * m);
  return mix(uPal[i], uPal[j], m);
}

vec3 oklabToSRGB(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  vec3 lin = clamp(vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  ), 0.0, 1.0);
  return mix(12.92 * lin, 1.055 * pow(lin, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), lin));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uPx.y - gl_FragCoord.y) * (uSize.x / uPx.x);

  if (uLive == 0) {
    outColor = vec4(uRevealed == 1 ? textureLod(uR0, p / uSize, 0.0).rgb : textureLod(uC0, p / uSize, 0.0).rgb, 1.0);
    return;
  }

  Field w = fieldAt(p);
  float energy = uF[6], gravity = uF[10];
  float held = heldAt(p);

  // ─── The two screens, through the swell (waveLens) ───
  vec2 s = p;
  vec2 split = vec2(0.0);
  if (uLens == 1) {
    float u = w.d / (uLensWidth * (w.d > 0.0 ? 0.85 : 1.5));
    float lift = exp(-u * u);
    float r = max(length(w.raw), 1.0);
    vec2 swollen = w.n * energy * uAmplitude * lift * held;
    vec2 inward = w.raw / r;
    s = p - swollen + inward * gravity * exp(-r / 900.0) * held;
    split = (swollen - inward * gravity * exp(-r / 240.0) * held) * uAberration;
  }
  // The progressive blur, read where the pixel is (waveBlurMask).
  float bu = w.d / (w.d > 0.0 ? uBlurAhead : uBlurBehind);
  float radius = energy * uBlur * exp(-bu * bu) * held;
  float tn = clamp(radius / max(uNear, 1e-3), 0.0, 1.0);
  tn = tn * tn * (3.0 - 2.0 * tn);
  float tf = clamp((radius - uNear) / max(uBlur - uNear, 1e-3), 0.0, 1.0);
  tf = tf * tf * (3.0 - 2.0 * tf);

  float cover = 1.0;
  if (uContent == 1 && uF[17] > 0.5) cover = smoothstep(-coverZone, coverZone, w.d);
  if (uContent == 0) cover = 0.0;

  // How much of this pixel the canvas owns. All of it when opaque; over a
  // page, only what the wave changes: where the lens moves, splits or blurs
  // the screen, and where the revealed screen has taken over from the
  // content the page is still showing. Each reaches 1 well before its
  // effect can be seen, so the hand-over to the page has no seam.
  float own = uFloor;
  if (own < 1.0) {
    float moved = max(smoothstep(0.03, 0.4, length(s - p)), smoothstep(0.03, 0.4, length(split)));
    own = max(own, max(moved, smoothstep(0.0, 0.6, radius)));
    // (Ours, for a whole page: behind the front the page itself is the revealed screen already, so
    // the canvas lets go of it uRelease points behind the front. 0: it keeps all of it, as the package does.)
    float kept = uRelease > 0.0 ? smoothstep(-uRelease - 40.0, -uRelease, w.d) : 1.0;
    if (uSame == 0 && uContent == 1) own = max(own, (1.0 - smoothstep(0.9, 1.0, cover)) * kept);
  }

  vec3 col = vec3(0.0);
  if (own > 0.0) {
    if (uSame == 1) {
      col = lensed(0, s, split, tn, tf);
    } else {
      bool showRevealed = uRevealed == 1 && w.d <= coverZone + 6.0 && cover < 1.0;
      if (showRevealed) col = lensed(1, s, split, tn, tf);
      if (cover > 0.0) col = mix(col, lensed(0, s, split, tn, tf), cover);
    }
  }

  // ─── The colour (waveBand) ───
  float d = w.d, time = uF[5], glow = uF[11], rim = uF[13];
  vec2 c = p - uSize * 0.5;
  float inset = max(-edgeSDF(c, uSize * 0.5, uCorner), 0.0);
  bool nearEdge = rim > 0.0 && inset < max(uRimWidth * 2.2 * (1.0 + 1.9 * uUneven), uHairW * 0.5 + 0.75);
  if (glow <= 0.0 && !nearEdge) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  bool ring = uF[15] > 0.5;
  float turn = atan(w.q.y, w.q.x);
  float along = w.q.x * 0.0068;
  float lobes = ring
    ? 0.5 + 0.5 * sin(2.0 * turn + time * 1.4) * cos(turn - time * 0.7 + 1.2)
    : 0.5 + 0.5 * sin(along * 1.3 + time * 1.4) * cos(along * 0.6 - time * 0.7 + 1.2);
  float bandA = 0.0;
  if (glow > 0.0 && d < uLead) {
    if (d >= 0.0) {
      float k = 1.0 - d / uLead;
      bandA = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);
    } else {
      bandA = pow(1.0 - clamp(-d / (uTail * mix(0.6, 1.3, lobes)), 0.0, 1.0), 2.3);
    }
    bandA *= glow * uStrength * mix(0.6, 1.0, exp(-inset / 140.0)) * held;
  }
  float aroundA = atan(c.y / uSize.y, c.x / uSize.x);
  float rimA = 0.0;
  float hairA = 0.0;
  float shimmer = 0.5;
  if (nearEdge) {
    vec2 edge = perimeterAt(c, uSize * 0.5, uCorner);
    float thickness = 1.0;
    if (uUneven > 0.0) thickness = max(1.0 + (rimThickness(edge.x, edge.y) - 1.0) * uUneven, 0.04);
    float hk = inset / (uRimWidth * thickness);
    float hug = exp(-hk * hk);
    float reached = 1.0 - smoothstep(-uLead * 0.7, uLead * 0.5, d);
    float kept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[12]) / w.g);
    shimmer = 0.5 + 0.5 * sin(time * 3.4 - edge.x / edge.y * 4.0 * PI);
    rimA = hug * reached * kept * rim * mix(1.0, 0.7 + 0.3 * shimmer, uPulse);
    if (uHairW > 0.0) {
      float line = 1.0 - smoothstep(uHairW * 0.5, uHairW * 0.5 + 0.75, inset);
      float hairKept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[18]) / w.g);
      hairA = line * reached * hairKept * rim * uHairO
        * mix(0.5, 1.0, smoothstep(0.1, 1.5, thickness))
        * mix(1.0, 0.55 + 0.45 * shimmer, uPulse);
    }
  }
  float a = 1.0 - (1.0 - bandA) * (1.0 - rimA);
  float total = 1.0 - (1.0 - a) * (1.0 - hairA);
  if (total <= 0.0005) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  float flow = 0.62 + (ring ? turn / (2.0 * PI) : along * 0.2) + time * 0.13 + d * 0.0015 + (ring ? 0.0 : 0.05 * sin(w.q.y * 0.009 + time));
  vec3 lab = paletteAt(flow);
  lab = mix(lab, uAhead, 0.5 * exp(-pow(abs((d - 30.0) / 50.0), 2.0)));
  lab = mix(lab, uBehind, 0.5 * exp(-pow(abs((d + 84.0) / 72.0), 2.0)));
  lab.yz *= 1.22;
  // the near-white core just behind the front: a glow on a dark screen, a milky ring on a light one
  lab = mix(lab, vec3(0.99, 0.0, 0.0), 0.7 * (1.0 - uLight) * exp(-pow(abs((d + 8.0) / 26.0), 2.0)));
  vec3 rimLab = paletteAt(aroundA / (2.0 * PI) + time * (0.12 + 0.25 * uPulse) + inset * 0.0012);
  rimLab.yz *= 1.1;
  lab = mix(lab, rimLab, rimA / (rimA + bandA + 1e-4));
  vec3 rgb = oklabToSRGB(lab);
  if (hairA > 0.0) {
    // the edge line leans to white on a dark surface, to near-black on a light one
    vec3 hair = mix(oklabToSRGB(rimLab), mix(vec3(1.0), vec3(0.05), uLight), uHairWhite * (0.5 + 0.5 * shimmer));
    rgb = (rgb * a * (1.0 - hairA) + hair * hairA) / total;
  }
  float noise = dither(gl_FragCoord.xy) * 2.0 / 255.0;
  // The colour over the screens, as the band view over the transition —
  // premultiplied, so it lies as well over the page where the canvas is clear.
  float over = clamp(total + noise, 0.0, 1.0);
  outColor = vec4(col * own * (1.0 - over) + clamp(rgb + noise, 0.0, 1.0) * over, 1.0 - (1.0 - own) * (1.0 - over));
}`,wr=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,xr=`#version 300 es
precision highp float;
in float vA;
uniform float uScale;
uniform float uPoint;
uniform float uLight;
out vec4 outColor;
void main() {
  float a = fract(vA);
  float size = floor(vA) / 10.0;
  float r = length(gl_PointCoord - 0.5) * uPoint;
  float edge = size * uScale * 0.5;
  float cov = clamp(edge - r + 0.5, 0.0, 1.0);
  // white particles on a dark surface, near-black on a light one
  outColor = vec4(mix(vec3(1.0), vec3(0.05), uLight) * a * cov, a * cov);
}`;function Uo(t,e,o){const i=t.createShader(e);if(t.shaderSource(i,o),t.compileShader(i),!t.getShaderParameter(i,t.COMPILE_STATUS))throw new Error(`${e===t.VERTEX_SHADER?"vertex":"fragment"} shader: ${t.isContextLost()?"context lost":t.getShaderInfoLog(i)}`);return i}function Ea(t,e,o){const i=t.createProgram();if(t.attachShader(i,Uo(t,t.VERTEX_SHADER,e)),t.attachShader(i,Uo(t,t.FRAGMENT_SHADER,o)),t.bindAttribLocation(i,0,"aPos"),t.bindAttribLocation(i,0,"aDot"),t.linkProgram(i),!t.getProgramParameter(i,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(i)||"link");const n=new Map;return{p:i,loc:f=>(n.has(f)||n.set(f,t.getUniformLocation(i,f)),n.get(f))}}const vr=["uC0","uC1","uC2","uR0","uR1","uR2"],_t=7;function zo(t){const e=t;return{w:e.naturalWidth||e.videoWidth||e.displayWidth||e.width||1,h:e.naturalHeight||e.videoHeight||e.displayHeight||e.height||1}}class br{constructor(e,o={}){this.canvas=e,this.alpha=!!o.alpha;const i=e.getContext("webgl2",{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!i,this.gl=i,!i){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null;return}this.main=Ea(i,ja,gr),this.blur=Ea(i,ja,mr),this.copy=Ea(i,ja,pr),this.dot=Ea(i,wr,xr),this.quad=i.createBuffer(),i.bindBuffer(i.ARRAY_BUFFER,this.quad),i.bufferData(i.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),i.STATIC_DRAW),this.dots=i.createBuffer()}canvas;gl;quad;dots;main;blur;copy;dot;screens={content:null,revealed:null};blank=null;sizePt={w:1,h:1};farBlur=-1;field=new Float32Array(19);dotsSize=0;pal=new Float32Array(27);palKey=null;ahead=new Float32Array(3);behind=new Float32Array(3);alpha;ok;get lost(){return!this.ok||this.gl.isContextLost()}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(e){return!!this.screens[e]}texture(e,o,i,n=!1){const s=this.gl,f=s.createTexture();return s.bindTexture(s.TEXTURE_2D,f),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i?s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,i):s.texImage2D(s.TEXTURE_2D,0,s.RGBA,e,o,0,s.RGBA,s.UNSIGNED_BYTE,null),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,n?s.LINEAR_MIPMAP_LINEAR:s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),n&&s.generateMipmap(s.TEXTURE_2D),f}target(e,o){const i=this.gl,n=this.texture(e,o),s=i.createFramebuffer();return i.bindFramebuffer(i.FRAMEBUFFER,s),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,n,0),{tex:n,fb:s,w:e,h:o}}drop(e){e&&(this.gl.deleteTexture(e.tex),this.gl.deleteFramebuffer(e.fb))}quadDraw(e){const o=this.gl;o.useProgram(e.p),o.bindBuffer(o.ARRAY_BUFFER,this.quad),o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,0,0),o.drawArrays(o.TRIANGLE_STRIP,0,4)}blurred(e,o,i,n,s){const f=this.gl,l=o/this.sizePt.w,c=n*l,h=Math.max(1,Math.round(c/5)),x=Math.max(1,Math.round(o/h)),m=Math.max(1,Math.round(i/h));let b=s;(!b||b.w!==x||b.h!==m)&&(this.drop(b),b=this.target(x,m));const M=this.scratch(x,m);f.viewport(0,0,x,m),f.bindFramebuffer(f.FRAMEBUFFER,b.fb),f.activeTexture(f.TEXTURE0),f.bindTexture(f.TEXTURE_2D,e),f.useProgram(this.copy.p),f.uniform1i(this.copy.loc("uTex"),0),f.uniform1f(this.copy.loc("uLod"),Math.log2(h)),this.quadDraw(this.copy);const C=c/h;return f.useProgram(this.blur.p),f.uniform1i(this.blur.loc("uTex"),0),f.uniform1f(this.blur.loc("uSigma"),Math.max(C,.01)),f.bindFramebuffer(f.FRAMEBUFFER,M.fb),f.bindTexture(f.TEXTURE_2D,b.tex),f.uniform2f(this.blur.loc("uStep"),1/x,0),this.quadDraw(this.blur),f.bindFramebuffer(f.FRAMEBUFFER,b.fb),f.bindTexture(f.TEXTURE_2D,M.tex),f.uniform2f(this.blur.loc("uStep"),0,1/m),this.quadDraw(this.blur),f.bindFramebuffer(f.FRAMEBUFFER,null),b}scratches=new Map;scratch(e,o){const i=`${e}x${o}`;let n=this.scratches.get(i);return n||(n=this.target(e,o),this.scratches.set(i,n)),n}setScreen(e,o,i,n,s="content"){if(!this.ok)return;const f=this.gl,{w:l,h:c}=zo(e);this.sizePt.w=o,this.sizePt.h=i;let h=this.screens[s];h&&(h.w!==l||h.h!==c)&&(this.dropScreen(h),h=null),h?(f.bindTexture(f.TEXTURE_2D,h.sharp),f.pixelStorei(f.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),f.texImage2D(f.TEXTURE_2D,0,f.RGBA,f.RGBA,f.UNSIGNED_BYTE,e),f.generateMipmap(f.TEXTURE_2D)):h={sharp:this.texture(l,c,e,!0),near:null,far:null,w:l,h:c},h.near=this.blurred(h.sharp,h.w,h.h,_t,h.near),h.far=this.blurred(h.sharp,h.w,h.h,Math.max(n,_t),h.far),this.screens[s]=h,this.farBlur=n}setSize(e,o){this.sizePt.w=Math.max(e,1),this.sizePt.h=Math.max(o,1)}clearScreen(e){this.ok&&(this.dropScreen(this.screens[e]),this.screens[e]=null)}dropScreen(e){e&&(this.gl.deleteTexture(e.sharp),this.drop(e.near),this.drop(e.far))}patchScreen(e,o,i,n){if(!this.ok)return;const s=this.screens[e];if(!s)return;const{w:f,h:l}=zo(o);if(i<0||n<0||i+f>s.w||n+l>s.h)return;const c=this.gl;c.bindTexture(c.TEXTURE_2D,s.sharp),c.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),c.texSubImage2D(c.TEXTURE_2D,0,i,n,c.RGBA,c.UNSIGNED_BYTE,o),c.generateMipmap(c.TEXTURE_2D)}reblur(e){if(!this.ok)return;const o=this.screens[e];o&&(o.near=this.blurred(o.sharp,o.w,o.h,_t,o.near),o.far=this.blurred(o.sharp,o.w,o.h,Math.max(this.farBlur,_t),o.far))}setBlur(e){if(!(!this.ok||e===this.farBlur)){this.farBlur=e;for(const o of[this.screens.content,this.screens.revealed])o&&(o.far=this.blurred(o.sharp,o.w,o.h,Math.max(e,_t),o.far))}}clear(){if(!this.ok)return;const e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,this.canvas.width,this.canvas.height),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){const e=this.gl;this.blank=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.blank),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST)}return this.blank}render(e,o,i,n,s={}){if(!this.ok)return;const f=this.screens.content;if(!f&&!this.alpha)return;if(!e&&this.alpha){this.clear();return}const l=s.same?f:this.screens.revealed??f,c=this.gl,h=this.canvas.width,x=this.canvas.height;c.bindFramebuffer(c.FRAMEBUFFER,null),c.viewport(0,0,h,x),c.disable(c.BLEND);const m=this.main;c.useProgram(m.p);const b=f?null:this.blankTexture();for(let p=0;p<6;p++){const A=p<3?f:l,k=A?p%3===0?A.sharp:p%3===1?A.near.tex:A.far.tex:b;c.activeTexture(c.TEXTURE0+p),c.bindTexture(c.TEXTURE_2D,k),c.uniform1i(m.loc(vr[p]),p)}c.uniform2f(m.loc("uSize"),this.sizePt.w,this.sizePt.h),c.uniform2f(m.loc("uPx"),h,x);const M=!!e;if(c.uniform1i(m.loc("uLive"),M?1:0),!e){c.uniform1i(m.loc("uRevealed"),0),this.quadDraw(m);return}const C=f?Math.min(Math.max(s.gain??1,0),1):0,z=e.energy*C,O=e.gravity*C,P=this.field;P[0]=e.ox,P[1]=e.oy,P[2]=e.spine,P[3]=e.radius,P[4]=e.squash,P[5]=e.time,P[6]=z,P[7]=e.swell,P[8]=e.width,P[9]=e.height,P[10]=O,P[11]=e.glow,P[12]=e.clearRadius,P[13]=e.rim,P[14]=e.tilt,P[15]=e.ring?1:0,P[16]=e.hold,P[17]=e.launched?1:0,P[18]=e.hairClearRadius,c.uniform1fv(m.loc("uF"),P);const N=z>0;c.uniform1i(m.loc("uContent"),e.hasCleared?0:1),c.uniform1i(m.loc("uRevealed"),e.launched?1:0),c.uniform1i(m.loc("uLens"),N||O>0?1:0),c.uniform1i(m.loc("uSame"),s.same||l===f?1:0),c.uniform1i(m.loc("uRound"),s.round?1:0),c.uniform1f(m.loc("uFloor"),Math.min(Math.max(s.floor??(this.alpha?0:1),0),1)),c.uniform1f(m.loc("uRelease"),Math.max(s.release??0,0)),c.uniform1f(m.loc("uAmplitude"),o.amplitude),c.uniform1f(m.loc("uLensWidth"),o.lensWidth),c.uniform1f(m.loc("uAberration"),o.aberration),c.uniform1f(m.loc("uBlur"),N?Math.max(o.blur,_t):0),c.uniform1f(m.loc("uBlurAhead"),o.blurAhead),c.uniform1f(m.loc("uBlurBehind"),o.blurBehind),c.uniform1f(m.loc("uNear"),_t);const w=Math.min(o.palette.colors.length,9);if(this.palKey!==o.palette){this.palKey=o.palette;for(let p=0;p<w;p++)this.pal.set(Va(o.palette.colors[p]),p*3);this.ahead.set(Va(o.palette.ahead)),this.behind.set(Va(o.palette.behind))}if(c.uniform3fv(m.loc("uPal"),this.pal),c.uniform1i(m.loc("uPalCount"),Math.max(w,1)),c.uniform3fv(m.loc("uAhead"),this.ahead),c.uniform3fv(m.loc("uBehind"),this.behind),c.uniform1f(m.loc("uLead"),o.lead),c.uniform1f(m.loc("uTail"),o.tail),c.uniform1f(m.loc("uStrength"),o.strength),c.uniform1f(m.loc("uRimWidth"),o.rimWidth),c.uniform1f(m.loc("uRimSoftness"),o.rimSoftness),c.uniform1f(m.loc("uCorner"),o.cornerRadius),c.uniform1f(m.loc("uUneven"),o.rimUnevenness),c.uniform1f(m.loc("uPulse"),o.rimPulse),c.uniform1f(m.loc("uHairW"),o.hairlineWidth),c.uniform1f(m.loc("uHairO"),o.hairlineOpacity),c.uniform1f(m.loc("uHairWhite"),o.hairlineWhite),c.uniform1f(m.loc("uLight"),s.light?1:0),c.uniform3fv(m.loc("uLumps"),i),this.quadDraw(m),n&&n.count>0){const p=this.dot;c.enable(c.BLEND),c.blendFunc(c.ONE,c.ONE_MINUS_SRC_ALPHA),c.useProgram(p.p),c.uniform2f(p.loc("uSize"),this.sizePt.w,this.sizePt.h);const A=h/this.sizePt.w;c.uniform1f(p.loc("uScale"),A),c.uniform1f(p.loc("uLight"),s.light?1:0),c.uniform1f(p.loc("uPoint"),Math.ceil((o.particleSize+1)*A)+2),c.bindBuffer(c.ARRAY_BUFFER,this.dots),this.dotsSize<n.data.length&&(c.bufferData(c.ARRAY_BUFFER,n.data.byteLength,c.DYNAMIC_DRAW),this.dotsSize=n.data.length),c.bufferSubData(c.ARRAY_BUFFER,0,n.data,0,n.count*3),c.enableVertexAttribArray(0),c.vertexAttribPointer(0,3,c.FLOAT,!1,0,0),c.drawArrays(c.POINTS,0,n.count),c.disable(c.BLEND)}}prime(e,o,i,n,s={}){if(!this.ok)return;const f=this.gl;f.enable(f.SCISSOR_TEST),f.scissor(0,0,1,1),this.render(e,o,i,n,s),f.disable(f.SCISSOR_TEST),this.clear()}dispose(){if(!this.ok)return;const e=this.gl;this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&e.deleteTexture(this.blank),this.blank=null;for(const o of this.scratches.values())this.drop(o);this.scratches.clear();for(const o of[this.main,this.blur,this.copy,this.dot])e.deleteProgram(o.p);e.deleteBuffer(this.quad),e.deleteBuffer(this.dots)}}const yr=["top","bottom","left","right","center"],Io={look:"wave",wave:{},letGo:240,from:"top",colors:null,edge:0,tones:1,soft:0,dusk:0,wake:600,line:30,dots:.5,linger:.5,drag:.2,dragCurve:3,dragHaze:1,warm:3e3,gather:1500,hold:1.35,strike:1.8,sink:0,beat:0,snap:700,ripple:1,rippleRun:900,release:1200,run:1700,ramp:140,peek:.08,tight:15,curve:.4,alpha:1.1,brightness:1.8,dim:1.8,swell:.3,palette:{a:[.3868,.4775,.9051],b:[.3987,.2431,.0931],c:[.5,.5,.5],d:[.4333,.0268,.7671]}},Mr=`
html[data-sweep] { view-transition-name: root !important; }
html[data-sweep] [data-sweep-unnamed] { view-transition-name: none !important; }
html[data-sweep] [data-glass-gather] { view-transition-name: sweep-lean !important; }
html[data-sweep] [data-sweep-band] { view-transition-name: sweep-band !important; }
html[data-sweep] [data-sweep-kept] { view-transition-name: sweep-keep !important; }
@keyframes sweep-hold { from { opacity: 1; } to { opacity: 1; } }
html[data-sweep]::view-transition { pointer-events: none; }
html[data-sweep]::view-transition-group(*) { animation: sweep-hold 86400s linear both; }
html[data-sweep]::view-transition-image-pair(*) { isolation: auto; }
html[data-sweep]::view-transition-old(*),
html[data-sweep]::view-transition-new(*) { animation: none; mix-blend-mode: normal; opacity: 1; }
html[data-sweep]::view-transition-old(root) { z-index: 2; }
html[data-sweep]::view-transition-new(root) { z-index: 1; }
html[data-sweep]::view-transition-group(sweep-lean) { z-index: 2147483645; }
html[data-sweep]::view-transition-group(sweep-band) { z-index: 2147483646; }
html[data-sweep]::view-transition-group(sweep-keep) { z-index: 2147483647; }
html[data-sweep]::view-transition-old(sweep-lean),
html[data-sweep]::view-transition-old(sweep-band),
html[data-sweep]::view-transition-old(sweep-keep) { display: none; }
html[data-sweep]::view-transition-old(sweep-keep):only-child { display: block; }
`,Oo=200,Ra=["pointerdown","wheel","keydown"],Sr=`
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`,Tr=`
precision mediump float;
uniform vec2  uRes;
uniform float uTime;
uniform float uProgress;    // 0..1 along the travel
uniform float uAlpha;
uniform float uTight;
uniform vec2  uTravel;      // where the crest starts and ends, in screens from the side it leaves
uniform float uFrom;        // 0 top, 1 bottom, 2 left, 3 right, 4 a ring from uOrigin
uniform vec2  uOrigin;      // where the ring opens, in pixels from the top left corner
uniform float uEdge;        // how far in from the edges its colour is left, in pixels (0: none)
uniform float uWake;        // how long the wake behind the front is, in pixels (0: a crest)
uniform float uLine;        // how thick the pale line at the front is, in pixels
uniform float uDots;        // how many specks of light the wake carries, 0..1
uniform float uDpr;
uniform float uLinger;      // how far past an edge the front is when its colour has gone, in screens
uniform vec4  uUnder;       // what a ring comes out from under: its centre and half size, in pixels (no size: nothing)
uniform float uUnderR;      // its corner radius, in pixels
uniform float uUnderA;      // 0..1, how much of it is still kept clear of the band
uniform float uDusk;        // 0..1, how much the page away from uOrigin darkens (while it leans in)
uniform float uTones;       // how far the colours run across the band and along it
uniform float uStops;       // 1: four colours of its own, 0: the palette
uniform vec3  uC0;
uniform vec3  uC1;
uniform vec3  uC2;
uniform vec3  uC3;
uniform float uHue;
uniform float uBrightness;
uniform float uSwell;
uniform float uCurve;       // how far the ends trail the middle, in screen heights
uniform float uCenter;      // where the curve centres, 0..1 across
uniform vec3  uPalA;
uniform vec3  uPalB;
uniform vec3  uPalC;
uniform vec3  uPalD;

#define PI 3.14159265359

vec3 pal(float t) {
  if (uStops < 0.5) return uPalA + uPalB * cos(2.0 * PI * (uPalC * t + uPalD));
  // Four colours in a ring, each run into the next.
  float f = fract(t) * 4.0;
  float k = smoothstep(0.0, 1.0, fract(f));
  if (f < 1.0) return mix(uC0, uC1, k);
  if (f < 2.0) return mix(uC1, uC2, k);
  if (f < 3.0) return mix(uC2, uC3, k);
  return mix(uC3, uC0, k);
}

// The page under the band darkens a little while it leans in, least at the point it leans towards.
vec4 dusked(vec4 c) {
  if (uDusk <= 0.0) return c;
  vec2 at = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float near = exp(-distance(at, uOrigin) / (0.45 * min(uRes.x, uRes.y)));
  return vec4(c.rgb, c.a + (1.0 - c.a) * uDusk * (1.0 - near));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 s = vec2(uv.x, 1.0 - uv.y);   // from the top left corner
  // What a ring comes out from under is left clear: the band is drawn around it, not over it.
  float clear = 1.0;
  if (uUnder.z > 0.0) {
    vec2 q = abs(s * uRes - uUnder.xy) - uUnder.zw + uUnderR;
    float edge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uUnderR;
    clear = mix(1.0, smoothstep(-0.5 * uDpr, 0.5 * uDpr, edge), uUnderA);
  }
  float pos = uTravel.x + uProgress * (uTravel.y - uTravel.x);
  float cross = s.x;
  float unit = uRes.y;   // what d is measured in, in pixels
  float d;
  if (uFrom > 3.5) {
    // A ring: how far out from where it opened, in screen heights.
    d = distance(s * uRes, uOrigin) / uRes.y - pos;
  } else {
    // A band: away from the side it leaves, down the screen from the top.
    bool sideways = uFrom > 1.5;
    float axis = sideways ? s.x : s.y;
    if (sideways) cross = s.y;
    if (mod(uFrom, 2.0) > 0.5) axis = 1.0 - axis;
    float shape = sideways ? uRes.x / uRes.y : uRes.y / uRes.x;
    if (sideways) unit = uRes.x;

    // The ends trail the middle on a parabola.
    float c = (cross - uCenter) / 0.5;
    float cc = clamp(c, -1.0, 1.0);
    d = axis - pos + uCurve * cc * cc;
    // Measured square to the band, not along its travel: its slanted ends would come out thinner.
    // Past the end of the curve (a band centred on something near a side of the screen runs
    // straight from there on) the measure is let go over a quarter of the screen, not at once:
    // the band would change its width along a line.
    float bend = 2.0 * uCurve * cc / 0.5 * (1.0 - smoothstep(1.0, 1.5, abs(c))) * shape;
    d /= sqrt(1.0 + bend * bend);
  }
  if (uWake > 0.5 && uStops > 0.5) {
    // A front with a wake. From the front back: a pale line, the light colour, the vivid one,
    // then the deep one thinning out; ahead of it, a faint dark haze.
    float far = d * unit;
    vec2 at = s * uRes;
    float turn = uFrom > 3.5 ? atan(at.y - uOrigin.y, at.x - uOrigin.x) / (2.0 * PI) : cross;
    float uneven = 1.0 + uTones * (sin(turn * 2.0 * PI * 3.0 + uTime * 0.6) * 0.18 + sin(turn * 2.0 * PI * 7.0 - uTime * 0.4) * 0.08);
    float b = max(-far, 0.0) / (uWake * uneven);
    float a = max(far, 0.0) / (uWake * 0.3);
    vec3 wakeCol = b < 0.07 ? mix(uC3, uC2, b / 0.07) : b < 0.22 ? mix(uC2, uC1, (b - 0.07) / 0.15) : mix(uC1, uC0, clamp((b - 0.22) / 0.4, 0.0, 1.0));
    float wakeA = step(far, 0.0) * min(0.9 * exp(-b * 4.5) + 0.35 * (1.0 - smoothstep(0.35, 1.0, b)), 1.0);
    float hazeA = step(0.0, far) * 0.45 * exp(-a * a * 1.6);
    vec3 rgb = uC0 * 0.45 * hazeA + wakeCol * wakeA;
    float alpha = hazeA + wakeA;

    // Specks of light in the wake, each in a cell of its own, coming and going.
    vec2 cell = floor(at / (16.0 * uDpr));
    float h = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
    vec2 spot = (cell + 0.2 + 0.6 * vec2(fract(h * 17.0), fract(h * 71.0))) * 16.0 * uDpr;
    float speck = step(1.0 - uDots * 0.35, h) * (1.0 - smoothstep(0.5 * uDpr, 1.5 * uDpr, distance(at, spot)));
    speck *= (0.5 + 0.5 * sin(uTime * 3.0 + h * 40.0)) * step(far, 0.0) * (1.0 - smoothstep(0.1, 1.0, b));
    rgb = rgb * (1.0 - speck) + vec3(speck);
    alpha = alpha * (1.0 - speck) + speck;

    // The colour it leaves on the edges of the screen: pale as it arrives, then vivid, then deep, then gone.
    float behindIt = max(-d, 0.0);
    float inset = min(min(at.x, uRes.x - at.x), min(at.y, uRes.y - at.y)) / max(uEdge, 1.0);
    float age = clamp(behindIt / uLinger, 0.0, 1.0);
    vec3 rimCol = age < 0.12 ? mix(uC3, uC2, age / 0.12) : age < 0.4 ? mix(uC2, uC1, (age - 0.12) / 0.28) : mix(uC1, uC0, (age - 0.4) / 0.6);
    rimCol = mix(rimCol, uC0, clamp(inset * 0.6, 0.0, 1.0));
    float rimA = exp(-inset * inset) * smoothstep(0.0, 0.04, behindIt) * (1.0 - smoothstep(0.55, 1.0, age)) * step(0.5, uEdge);
    rgb = rgb * (1.0 - rimA) + rimCol * rimA;
    alpha = alpha * (1.0 - rimA) + rimA;

    // The line at the front, over all of it.
    float line = 0.85 * exp(-far * far / (uLine * uLine));
    rgb = rgb * (1.0 - line) + mix(uC3, vec3(1.0), 0.6) * line;
    alpha = alpha * (1.0 - line) + line;

    float k = min(uAlpha, 1.0);
    gl_FragColor = dusked(vec4(rgb * uBrightness * k, alpha * k) * clear);
    return;
  }

  float band = exp(-d * d * uTight);

  // The slope of the crest, as if it stood up from the page: the colours turn with it.
  float slope = -2.0 * d * uTight * band;
  vec3 N = normalize(vec3(0.0, -slope * 0.18, 1.0));

  // A short, faint wake behind the crest, and a halo while it is mid-screen.
  float behind = max(-d, 0.0);
  float trail = smoothstep(0.0, 0.08, behind) * (1.0 - smoothstep(0.12, 0.65, behind)) * 0.10;
  float halo = exp(-d * d * 2.5) * 0.05 * 4.0 * uProgress * (1.0 - uProgress);
  // The colour it leaves on the edges of the screen, where it has passed.
  vec2 px = s * uRes;
  float inset = min(min(px.x, uRes.x - px.x), min(px.y, uRes.y - px.y)) / max(uEdge, 1.0);
  float rim = exp(-inset * inset) * smoothstep(0.0, 0.12, behind) * step(0.5, uEdge);
  float intensity = clamp(max(band, trail) + halo * (1.0 - band) + rim, 0.0, 1.0);

  float ripple = sin(cross * 12.0 + uv.y * 3.0 + uTime * 0.40) * 0.015;
  float t = N.y * 0.08 + uv.y * 0.90 + cross * 0.16 + ripple + uHue + uTime * 0.04;
  // Several tones at once: the colours run across the band, front to back, and drift along it.
  float along = uFrom > 3.5 ? atan(s.y * uRes.y - uOrigin.y, s.x * uRes.x - uOrigin.x) / (2.0 * PI) : cross;
  t += uTones * (d * 2.4 + sin(along * 2.0 * PI * 2.0 + uTime * 0.30) * 0.14 + sin(along * 2.0 * PI * 5.0 - uTime * 0.22) * 0.06);
  // Neighbouring hues run into one another instead of standing in lanes (less so with tones on: they would run into one).
  float near = mix(0.18, 0.05, clamp(uTones, 0.0, 1.0));
  vec3 col = (pal(t) * 0.50 + pal(t - near) * 0.25 + pal(t + near) * 0.25) * uBrightness;

  vec3 H = normalize(normalize(vec3(0.35, 0.55, 0.9)) + vec3(0.0, 0.0, 1.0));
  float fresnel = pow(1.0 - clamp(N.z, 0.0, 1.0), 3.0);
  float spec = pow(clamp(dot(N, H), 0.0, 1.0), 80.0);

  // Weaker as it comes on and as it leaves the screen.
  float entry = mix(0.2, 1.0, 4.0 * uProgress * (1.0 - uProgress));
  float bodyA = intensity * uAlpha * entry;
  float high = band * uAlpha * entry * uSwell;
  vec3 emit = (col * fresnel * 0.55 + vec3(spec) * 1.1) * high;
  gl_FragColor = dusked(vec4(col * bodyA + emit, min(bodyA + (fresnel * 0.4 + spec * 0.9) * high, 1.0)) * clear);
}`;let Zt;function Er(){if(Zt!==void 0)return Zt;Zt=null;const t=document.createElement("canvas"),e=t.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0,depth:!1,stencil:!1});if(!e)return null;const o=(c,h)=>{const x=e.createShader(c);return x?(e.shaderSource(x,h),e.compileShader(x),x):null},i=o(e.VERTEX_SHADER,Sr),n=o(e.FRAGMENT_SHADER,Tr),s=e.createProgram();if(!i||!n||!s)return null;if(e.attachShader(s,i),e.attachShader(s,n),e.linkProgram(s),!e.getProgramParameter(s,e.LINK_STATUS))return console.warn("[sweep] the band shader failed to compile",e.getShaderInfoLog(n)),null;e.useProgram(s),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);const f=e.getAttribLocation(s,"a");e.enableVertexAttribArray(f),e.vertexAttribPointer(f,2,e.FLOAT,!1,0,0);const l={};for(const c of["uRes","uTime","uProgress","uAlpha","uTight","uTravel","uHue","uBrightness","uSwell","uCurve","uCenter","uFrom","uOrigin","uEdge","uWake","uLine","uDots","uDpr","uLinger","uUnder","uUnderR","uUnderA","uDusk","uTones","uStops","uC0","uC1","uC2","uC3","uPalA","uPalB","uPalC","uPalD"])l[c]=e.getUniformLocation(s,c);return t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-sweep-band",""),t.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0",t.addEventListener("webglcontextlost",()=>{t.remove(),Zt=void 0}),Wo(),Zt={canvas:t,gl:e,at:l,hue:Math.random()*.4,born:performance.now()},Zt}function Wo(){if(document.querySelector("style[data-sweep-css]"))return;const t=document.createElement("style");t.setAttribute("data-sweep-css",""),t.textContent=Mr,document.head.appendChild(t)}function ka(t){const e=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_ELEMENT);let o=e.nextNode();for(;o;){let i=!0;if(!t.has(o)&&!o.hasAttribute("data-glass-gather")&&!o.hasAttribute("data-sweep-band")){const n=getComputedStyle(o),s=n.getPropertyValue("view-transition-name");s&&s!=="none"&&(o.setAttribute("data-sweep-unnamed",""),t.add(o)),i=n.display!=="none"}o=i?e.nextNode():Rr(e)}}function Rr(t){do if(t.nextSibling())return t.currentNode;while(t.parentNode());return null}function Xo(t){for(const e of t)e.removeAttribute("data-sweep-unnamed");t.clear()}let ua;const kr=393*852,Ar=9e6,Cr={anticipation:0,pull:0,inhale:0,gatherGlow:0,gatherDots:0};function Fr(){if(ua!==void 0)return ua;ua=null;const t=document.createElement("canvas"),e=new br(t,{alpha:!0});if(!e.ok)return null;t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-sweep-band",""),t.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";const o=()=>{const n=document.createElement("canvas");return n.setAttribute("aria-hidden","true"),n.setAttribute("data-glass-skip",""),n.style.cssText="position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none",n},i={canvas:t,renderer:e,pictures:[o(),o()],cut:null};t.addEventListener("webglcontextlost",()=>{t.remove();for(const n of i.pictures)n.remove();ua=void 0}),Wo();try{const n=document.createElement("style");n.setAttribute("data-sweep-cut",""),document.head.appendChild(n);const s=n.sheet;s&&(s.insertRule("html[data-sweep]::view-transition-old(root) {}",0),s.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}",1),i.cut=[s.cssRules[0],s.cssRules[1]])}catch{}return ua=i,i}const Pr=t=>{const[e,o,i]=Ho(t);return[e*255,o*255,i*255]},Aa=(t,e,o)=>[t[0]+(e[0]-t[0])*o,t[1]+(e[1]-t[1])*o,t[2]+(e[2]-t[2])*o];function Br(t,e){if(t){const[i,n,s,f]=[0,1,2,3].map(l=>Pr(t[l%t.length]));return{colors:[n,s,i,f,n,Aa(s,f,.5),Aa(n,i,.5)],ahead:f,behind:i}}const o=i=>[0,1,2].map(n=>_(e.a[n]+e.b[n]*Math.cos(2*Math.PI*(e.c[n]*i+e.d[n])))*255);return{colors:[0,1,2,3,4,5,6].map(i=>o(i/7)),ahead:Aa(o(.2),[255,255,255],.45),behind:Aa(o(.7),[0,0,0],.3)}}let Nt=null;function Lr(t){if(!Nt){const s=document.createElement("canvas");s.width=s.height=1,Nt=s.getContext("2d",{willReadFrequently:!0})}if(!Nt)return!1;Nt.clearRect(0,0,1,1),Nt.fillStyle=t,Nt.fillRect(0,0,1,1);const[e,o,i]=Nt.getImageData(0,0,1,1).data,n=s=>(s/=255)<=.04045?s/12.92:Math.pow((s+.055)/1.055,2.4);return .2126*n(e)+.7152*n(o)+.0722*n(i)>.3}function Dr({point:t,keep:e,under:o,span:i,above:n,work:s,change:f,S:l,from:c,colors:h,taken:x,engine:m,w:b}){Ut=!0;const M=e instanceof HTMLElement?e:null,C=M?.contains(document.activeElement)?document.activeElement:null;M&&(M.inert=!0);const z=()=>{!M||!M.inert||(M.inert=!1,C?.isConnected&&document.activeElement===document.body&&C.focus({preventScroll:!0}))},{canvas:O,renderer:P,pictures:N}=b,w=document.documentElement,p=innerWidth,A=innerHeight,k=x?.lean.canvas.isConnected?x:null,G=!k;let U=k?k.lean:G?null:qo(t,i,e,n);const q=k?.gather??0,Z=k?.haze??0,ue=Yo(e,t,l.sink,q),Q=()=>l.beat>0?Jt(l.beat):void 0,ce=c==="center",me=ce?"center":c==="left"||c==="right"?"horizontal":"vertical",Y=c==="right",$=c==="top",K=_(Math.sqrt(p*A/kr),.6,2.2),ee=p/K,te=A/K,V=Jn(me),be=V;for(const[D,le]of Object.entries({...ce&&!G?Cr:null,...l.wave}))typeof le=="number"&&Number.isFinite(le)&&(be[D]=le);V.palette=Br(h,l.palette),V.cornerRadius=0,V.hairlineWidth/=Math.sqrt(K),V.particleSize/=Math.sqrt(K);const ve=Lr($a(document.body)),L=ve?Zn(V):V,ye=Bo(L),Ae=fr(L),Te={data:new Float32Array(Ae.length*3),count:0},H=No(),we={x:0,y:0,a:0},oe=ce&&o?.isConnected?o.getBoundingClientRect():null,je=Y?p-t.x:t.x,Ce=$?A-t.y:t.y;let fe;if(ce)fe=oe&&oe.width>0?{x:oe.left,y:oe.top,w:oe.width,h:oe.height}:{x:je-29*K,y:Ce-29*K,w:58*K,h:58*K};else if(me==="horizontal"){const D=A-48*K;fe={x:-20*K,y:(A-D)/2,w:40*K,h:D}}else{const D=p-48*K;fe={x:(p-D)/2,y:A-20*K,w:D,h:40*K}}const dt={x:fe.x/K,y:fe.y/K,w:fe.w/K,h:fe.h/K},ze=Math.min(2,devicePixelRatio||1,Math.sqrt(Ar/(p*A))),kt=Math.max(1,Math.round(p*ze)),Ge=Math.max(1,Math.round(A*ze)),ht=D=>D.hasAttribute("data-glass-skip")||D===e,nt=(D,le)=>{const ne=N[D];ne.isConnected||document.body.appendChild(ne),(ne.width!==kt||ne.height!==Ge)&&(ne.width=kt,ne.height=Ge);const re=ne.getContext("2d");return re?(re.setTransform(Y?-ze:ze,0,0,$?-ze:ze,Y?kt:0,$?Ge:0),re.globalAlpha=1,re.fillStyle=$a(document.body),re.fillRect(0,0,p,A),Eo(re,document.body,{origin:{left:0,top:0},region:{left:0,top:0,right:p,bottom:A},skip:ht}),P.setScreen(ne,ee,te,L.blur,le),!0):!1};O.width=kt,O.height=Ge,O.style.width=`${p}px`,O.style.height=`${A}px`,O.style.transform=Y||$?`scale(${Y?-1:1}, ${$?-1:1})`:"",P.clear();const E=(D=0,le=0)=>{const ne=H.radius-Sa;if(ne<=0)return"none";const re=[],ae=(Se,lt)=>re.push(`${(Se-D).toFixed(1)}px ${(lt-le).toFixed(1)}px`);for(const[Se,lt]of[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]])ae(Se*p,lt*A);const ie=Math.cos(H.tilt),pe=Math.sin(H.tilt);for(let Se=0;Se<=56;Se++){const lt=Se/56*Math.PI*2,Ot=((Math.cos(lt)>=0?H.spine:-H.spine)+ne*Math.cos(lt))/H.squash,Ft=ne*Math.sin(lt),Wt=(H.ox+ie*Ot-pe*Ft)*K,vt=(H.oy+pe*Ot+ie*Ft)*K;ae(Y?p-Wt:Wt,$?A-vt:vt)}return`polygon(evenodd, ${re.join(", ")})`},zt=Sa+L.swell+12;let Fe="waiting";const ea=performance.now();let Ze=0,rt=0,xt=0,mt=1,Qe={gather:q,haze:Z},it=!1,qe=null,et=null;const ge=new Set,xe=()=>{for(const D of b.cut??[])D.style.clipPath=""},Ie=()=>{const D=!!qe&&!H.hasCleared;qe?.skipTransition(),U?.end(),U=null,z(),D&&it&&(it=!1,nt(1,"content"))},At=D=>{Ie(),D instanceof PointerEvent&&D.isPrimary&&D.button===0&&$o(D)},Oe=()=>{qe=null,et?.cancel(),et=null,xe();for(const D of Ra)removeEventListener(D,At,!0);w.removeAttribute("data-sweep"),Xo(ge),e?.removeAttribute("data-sweep-kept"),Fe==="run"&&Ie()},It=()=>{xt=performance.now(),mt=Qe.gather,Fe="run"},Ct=D=>D.catch(()=>{}).then(()=>{Ie(),it=!1,nt(0,"content"),requestAnimationFrame(It)}),j=()=>{Fe="turn",U?.still(),nt(0,"content"),document.body.appendChild(O),ka(ge),w.setAttribute("data-sweep",""),oe&&e?.setAttribute("data-sweep-kept","");let D=Promise.resolve(),le=!1;const ne=document.startViewTransition(async()=>{D=Promise.resolve().then(f),le=!await Promise.race([D.then(()=>!0,()=>!0),Jt(Oo).then(()=>!1)]),le||(it=nt(1,"revealed"),ka(ge))});qe=ne,ne.finished.catch(()=>{}).then(Oe),ne.ready.then(()=>{if(le){ne.skipTransition(),Ct(D);return}if(oe)try{et=w.animate({opacity:[1,0]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"}),et.pause()}catch{}for(const re of Ra)addEventListener(re,At,{capture:!0,passive:!0});It()},()=>{Ct(D)})},Me=()=>{U?.end(),U=null,ue.end(),qe?.skipTransition(),xe(),P.lost||P.clear(),O.remove(),Ut=!1,z()};Promise.all([s,Jt(G?0:l.gather)]).then(Q).then(()=>{Ze=performance.now(),rt=Qe.gather,Fe="snap"},Me);const Ue=oe?Math.max(...[oe.left,oe.right].flatMap(D=>[oe.top,oe.bottom].map(le=>Math.hypot(D-(oe.left+oe.width/2),le-(oe.top+oe.height/2))))):0;return m.drive(()=>{if(!Ut)return!1;const D=performance.now();let{gather:le,haze:ne}=Qe;if(G&&Fe==="snap")return j(),!0;if(G&&Fe==="waiting")return!0;if(Fe==="waiting"||Fe==="snap"){const re=_((D-ea)/(l.gather+l.beat));if(le=q+Math.max(0,l.hold-q)*ut(re)*re,ne=Z,Fe==="snap"){const ae=Math.max(l.strike,rt),ie=ae>0?l.snap*(1-rt/ae):0,pe=ie>0?_((D-Ze)/ie):1;if(le=rt+(ae-rt)*Go(pe),ne=Z+(1-Z)*ut(pe),pe>=1)return Qe={gather:le,haze:ne},U?.lean(le,ne),ue.to(le),j(),!0}}else if(Fe==="run"){if(P.lost)return Me(),!1;const re=D-xt,ae=_(re/(ye*1e3)),ie=Math.max(0,1-Math.max(0,re-L.anticipation*1e3)/Math.max(1,l.letGo))**2;if(le=mt*ie,ne=Math.min(1,mt)*ie,ae>=1)return Me(),!1;if(sr(ae,dt,ee,te,L,null,H),qe){if(H.hasCleared)Ie();else if(b.cut){b.cut[0].style.clipPath=E();const Se=U?.canvas.getBoundingClientRect();b.cut[1].style.clipPath=Se?E(Se.left,Se.top):""}et&&(et.currentTime=ut(_((H.radius*K-Ue-24)/(.3*A)))*1e3)}let pe=0;for(const Se of Ae)dr(Se,H,dt,L,we),!(we.a<=.002)&&(Te.data[pe*3]=we.x,Te.data[pe*3+1]=we.y,Te.data[pe*3+2]=Math.floor(Se.size*10)+Math.min(we.a,.999),pe++);Te.count=pe,P.setSize(ee,te),P.setBlur(L.blur),P.render(H,L,cr(ae*ye,ee,te,0,L.rimPulse),Te,{floor:0,gain:1,round:!0,same:!it,light:ve,release:it?zt:0})}return Qe={gather:le,haze:ne},U?.lean(le,ne),ue.to(le),!0}),!0}const ut=t=>t*t*(3-2*t),Go=t=>1-(1-t)**3,Ho=t=>{const e=t.replace("#",""),o=parseInt(e.length===3?e.replace(/./g,"$&$&"):e,16)||0;return[(o>>16)/255,(o>>8&255)/255,(o&255)/255]},Jt=t=>new Promise(e=>setTimeout(e,t));function $o(t){const e=n=>{if(i(),n.target!==document.documentElement)return;const s=document.elementFromPoint(t.clientX,t.clientY);!(s instanceof HTMLElement)||s===document.documentElement||(n.stopImmediatePropagation(),s.closest("a[href], button, input, select, textarea, summary, [tabindex]")?.focus({preventScroll:!0}),s.click())},o=setTimeout(()=>i(),1500),i=()=>{clearTimeout(o),removeEventListener("click",e,!0)};addEventListener("click",e,!0)}function _r({zone:t,along:e,lag:o,center:i,sideways:n,far:s}){const c=o+t,h=Math.ceil((c+t+1.5*e)/4),x=h*4,m=document.createElement("canvas");m.width=n?h:96,m.height=n?96:h;const b=m.getContext("2d");if(!b)return null;const M=b.createImageData(m.width,m.height);for(let O=0;O<96;O++){const P=_(((O+.5)/96-i)/.5,-1,1),N=c-o*P*P;for(let w=0;w<h;w++){const p=_(((w+.5)*4-N+t)/(2*t)),A=s?h-1-w:w;M.data[(n?O*m.width+A:A*m.width+O)*4+3]=Math.round(255*p*p*(3-2*p))}}b.putImageData(M,0,0);const C=m.toDataURL("image/png"),z=new Image;return z.src=C,z.decode?.().catch(()=>{}),{url:C,length:x,crest:c,read:z}}let Ut=!1;const Nr=()=>typeof document<"u"&&!document.hidden&&typeof document.startViewTransition=="function"&&!matchMedia("(prefers-reduced-motion: reduce)").matches,qo=(t,e,o,i)=>Vn(t,{span:e??Math.min(innerWidth,innerHeight),keep:o,soft:Ur(o),above:i,skip:o&&(n=>n===o)}),Ur=t=>{if(!t?.hasAttribute("data-sweep-keep"))return 0;const e=getComputedStyle(t);return Math.max(0,Math.min(parseFloat(e.paddingTop),parseFloat(e.paddingRight),parseFloat(e.paddingBottom),parseFloat(e.paddingLeft))||0)};function Yo(t,e,o,i){const n=o>0&&t instanceof HTMLElement?t:null;if(!n)return{to:l=>{},end:()=>{}};const s=n.getBoundingClientRect(),f={origin:n.style.transformOrigin,transform:n.style.transform};return n.style.transformOrigin=`${e.x-s.left}px ${e.y-s.top}px`,{to:l=>{n.style.transform=`scale(${(1/(1+o*Ke.pull*Math.max(0,l-i))).toFixed(4)})`},end:()=>{n.style.transformOrigin=f.origin,n.style.transform=f.transform}}}let Ko=null;function Za({at:t,keep:e,under:o=e,span:i,above:n,tune:s,work:f,change:l,...c}){const h={...Io,...s},x=c.from??h.from,m=c.colors!==void 0?c.colors:h.colors,b=Ko;Ko=null;const M=Nr()&&!Ut?qa():null,C=M&&h.look==="wave"?Fr():null;if(M&&C)return Dr({point:t,keep:e,under:o,span:i,above:n,work:f,change:l,S:h,from:x,colors:m?.length?m:null,taken:b,engine:M,w:C});const z=M&&Er();if(!M||!z)return b?.lean.end(),!1;Ut=!0;const O=e instanceof HTMLElement?e:null,P=O?.contains(document.activeElement)?document.activeElement:null;O&&(O.inert=!0);const{canvas:N,gl:w,at:p}=z,A=document.documentElement,k=innerWidth,G=innerHeight,U=Math.min(2,devicePixelRatio||1),q=b?.lean.canvas.isConnected?b:null;let Z=q?q.lean:qo(t,i,e,n);const ue=q?.gather??0,Q=q?.haze??0,ce=Yo(e,t,h.sink,ue),me=()=>h.beat>0?Jt(h.beat):void 0,Y=m?.length?m:null,$=x==="center",K=x==="left"||x==="right",ee=x==="bottom"||x==="right",te=h.wake>0&&!!Y,V=Math.max(.2,h.linger),be=te?V:Math.max(.2,Math.sqrt(4.6/h.tight)),ve=Math.hypot(Math.max(t.x,k-t.x),Math.max(t.y,G-t.y))/G,L=$?{start:0,end:ve+be}:{start:-.2,end:1+be+h.curve},ye=_(K?t.y/G:t.x/k),Ae=(j,Me)=>{const Ue=ee?1-Me:Me;return K?[Ue*k,j*G]:[j*k,Ue*G]},Te=(j,Me=0,Ue=0)=>{const D=L.start+(L.end-L.start)*j,le=[],ne=(re,ae)=>le.push(`${(re-Me).toFixed(1)}px ${(ae-Ue).toFixed(1)}px`);if($){const re=[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]];for(const[ae,ie]of re)ne(ae*k,ie*G);for(let ae=0;ae<=48;ae++){const ie=ae/48*Math.PI*2;ne(t.x+Math.cos(ie)*D*G,t.y+Math.sin(ie)*D*G)}return`polygon(evenodd, ${le.join(", ")})`}for(let re=0;re<=32;re++){const ae=-.02+1.04*re/32,ie=_((ae-ye)/.5,-1,1);ne(...Ae(ae,D-h.curve*ie*ie))}return ne(...Ae(1.02,D+3)),ne(...Ae(-.02,D+3)),`polygon(${le.join(", ")})`},H=K?k:G,we=$?0:Math.max(0,h.soft)*.5*H/Math.sqrt(h.tight),oe=we>0?_r({zone:we,along:H,lag:h.curve*H,center:ye,sideways:K,far:ee}):null,je=(($?ve:1+h.curve+we/H)-L.start)/(L.end-L.start);N.width=Math.round(k*U),N.height=Math.round(G*U),N.style.width=`${k}px`,N.style.height=`${G}px`,w.viewport(0,0,N.width,N.height),w.uniform2f(p.uRes,N.width,N.height),w.uniform1f(p.uTight,h.tight),w.uniform2f(p.uTravel,L.start,L.end),w.uniform1f(p.uHue,z.hue),w.uniform1f(p.uBrightness,A.getAttribute("data-theme")==="dark"?h.dim:h.brightness),w.uniform1f(p.uSwell,h.swell),w.uniform1f(p.uCurve,h.curve),w.uniform1f(p.uCenter,ye),w.uniform1f(p.uFrom,yr.indexOf(x)),w.uniform2f(p.uOrigin,t.x*U,t.y*U),w.uniform1f(p.uEdge,h.edge*U),w.uniform1f(p.uTones,h.tones),w.uniform1f(p.uWake,h.wake*U),w.uniform1f(p.uLine,Math.max(.5,h.line)*U),w.uniform1f(p.uDots,h.dots),w.uniform1f(p.uDpr,U),w.uniform1f(p.uLinger,V);const Ce=$&&o?o.getBoundingClientRect():null,fe=()=>{const j=o?.isConnected?o.getBoundingClientRect():null;if(!o||!j||j.width<=0)return;const Me=Math.min(j.width/2,j.height/2,parseFloat(getComputedStyle(o).borderTopLeftRadius)||0);w.uniform4f(p.uUnder,(j.left+j.width/2)*U,(j.top+j.height/2)*U,j.width/2*U,j.height/2*U),w.uniform1f(p.uUnderR,Me*U)};w.uniform4f(p.uUnder,0,0,0,0),Ce&&fe();const dt=Ce?Math.max(Math.hypot(Ce.left-t.x,Ce.top-t.y),Math.hypot(Ce.right-t.x,Ce.top-t.y),Math.hypot(Ce.left-t.x,Ce.bottom-t.y),Math.hypot(Ce.right-t.x,Ce.bottom-t.y)):0,ze=[(dt+24)/(L.end*G),(dt+24)/(L.end*G)+.3/L.end].map(j=>_(j,0,.98)),kt=j=>1-ut(_((j-ze[0])/Math.max(.001,ze[1]-ze[0])));if(w.uniform1f(p.uStops,Y?1:0),Y)for(let j=0;j<4;j++)w.uniform3f(p[`uC${j}`],...Ho(Y[j%Y.length]));const{a:Ge,b:ht,c:nt,d:E}=h.palette;w.uniform3f(p.uPalA,Ge[0],Ge[1],Ge[2]),w.uniform3f(p.uPalB,ht[0],ht[1],ht[2]),w.uniform3f(p.uPalC,nt[0],nt[1],nt[2]),w.uniform3f(p.uPalD,E[0],E[1],E[2]),w.clearColor(0,0,0,0),w.clear(w.COLOR_BUFFER_BIT),document.body.appendChild(N);const zt=h.hold>=h.strike;let Fe="waiting";const ea=performance.now();let Ze=0,rt=0,xt=0,mt=1,Qe=1,it={gather:ue,haze:Q,progress:0,strength:0},qe=null,et=[];const ge=new Set,xe=()=>{qe?.skipTransition(),Z?.end(),Z=null},Ie=j=>{xe(),j instanceof PointerEvent&&j.isPrimary&&j.button===0&&$o(j)},At=()=>{qe=null;for(const j of et)j.cancel();et=[];for(const j of Ra)removeEventListener(j,Ie,!0);A.removeAttribute("data-sweep"),Xo(ge),e?.removeAttribute("data-sweep-kept"),Fe==="run"&&xe()},Oe=()=>{xt=performance.now(),mt=it.strength,Qe=it.gather,Fe="run"},It=()=>{Fe="turn",Z?.still(),ka(ge),A.setAttribute("data-sweep",""),Ce&&e?.setAttribute("data-sweep-kept","");let j=Promise.resolve(),Me=!1;const Ue=document.startViewTransition(async()=>{j=Promise.resolve().then(l),Me=!await Promise.race([j.then(()=>!0,()=>!0),Jt(Oo).then(()=>!1)]),Me||ka(ge)});qe=Ue,Ue.finished.catch(()=>{}).then(At),Ue.ready.then(()=>{if(Me){Ue.skipTransition(),j.catch(()=>{}).then(()=>{xe(),requestAnimationFrame(Oe)});return}const D=(ae,ie=0,pe=0)=>{try{const Se=A.animate({clipPath:[Te(0,ie,pe),Te(1,ie,pe)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:ae});Se.pause(),et.push(Se)}catch{}},le=(ae,ie=0,pe=0)=>{if(!oe)return!1;try{const Se=Wt=>{const vt=(L.start+(L.end-L.start)*Wt)*H-oe.crest,ha=ee?H-vt-oe.length:vt;return K?`${(ha-ie).toFixed(1)}px ${-pe}px`:`${-ie}px ${(ha-pe).toFixed(1)}px`},lt=K?`${oe.length}px ${G}px`:`${k}px ${oe.length}px`,Ot=`url("${oe.url}")`,Ft=A.animate({maskImage:[Ot,Ot],maskSize:[lt,lt],maskRepeat:["no-repeat","no-repeat"],maskPosition:[Se(0),Se(1)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:ae});return Ft.pause(),et.push(Ft),!0}catch{return!1}},ne=(ae,ie=0,pe=0)=>{le(ae,ie,pe)||D(ae,ie,pe)};ne("::view-transition-old(root)");const re=Z?.canvas.getBoundingClientRect();if(re&&ne("::view-transition-new(sweep-lean)",re.left,re.top),Ce)try{const ae=A.animate({opacity:[1,1,0,0],offset:[0,ze[0],ze[1],1]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"});ae.pause(),et.push(ae)}catch{}for(const ae of Ra)addEventListener(ae,Ie,{capture:!0,passive:!0});Oe()},()=>j.catch(()=>{}).then(()=>{xe(),Oe()}))},Ct=()=>{Z?.end(),Z=null,ce.end(),qe?.skipTransition(),N.remove(),Ut=!1,O&&(O.inert=!1,P?.isConnected&&document.activeElement===document.body&&P.focus({preventScroll:!0}))};return Promise.all([f,Jt(h.gather)]).then(me).then(()=>{Ze=performance.now(),rt=it.gather,Fe="snap"},Ct),M.drive(()=>{if(!Ut)return!1;const j=performance.now();let{gather:Me,haze:Ue,progress:D,strength:le}=it,ne={along:0,ring:0};if(Fe==="waiting"||Fe==="snap"){const re=_((j-ea)/(h.gather+h.beat));if(Me=ue+Math.max(0,h.hold-ue)*ut(re)*re,Ue=zt?Math.max(Q,Math.min(1,Me)):Q,le=(zt?1:.55)*ut(re),D=h.peek*ut(re),Fe==="snap"){const ae=Math.max(h.strike,rt),ie=ae>0?h.snap*(1-rt/ae):0,pe=ie>0?_((j-Ze)/ie):1;Me=rt+(ae-rt)*Go(pe),Ue=Q+(1-Q)*ut(pe),le=Math.max(le,ut(pe)),pe>=1&&It()}}else if(Fe==="run"){const re=j-xt,ae=_(re/h.run),ie=Math.max(0,1-re/h.release)**2;Me=Qe*ie,Ue=Math.min(1,Qe)*ie;const pe=h.rippleRun>0?_(re/h.rippleRun):1;ne={along:Ke.peek+(1-Ke.peek)*(1-(1-pe)**2.4),ring:h.ripple*(1-pe)**1.2*ut(_(re/h.ramp))},D=h.peek+(1-h.peek)*(1-(1-ae)**2.4),le=(te?1-ut(_((ae-.7)/.3)):(1-ae)**1.2)*(mt+(1-mt)*ut(_(re/h.ramp)));for(const Se of et)Se.currentTime=_(D)*1e3;if(qe&&D>=je&&xe(),ae>=1)return Ct(),!1}return it={gather:Me,haze:Ue,progress:D,strength:le},Z?.lean(Me,Ue),ce.to(Me),Z?.ripple(ne.along,ne.ring),w.uniform1f(p.uTime,(j-z.born)/1e3),w.uniform1f(p.uProgress,D),w.uniform1f(p.uAlpha,_(le*h.alpha,0,1.5)),w.uniform1f(p.uUnderA,Fe==="run"?kt(D):1),w.uniform1f(p.uDusk,_(h.dusk)*_(Me)),Ce&&fe(),w.clear(w.COLOR_BUFFER_BIT),w.drawArrays(w.TRIANGLE_STRIP,0,4),!0}),!0}function Ja(t,e=Io.from){const o=t.getBoundingClientRect(),i=e==="center"&&t.matches('[role="slider"]'),n={x:i?o.right-o.height/2:o.left+o.width/2,y:o.top+o.height/2};let s=0;for(const x of document.querySelectorAll("[data-sweep-above]"))s=Math.max(s,x.getBoundingClientRect().bottom);const f=s<n.y?s:0,l=e==="top"?{x:n.x,y:f}:e==="bottom"?{x:n.x,y:innerHeight}:e==="left"?{x:0,y:n.y}:e==="right"?{x:innerWidth,y:n.y}:n,c=e==="center"&&s<n.y?(n.y-s)/Ke.reach:1/0,h=i&&t.querySelector('[data-glass-slide="disc"]')||t;return{at:l,keep:t.closest("[data-sweep-keep]")??t,under:h,span:Math.min(innerWidth,innerHeight,c),above:f,from:e}}const Qa=["#0a0a0d","#26262c","#5d5d66","#c9c8c4"],Vo=document.getElementById("f"),eo=document.getElementById("pw"),Qt=document.getElementById("go"),ot=document.getElementById("msg"),zr=[...Array.from(document.head.children),...Array.from(document.body.children)].filter(t=>!/lock\.js/.test(t.getAttribute("src")||""));let to="";async function jo(){try{for(let i=0;i<40&&!navigator.serviceWorker.controller;i++)await new Promise(n=>setTimeout(n,50));const t=await(await fetch(location.href,{cache:"no-store"})).text();if(t.includes('id="pw"'))return;const e=new DOMParser().parseFromString(t,"text/html"),o=Array.from(e.querySelectorAll('link[rel="stylesheet"][href], script[src]')).map(i=>i.getAttribute("href")||i.getAttribute("src"));await Promise.race([Promise.all(o.map(i=>fetch(i).then(n=>n.arrayBuffer()).catch(()=>null))),new Promise(i=>setTimeout(i,15e3))]),to=t}catch(t){console.error("[lock] could not prepare the page",t)}}async function Zo(){if(!to){console.warn("[lock] no page to swap in, reloading"),location.reload();return}try{await Ir(to)}catch(t){console.error("[lock] page swap failed",t),location.reload()}}async function Ir(t){const e=new DOMParser().parseFromString(t,"text/html");window.__gateStop?.();const o=[],i=(s,f)=>{Array.from(s.childNodes).forEach(l=>{if(l instanceof HTMLScriptElement){const c=document.createElement("script");Array.from(l.attributes).forEach(x=>c.setAttribute(x.name,x.value)),c.textContent=l.textContent,c.async=!1;const h=document.createComment("s");f.appendChild(h),o.push({el:c,mark:h})}else f.appendChild(document.importNode(l,!0))})};zr.forEach(s=>{s.isConnected&&s.tagName!=="META"&&s.remove()}),document.title=e.title,document.documentElement.className=e.documentElement.className,document.body.className=e.body.className,document.body.removeAttribute("style"),i(e.head,document.head),i(e.body,document.body);const n=Array.from(document.querySelectorAll('link[rel="stylesheet"]'));await Promise.race([Promise.all(n.map(s=>s.sheet?0:new Promise(f=>{s.onload=s.onerror=()=>f(0)}))),new Promise(s=>setTimeout(s,2500))]),(async()=>{for(const{el:s,mark:f}of o)await new Promise(l=>{s.src&&(s.onload=s.onerror=()=>l(null),setTimeout(()=>l(null),2e4)),f.replaceWith(s),s.src||l(null)})})()}const Jo=()=>{if(!Qt){location.replace(location.href);return}const t=document.createElement("iframe");t.title="Portfolio",t.style.cssText="position:fixed;inset:0;width:100%;height:100%;border:0;visibility:hidden;z-index:2147483000;background:#ecece9";const e=new Promise(n=>{t.onload=()=>n(!0),setTimeout(()=>n(!1),8e3)});t.src=location.href,document.body.appendChild(t);const o=async()=>{try{if(t.contentDocument?.getElementById("pw")){t.remove(),location.replace(location.href);return}}catch{}window.__gateStop?.(),t.style.visibility="visible"};let i=!1;try{i=Za({...Ja(Qt,"center"),from:"center",colors:Qa,tune:{gather:250},work:e,change:o})}catch(n){console.error("[lock] sweep failed",n)}i||e.then(()=>o())};window.__sweepOpenFrame=async()=>{for(let e=0;e<20&&!navigator.serviceWorker.controller;e++)await new Promise(o=>setTimeout(o,50));if(console.info("[lock] hard refresh, controlled:",!!navigator.serviceWorker.controller),!navigator.serviceWorker.controller||!Qt)return Jo();let t=!1;try{t=Za({...Ja(Qt,"center"),from:"center",colors:Qa,tune:{gather:250},work:jo(),change:Zo})}catch(e){console.error("[lock] sweep failed",e)}t||location.replace(location.href)};let Ca=!1;Vo&&eo&&Qt&&window.__unlock&&Vo.addEventListener("submit",async t=>{if(t.preventDefault(),t.stopImmediatePropagation(),Ca)return;Ca=!0,ot&&(ot.style.color="#a3a29d",ot.textContent="Checking…");let e=!1;try{e=await window.__unlock(eo.value)}catch(n){console.error("[lock] unlock failed",n),ot&&(ot.style.color="#ff8a6b",ot.textContent="Could not unlock: "+String(n?.message||n)),Ca=!1;return}if(!e){ot&&(ot.style.color="#ff8a6b",ot.textContent="Wrong password, try again."),eo.select(),Ca=!1;return}ot&&(ot.textContent="");for(let n=0;n<12&&!navigator.serviceWorker.controller;n++)await new Promise(s=>setTimeout(s,50));if(console.info("[lock] controlled:",!!navigator.serviceWorker.controller),!navigator.serviceWorker.controller){Jo();return}let o=!1,i="";try{o=Za({...Ja(Qt,"center"),from:"center",colors:Qa,tune:{gather:250},work:jo(),change:Zo})}catch(n){i=String(n?.message||n),console.error("[lock] sweep failed",n)}console.info("[lock] sweep played:",o),o||(ot&&(ot.style.color="#a3a29d",ot.textContent="Opening… (no animation: "+(i||"not supported by this browser")+")"),setTimeout(()=>location.reload(),1500))},!0)})();
