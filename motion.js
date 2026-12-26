// ================= HIỆU ỨNG CHUYỂN CẢNH =================
// Chỉ thêm chuyển động bên ngoài, không đổi cách hoạt động của ứng dụng.
// Máy nào bật "Giảm chuyển động" trong cài đặt thì không chạy hiệu ứng.
const MVOFF=matchMedia('(prefers-reduced-motion: reduce)');
const EASE='cubic-bezier(.2,.8,.2,1)';
let MVQUIET=false,MVDIR=1; // MVDIR: hướng trượt khi chuyển ứng dụng trên điện thoại
function mv(el,frames,ms,opt){if(!el||!el.animate||MVOFF.matches)return null;return el.animate(frames,Object.assign({duration:ms,easing:EASE},opt))}
// Phần tử vừa bị ẩn: giữ lại trên màn hình cho tới khi hiệu ứng chạy xong
function mvOut(el,frames,ms){if(!el.animate||MVOFF.matches)return;el.classList.add('wout');const a=mv(el,frames,ms,{easing:'ease-in',fill:'forwards'});
 const end=()=>{el.classList.remove('wout');a.cancel()};a.onfinish=end;el._out=end}
// Khung hình bắt đầu/kết thúc tại icon của ứng dụng
function mvIcon(w){const k=w.dataset.app,i=document.querySelector(MOBILE?`#mhome .mapp[data-m="${k}"] .mic`:`.tbi[data-app="${k}"]`);
 if(!i)return {transform:'scale(.9)',opacity:0};
 const r=i.getBoundingClientRect(),q=w.getBoundingClientRect();if(!q.width)return {transform:'scale(.9)',opacity:0};
 return {transform:`translate(${r.left+r.width/2-q.left-q.width/2}px,${r.top+r.height/2-q.top-q.height/2}px) scale(${Math.max(.08,r.width/q.width)})`,opacity:0,borderRadius:MOBILE?'90px':''}}
const mvShown=()=>Object.values(WINS).filter(w=>!w.classList.contains('hidden'));
function winIn(w){if(w._out){w._out();w._out=null}
 if(MOBILE&&mvShown().some(x=>x!==w)){mv(w,[{transform:`translateX(${MVDIR*100}%)`},{transform:'none'}],320);return}
 const f=mvIcon(w);mv(w,[f,{opacity:1,offset:.45},{transform:'none',opacity:1}],MOBILE?360:280)}
function winOut(w){w.classList.add('wout');const f=mvIcon(w);w.classList.remove('wout');mvOut(w,[{transform:'none',opacity:1},{opacity:1,offset:.5},f],MOBILE?260:220)}
new MutationObserver(list=>{if(MVQUIET||MVOFF.matches)return;const out=[],seen=new Set();
 for(const m of list){
  if(m.type==='childList'){if(m.target!==$('#wins'))continue;m.addedNodes.forEach(n=>{if(n.classList&&!n._ghost&&!seen.has(n)){seen.add(n);winIn(n)}});
   m.removedNodes.forEach(n=>{if(!n.classList||n._ghost||n.classList.contains('hidden'))return;n._ghost=true;n.style.pointerEvents='none';$('#wins').appendChild(n);const a=mv(n,[{transform:'none',opacity:1},{transform:'scale(.93)',opacity:0}],170,{easing:'ease-in',fill:'forwards'});a.onfinish=()=>n.remove()});continue}
  const w=m.target;if(m.target.parentNode!==$('#wins')||w._ghost||seen.has(w))continue;
  const was=/\bhidden\b/.test(m.oldValue||''),now=w.classList.contains('hidden');
  if(was&&!now){seen.add(w);winIn(w)}else if(!was&&now&&!/\bwout\b/.test(m.oldValue||'')){seen.add(w);out.push(w)}
  else if(!now&&/\bmax\b/.test(m.oldValue||'')!==w.classList.contains('max')){seen.add(w);mv(w,[{transform:'scale(.96)',opacity:.6},{transform:'none',opacity:1}],200)}}
 // về màn hình chính: chỉ ứng dụng trên cùng thu về icon
 if(out.length){const top=out.sort((a,b)=>b.style.zIndex-a.style.zIndex)[0];if(!MOBILE||!mvShown().length)winOut(top)}
}).observe($('#wins'),{childList:true,subtree:true,attributes:true,attributeFilter:['class'],attributeOldValue:true});
{const _c=closeAll;closeAll=function(){MVQUIET=true;setTimeout(()=>MVQUIET=false);_c()}}
// Đăng nhập, đổi tài khoản
function mvDesk(){mv($('#mhome'),[{transform:'translateY(26px)',opacity:0},{transform:'none',opacity:1}],220,{delay:110,fill:'backwards'});
 mv(document.querySelector('.icons'),[{transform:'translateX(-24px)',opacity:0},{transform:'none',opacity:1}],220,{delay:110,fill:'backwards'});mv(document.querySelector('.tb'),[{transform:'translateY(100%)'},{transform:'none'}],220,{delay:110,fill:'backwards'})}
{const _l=login;login=function(r){_l(r);const L=$('#login');if(L._out)L._out();mvOut(L,[{transform:'none',opacity:1},{transform:'scale(1.08)',opacity:0}],150);mvDesk()}}
{const _o=logout;logout=function(){_o();const D=$('#desk'),L=$('#login');if(L._out)L._out();mvOut(D,[{opacity:1},{opacity:0}],150);mv(L,[{transform:'scale(1.06)',opacity:0},{transform:'none',opacity:1}],280,{delay:110,fill:'backwards'})}}
// Đổi mục trong Fabe: trượt theo hướng của mục
let MVF='',MVI=0;
{const _d=drawFabe;drawFabe=function(){_d();if(!FB||!ME)return;const key=ME.role+FV+GT+FQ,bs=[...FB.querySelectorAll('.mtabs button')],i=bs.findIndex(b=>b.classList.contains('on'));
 if(MVF&&key!==MVF){const x=i<MVI?-32:32;FB.querySelectorAll('#fcen>.col,#fcen>.ghd').forEach(c=>mv(c,[{transform:`translateX(${x}px)`,opacity:0},{transform:'none',opacity:1}],260))}
 MVF=key;MVI=i}}
// Trình duyệt: trang mới hiện dần lên
{const _s=show;show=function(...a){const r=_s(...a);if(BR)[...BR.querySelector('#bpage').children].forEach(v=>mv(v,[{transform:'translateY(14px)',opacity:0},{transform:'none',opacity:1}],240));return r}}
// Tin nhắn: vào tình huống trượt từ phải, quay lại trượt từ trái
{const slide=x=>{const e=CB&&CB.firstElementChild;mv(e,[{transform:`translateX(${x}px)`,opacity:0},{transform:'none',opacity:1}],270)};
 const _c=chatStart;chatStart=function(id){_c(id);slide(48)};
 const _l=drawChatList;drawChatList=function(){const back=!!CS,cat=CB&&CB._cf!==undefined&&CB._cf!==CF;_l();if(!CB)return;CB._cf=CF;if(back)slide(-48);else if(cat)mv(CB.querySelector('.chgrid'),[{transform:'translateY(12px)',opacity:0},{transform:'none',opacity:1}],220)}}
