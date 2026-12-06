// Yıldız Kariyer main menu. Presentation only; routes are handled by the career UI.
export const menuAssets=['logo.webp','icons.webp','tunnel.webp','stadium.webp','training.webp'].map(name=>'./assets/menu/'+name);
const escapeText=x=>String(x??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const e=escapeText;
const action=id=>`data-action="go" data-args="${e(JSON.stringify({id}))}"`;
const icon=i=>`<span aria-hidden="true" class="yk-icon" style="--ix:${i%4};--iy:${Math.floor(i/4)}"></span>`;
export function preloadTitleMenu(){if(typeof Image==='undefined')return Promise.resolve(false);return Promise.all(menuAssets.map(url=>new Promise(resolve=>{const img=new Image();img.onload=()=>resolve(true);img.onerror=()=>resolve(false);img.src=url}))).then(r=>r.every(Boolean))}
export function renderTitleMenu({player,hasSave=false,continueTo='hub',unread=0}={}){const p=player||{},energy=Math.max(0,Math.min(100,Number(p.energy)||0)),age=Math.max(16,Math.min(40,Number(p.age)||16)),money=new Intl.NumberFormat('tr-TR',{maximumFractionDigits:0}).format(Number(p.money)||0),points=Number(p.skillPoints)||0;
 const side=(id,label,i,badge=0)=>`<button class="yk-side-button" ${action(id)}>${icon(i)}<span>${e(label)}</span>${badge?`<i class="yk-alert" aria-label="${badge} okunmamış">!</i>`:''}</button>`;
 const nav=(id,label,i,active=false)=>`<button class="yk-nav-button${active?' yk-active':''}" ${action(id)}${active?' aria-current="page"':''}>${icon(i)}<span>${e(label)}</span></button>`;
 return `<section class="yk-title" aria-label="Yıldız Kariyer ana menü">
  <div class="yk-slides" aria-hidden="true"><div class="yk-slide yk-slide-1"></div><div class="yk-slide yk-slide-2"></div><div class="yk-slide yk-slide-3"></div></div><div class="yk-vignette" aria-hidden="true"></div>
  <div class="yk-top"><button class="yk-player" ${action('profile')}>${icon(14)}<span class="yk-age">${age}</span><span class="yk-player-text"><strong>${e(hasSave?p.name:'Oyuncu')}</strong><small>${hasSave?'Kariyerin':'Kariyer Başlangıcı'}</small><span class="yk-energy" aria-label="Enerji ${energy}"><i style="width:${energy}%"></i></span></span></button><button class="yk-resource" ${action('finance')}>${icon(15)}<span>€${e(money)}</span></button><button class="yk-resource yk-points" ${action('skilltree')}><span class="yk-coin" aria-hidden="true">★</span><span>${e(points)}<small>YP</small></span></button><button class="yk-settings" ${action('settings')} aria-label="Ayarlar">⚙</button></div>
  <img class="yk-logo" src="./assets/menu/logo.webp" alt="Yıldız Kariyer" draggable="false">
  <div class="yk-side yk-left">${side('objectives','Görevler',0)}${side('achievements','Başarımlar',1)}${side('inbox','Mesajlar',2,unread)}${side('seasontargets','Sezon Hedefleri',3)}</div>
  <div class="yk-side yk-right">${side('cup','Turnuvalar',4)}${side('transfers','Transfer',5)}${side('store','Mağaza',6)}${side('awards','Ödüller',7)}</div>
  <div class="yk-bottom-action"><button class="yk-play" ${action(hasSave?continueTo:'setup')}><span class="yk-play-triangle" aria-hidden="true">▶</span><span>${hasSave?'KARİYERE DEVAM ET':'KARİYERE BAŞLA'}</span></button><div class="yk-shortcuts"><button ${action('saves')}>Kayıtlar</button><span>·</span><button ${action('tutorial')}>Nasıl oynanır?</button><span>·</span><button ${action('arcade')}>Serbest şut</button></div></div>
  <nav class="yk-footer" aria-label="Ana menü">${nav('menu','Ana Sayfa',8,true)}${nav(hasSave?'hub':'setup','Kariyer',9)}${nav('training','Antrenman',10)}${nav('matchday','Maç',11)}${nav('squad','Takım',12)}${nav('life','Yaşam',13)}</nav>
 </section>`;
}
