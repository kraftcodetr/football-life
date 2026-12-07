// Reference-screen layout. Artwork is separated from all game values/actions.
export function renderReference({p,screen,esc,euro,overall,rank,staff,boot,stock,drinkName,next,body='',ticker='YK Liglerine hoş geldin!'}) {
 const args=d=>esc(JSON.stringify(d)), go=(id,cls,label,inside='')=>'<button type="button" class="ref-part '+cls+'" data-action="go" data-args="'+args({id})+'" aria-label="'+esc(label)+'">'+inside+'</button>';
 const pct=n=>Math.min(100,Math.max(0,Number(n)||0));
 const upper=(id,cls,label,inside='')=>'<button type="button" class="upper-control '+cls+'" data-action="go" data-args="'+args({id})+'" aria-label="'+esc(label)+'">'+inside+'</button>';
 const tab=(id,cls,label)=>'<button type="button" class="upper-control upper-tab '+cls+(id===screen?' is-active':'')+'" data-action="go" data-args="'+args({id})+'" aria-label="'+esc(label)+'" aria-pressed="'+(id===screen)+'"></button>';
 const meter=(cls,label,n)=>'<div class="upper-meter '+cls+'" role="meter" aria-label="'+esc(label)+'" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+Math.round(pct(n))+'"><strong>'+Math.round(pct(n))+'</strong><div class="upper-meter-track"><i style="width:'+pct(n)+'%"></i></div></div>';
 const banners={'staff':'ekip','boots':'kramponlar','drinks':'yk','inventory':'yk-ic'};
 const card=(id,cls,label,caption,value)=>go(id,'ref-card ref-banner '+cls,label+' — '+value,'<img class="ref-banner-img" src="./assets/reference/lower176/'+banners[id]+'.webp" alt="" draggable="false" decoding="async">');
 return '<section class="ref-stage ref-stage-upper175 ref-stage-lower176" aria-label="Kariyer merkezi"><div class="ref-upper" aria-label="Futbolcu kariyer paneli">'+
 upper('menu','upper-home','Ana menü')+upper('store','upper-buy','Satın al')+upper('finance','upper-money','Bütçe','<strong>'+esc(euro(p.money))+'</strong>')+upper('tutorial','upper-help','Yardım')+
 upper('more','upper-logo','Tüm kariyer özellikleri')+upper('profile','upper-player','Futbolcu profili')+
 upper('profile','upper-name','Futbolcu profili','<strong>'+esc(p.name)+'</strong><span>'+esc(p.age)+' ♂</span>')+
 upper('league','upper-rank','Lig sıralaması','<strong>'+esc(rank)+'</strong>')+
 upper('inventory','upper-energy','Enerji ve içecekler','<strong>'+Math.round(pct(p.energy))+'%</strong><div class="upper-energy-track"><i style="width:'+pct(p.energy)+'%"></i></div>')+
 tab('hub','upper-status','Durum')+tab('contracts','upper-contract','Sözleşme')+tab('sponsors','upper-sponsor','Sponsorlar')+'</div>'+
 (screen==='hub'?'<div class="upper-meters" aria-label="Kariyer göstergeleri">'+meter('upper-skill','Yetenek',overall)+meter('upper-mood','Mutluluk',p.happiness??p.morale)+meter('upper-luxury','Lüks',p.prestige)+'</div><div class="ref-cards">'+card('staff','ref-staff','Ekip','Sahip oldukların:',staff)+card('boots','ref-boots','Kramponlar','Sahip oldukların:',boot)+card('drinks','ref-drinks','YK','Sahip oldukların:',stock+' Kutu')+card('inventory','ref-drink','YK İç','Şunu içeceksin:',drinkName)+'</div>':'<div class="ref-detail">'+body+'</div>')+
 '<div class="lower-nav176" role="navigation" aria-label="Ana navigasyon"><img src="./assets/reference/lower176/nav.webp" alt="" draggable="false">'+
 upper('league','lower-hit lower-league','Lig')+upper('training','lower-hit lower-training','Yetenek')+upper(next,'lower-hit lower-play','Oyna · Maça ilerle')+upper('life','lower-hit lower-life','Hayat')+'</div>'+
 '<button type="button" class="lower-footer176" data-action="go" data-args="'+args({id:'inbox'})+'" aria-label="'+esc('Yıldız olma yolculuğu · '+ticker)+'" title="'+esc(ticker)+'"><img src="./assets/reference/lower176/footer.webp" alt="Yıldız olma yolculuğu" draggable="false"></button></section>';
}
