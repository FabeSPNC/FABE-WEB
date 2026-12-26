// ================= GIAO DIỆN RIÊNG CHO ĐIỆN THOẠI =================
// Chỉ hiện khi màn hình nhỏ (body.m). Trên máy tính các phần này được ẩn hoàn toàn.
// Icon trên máy tính bị ẩn nên màu chuyển (gradient) phải có mã riêng, nếu không icon mất nền
let MIC=0;const mic=k=>{const n='m'+(++MIC);return IC[k].replace(/id="([^"]+)"/g,`id="$1${n}"`).replace(/url\(#([^)]+)\)/g,`url(#$1${n})`)};
const MAPPS=[['fabe','Fabe'],['chat','Tin nhắn'],['browser','Trình duyệt'],['guide','Hướng dẫn']];
document.querySelector('#desk').insertAdjacentHTML('beforeend',`<div id="mhome"></div><button id="mpill" title="Về màn hình chính"><i></i></button>`);
function mLeft(k){if(!ME)return 0;if(k==='fabe')return ME.role==='admin'?allPending().length:PENDING.filter(p=>!S.sdec[p.id]).length;if(k==='chat')return CHATS.filter(c=>!CBEST[c.id]).length;return 0}
// Về màn hình chính: ẩn các ứng dụng, mở lại vẫn ở chỗ cũ
function mClose(){for(const k in WINS)WINS[k].classList.add('hidden');tbUpdate()}
function mHome(){const H=$('#mhome');if(!ME||!H)return;const hp=S.hp[ME.role],nf=mLeft('fabe'),nc=mLeft('chat'),d=new Date();
 const sub={fabe:nf?`Còn ${nf} bài ${ME.role==='admin'?'chờ duyệt':'chưa đánh giá'}`:'Đã xem hết bài',chat:nc?`Còn ${nc} tình huống chưa chơi`:'Đã chơi hết',browser:'Tra cứu tin thật trên báo',guide:'Cách chơi, dấu hiệu lừa đảo'};
 H.innerHTML=`<div class="mclock"><b>${d.toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'})}</b><span>${d.toLocaleDateString('vi-VN',{weekday:'long',day:'numeric',month:'long'})}</span></div>
 <div class="mhi">${av(ME.ini,ME.col,46)}<div><small>Xin chào</small><b>${esc(ME.name)}</b></div><button onclick="logout()">Đổi tài khoản</button></div>
 <div class="mscore"><div><small>HP</small><b>${`<i>${HEART}</i>`.repeat(hp)}${`<i class="off">${HEART}</i>`.repeat(MAXHP-hp)}</b></div><div><small>Điểm</small><b>${S.pts[ME.role]}</b></div></div>
 <div class="mapps">${MAPPS.map(([k,n])=>`<button class="mapp" data-m="${k}"><span class="mic">${mic(k)}${sub[k].startsWith('Còn')?`<em>${mLeft(k)}</em>`:''}</span><span class="mtx"><b>${n}</b><small>${sub[k]}</small></span></button>`).join('')}</div>`;
 H.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>openApp(b.dataset.m))}
$('#mpill').onclick=()=>mClose();
{const _h=hud;hud=function(){_h();if(!ME)return;document.querySelectorAll('.mhud').forEach(e=>e.innerHTML=`<span>${HEART} ${S.hp[ME.role]}</span><b>${S.pts[ME.role]} điểm</b>`);mHome()}}
{const _o=openApp;openApp=function(id){const w=_o(id);if(!w.querySelector('.mhud')){const t=w.querySelector('.wt');const ic=t.querySelector('.ttl svg');if(ic)ic.outerHTML=mic(id);t.insertAdjacentHTML('afterbegin','<button class="mback" title="Quay lại">‹</button>');t.insertAdjacentHTML('beforeend','<div class="mhud"></div>');t.querySelector('.mback').onclick=e=>{e.stopPropagation();mClose()}}hud();return w}}
{const _t=tbUpdate;tbUpdate=function(a){_t(a);const open=Object.keys(WINS).filter(k=>!WINS[k].classList.contains('hidden')).sort((x,y)=>WINS[y].style.zIndex-WINS[x].style.zIndex)[0];document.body.classList.toggle('mopen',!!open);if(!open)mHome()}}
// Đồng hồ trên màn hình chính
setInterval(()=>{const c=$('#mhome .mclock b');if(c)c.textContent=new Date().toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'})},5000);
// Xem lại hướng dẫn: về màn hình chính trước để các bước chỉ đúng icon
{const _a=tourAgain;tourAgain=function(){if(MOBILE)mClose();_a()}}
// Tab đang chọn luôn nằm trong màn hình; khung chat luôn thấy tin mới nhất khi hiện câu trả lời
{const _d=drawFabe;drawFabe=function(){_d();if(!MOBILE||!FB)return;const r=FB.querySelector('.mtabs'),b=r&&r.querySelector('.on');if(b)r.scrollLeft=b.offsetLeft-(r.clientWidth-b.offsetWidth)/2}}
{const _s=showChoices;showChoices=function(n,tok){_s(n,tok);if(MOBILE&&CB){const l=CB.querySelector('#chlog');if(l)l.scrollTop=l.scrollHeight}}}
{const l=()=>{const e=MOBILE&&CB&&CB.querySelector('#chlog');if(e)e.scrollTop=e.scrollHeight};const o=new ResizeObserver(l),_c=chatStart;chatStart=function(id){_c(id);o.disconnect();const p=CB&&CB.querySelector('#chpanel');if(p)o.observe(p)}}
