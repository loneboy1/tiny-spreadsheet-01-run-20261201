import{readdirSync,readFileSync,writeFileSync,mkdirSync}from'node:fs';
const I='/input',O='/output';
const V='#VALUE!',R='#REF!',P='#NAME?',M='#NUM!',Z='#DIV/0!';
function cl(s){let n=0;for(const c of s)n=n*26+(c.charCodeAt(0)|32)-96;return n}
function sr(y,m,d){if(y===1900&&(m===2&&d===29||m===3&&d<=0))return 60+(m===3?d:0);const a=Date.UTC(y,m-1,d)/864e5+25568;return a+(a>=60?1:0)}
function us(s){const q=new Date((s-25568-(s>=61))*864e5);return s===0?[1900,1,0]:s===60?[1900,2,29]:[q.getUTCFullYear(),q.getUTCMonth()+1,q.getUTCDate()]}
function ft(n){return''+ +n.toPrecision(15)}
function nu(v){if(v===null)return 0;if(typeof v==='number')return v;if(typeof v==='boolean')return v?1:0;let t=v.trim(),p=t.endsWith('%');if(p)t=t.slice(0,-1);if(t===''||isNaN(t))throw V;const n=+t;return p?n/100:n}
function tx(v){if(v===null)return'';if(v&&v.g)throw V;if(typeof v==='number')return ft(v);if(typeof v==='boolean')return v?'TRUE':'FALSE';return v}
function cp(a,b){if((a&&a.g)||(b&&b.g))throw V;const z=(x,y)=>x===null?(typeof y==='string'?'':typeof y==='boolean'?false:0):x;a=z(a,b);b=z(b,a);const Q={number:0,string:1,boolean:2},x=Q[typeof a],y=Q[typeof b];if(x!==y)return x<y?-1:1;if(x===0)return a<b?-1:a>b?1:0;if(x===1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0}return a===b?0:a?1:-1}
function tb(v){if(v===null)return false;if(typeof v==='boolean')return v;if(typeof v==='number')return v!==0;throw V}
let cs={};
function ek(k){const c=cs[k];if(typeof c!=='object')return c??null;if(c.s===2){if(c.e)throw c.e;return c.v}if(c.s===1)throw'#CIRC!';c.s=1;try{return c.v=ef(c.f)}catch(x){c.e=typeof x==='string'?x:V;throw c.e}finally{c.s=2}}
function gc(g,r,c){return g.one!==undefined?g.one:ek((g.c1+c)+','+(g.r1+r))}
function ar(v){return v&&v.g?v:{one:v,nr:1,nc:1}}
function fl(x,v){if(!x.g)return[v];let a=[];for(let r=0;r<v.nr;r++)for(let c=0;c<v.nc;c++)a.push(gc(v,r,c));return a}
function fd(lk,g,md,n){let b=-1;for(let i=0;i<g.nr*n;i++){const c=cp(lk,gc(g,(i/n)|0,i%n));if(md===0){if(c===0)return i}else if(md===1?c>=0:c<=0)b=i}return b}
let s='',j=0;
function ws(){while(s[j]===' '||s[j]==='\t')j++}
function ef(f){s=f;j=0;const t=ps(0);ws();if(j<s.length)throw V;return t()}
const OP={'<':1,'>':1,'=':1,'<=':1,'>=':1,'<>':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function ps(m){ws();let l;const c=s[j];if(c==='-'){j++;const f=ps(6);l=()=>-nu(f())}else l=pr();for(;;){ws();if(s[j]!=='%')break;j++;const a=l;l=()=>nu(a())/100}for(;;){ws();let o=s.slice(j,j+2),p2=OP[o]??OP[o=s[j]];if(p2===undefined||p2<m)break;j+=o.length;const r=ps(o==='^'?p2:p2+1),a=l;l=bn(o,a,r)}return l}
function bn(o,a,r){if(o==='&')return()=>tx(a())+tx(r());if(o==='+'||o==='-')return()=>nu(a())+(o==='+'?1:-1)*nu(r());if(o==='*')return()=>nu(a())*nu(r());if(o==='/')return()=>nu(a())/(nu(r())||(()=>{throw Z})());if(o==='^')return()=>{const x=nu(a()),y=nu(r());if(x===0&&y<0)throw Z;const v=x**y;if(!isFinite(v))throw M;return v};return()=>{const c=cp(a(),r());return{'=':c===0,'<>':c!==0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}}
function rc(){const m=/^\$?([A-Za-z]{1,3})\$?(\d+)/.exec(s.slice(j));if(!m||+m[2]===0)throw R;j+=m[0].length;return{col:cl(m[1]),row:+m[2]}}
const W=/[A-Za-z0-9_$]/;
function pr(){ws();const c=s[j];if(c==='('){j++;const f=ps(0);ws();if(s[j]!==')')throw V;j++;return f}if(c==='"'){const m=/^"((?:""|[^"])*)"/.exec(s.slice(j));j+=m[0].length;const t=m[1].replace(/""/g,'"');return()=>t}if(c>='0'&&c<='9'||c==='.'){const m=/^(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?/.exec(s.slice(j));j+=m[0].length;return()=>+m[0]}if(c&&W.test(c)){let t='';while(j<s.length&&W.test(s[j]))t+=s[j++];ws();if(s[j]==='('){if(!/^(IF|SUM|AVERAGE|MIN|MAX|COUNT|VLOOKUP|INDEX|MATCH|CONCAT|LEFT|RIGHT|LEN|DATE|YEAR|MONTH|DAY)$/i.test(t))throw P;const nm=t.toUpperCase();j++;const A=[];ws();if(s[j]!==')'){for(;;){A.push(ps(0));ws();if(s[j]===',')j++;else break}}ws();if(s[j]!==')')throw V;j++;return()=>cf(nm,A)}let a;const m=/^\$?([A-Za-z]{1,3})\$?(\d+)$/.exec(t);if(!m){const u=t.toUpperCase();if(' TRUE FALSE '.includes(' '+u+' '))return()=>u==='TRUE';throw P}a={col:cl(m[1]),row:+m[2]};if(a.row===0)throw R;ws();if(s[j]===':'){j++;ws();const b=rc(),r1=Math.min(a.row,b.row),r2=Math.max(a.row,b.row),c1=Math.min(a.col,b.col),c2=Math.max(a.col,b.col),f=()=>({g:1,r1,r2,c1,c2,nr:r2-r1+1,nc:c2-c1+1});f.g=1;return f}const f=()=>ek(a.col+','+a.row);f.r=1;return f}throw V}
function cf(nm,Q){const N0=i=>nu(Q[i]())|0,ac=(a,b)=>{if(Q.length<a||Q.length>b)throw V};
if(nm==='IF'){ac(2,3);return tb(Q[0]())?Q[1]():Q.length===3?Q[2]():false}
if(nm==='SUM'||nm==='AVERAGE'||nm==='MIN'||nm==='MAX'||nm==='COUNT'){let a=[];for(const x of Q){const v=x();for(const y of fl(x,v)){if(x.g||x.r){if(typeof y==='number')a.push(y)}else if(y!==null){if(nm==='COUNT'){if(typeof y==='number'||typeof y==='boolean')a.push(1)}else a.push(nu(y))}}}if(nm==='SUM')return a.reduce((p,q)=>p+q,0);if(nm==='COUNT')return a.length;if(!a.length){if(nm==='AVERAGE')throw Z;return 0}if(nm==='AVERAGE')return a.reduce((p,q)=>p+q,0)/a.length;return nm==='MIN'?Math.min(...a):Math.max(...a)}
if(nm==='VLOOKUP'){ac(3,4);const lk=Q[0](),g=ar(Q[1]()),col=N0(2),ap=Q.length===4?tb(Q[3]()):true;if(col<1)throw V;if(col>g.nc)throw R;const r=fd(lk,g,ap?1:0,1);if(r<0)throw'#N/A';const v=gc(g,r,col-1);return v===null?0:v}
if(nm==='MATCH'){ac(2,3);const lk=Q[0](),g=ar(Q[1]()),t=Q.length===3?N0(2):1;if(t!==1&&t!==0&&t!==-1)throw V;const b=fd(lk,g,t,g.nc);if(b<0)throw'#N/A';return b+1}
if(nm==='INDEX'){ac(2,3);const g=ar(Q[0]()),r=N0(1),c2=Q.length===3?N0(2):1;if(r<1||c2<1)throw V;if(r>g.nr||c2>g.nc)throw R;const v=gc(g,r-1,c2-1);return v===null?0:v}
if(nm==='CONCAT'){let q='';for(const a of Q)for(const y of fl(a,a()))q+=tx(y);return q}
if(nm==='LEFT'||nm==='RIGHT'){ac(1,2);const t=tx(Q[0]());let n=1;if(Q.length===2)n=N0(1);if(n<0)throw V;return nm==='LEFT'?t.slice(0,n):n===0?'':t.slice(-n)}
if(nm==='LEN'){ac(1,1);return tx(Q[0]()).length}
if(nm==='DATE'){ac(3,3);let y=N0(0);const m=N0(1),d=N0(2);if(y<0||y>9999)throw M;if(y<=1899)y+=1900;const q=sr(y,m,d);if(q<0||q>2958465)throw M;return q}
if(nm==='YEAR'||nm==='MONTH'||nm==='DAY'){ac(1,1);const q=N0(0);if(q<0)throw M;return us(q)[nm==='YEAR'?0:nm==='MONTH'?1:2]}
throw P}
function ld(dir){cs={};const order=[];const text=readFileSync(dir+'/workbook.txt','utf8');for(let line of text.split(/\r?\n/)){const p=line.split('\t'),ref=p[0],raw=p[1]||'';const m=/^([A-Za-z]{1,3})(\d+)$/.exec(ref),row=m?+m[2]:0;if(!m||!row)continue;const col=cl(m[1]),k=col+','+row;if(raw.startsWith('=')){cs[k]={f:raw.slice(1)};order.push({ref,k})}else{if(raw==='')continue;let v=+raw;const u=raw.toUpperCase();v=raw.trim()&&!isNaN(raw)?v:u==='TRUE'?true:u==='FALSE'?false:raw;cs[k]=v}}return order}
function mn(){for(const id of readdirSync(I)){let order;try{order=ld(I+'/'+id)}catch(e){continue}const lines=[];for(const o of order){let v;try{v=ek(o.k)}catch(x){lines.push(o.ref+'\t'+(typeof x==='string'?x:V));continue}lines.push(o.ref+'\t'+(v===null?0:typeof v==='number'?v+'':typeof v==='boolean'?v?'TRUE':'FALSE':v&&v.g?V:JSON.stringify(v)))}mkdirSync(O+'/'+id,{recursive:true});writeFileSync(O+'/'+id+'/values.txt',lines.join('\n')+'\n')}}
mn();
