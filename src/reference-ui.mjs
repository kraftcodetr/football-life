// Reference-screen layout. Artwork is separated from all game values/actions.
export function renderReference({p,screen,esc,euro,overall,rank,staff,boot,stock,drinkName,next,body='',ticker='YK Liglerine hoş geldin!'}) {
 const args=d=>esc(JSON.stringify(d)), go=(id,cls,label,inside='')=>'<button type="button" class="ref-part '+cls+'" data-action="go" data-args="'+args({id})+'" aria-label="'+esc(label)+'">'+inside+'</button>';
 const pct=n=>Math.min(100,Math.max(0,Number(n)||0));
 const meter=(label,n)=>'<div class="ref-meter"><i style="width:'+pct(n)+'%"></i><b>'+esc(label)+'</b><span>'+Math.round(pct(n))+'</span></div>';
 const tabIcons={hub:'<rect x="5" y="5" width="14" height="16" rx="2"/><rect x="9" y="2" width="6" height="5" rx="1.5"/><path d="m8 13 2 2 5-5M8 18h8"/>',contracts:'<path d="M14 21H5V3h11l3 3v6M15 3v4h4M8 10h7M8 14h4M14 18l1-4 5-5 3 3-5 5z"/>',sponsors:'<path d="m2 9 4-5 4 2 4-1 8 5-3 6-5 5-7-5-3-4zM7 7l4 4 3-2 5 6M8 15l4 4M11 13l5 5"/>'};
 const tab=(id,cls,label)=>'<button type="button" class="ref-part ref-tab '+cls+(id===screen?' is-active':'')+'" data-action="go" data-args="'+args({id})+'" aria-label="'+esc(label)+'" aria-pressed="'+(id===screen)+'"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+tabIcons[id]+'</svg><span>'+esc(label)+'</span></button>';
 const banners={'staff':'ekip','boots':'kramponlar','drinks':'yk','inventory':'yk-ic'};
 const card=(id,cls,label,caption,value)=>go(id,'ref-card ref-banner '+cls,label+' — '+value,'<img class="ref-banner-img" src="./assets/reference/banners/'+banners[id]+'.webp" alt="" draggable="false" decoding="async">');
 return '<section class="ref-stage" aria-label="Kariyer merkezi"><div class="ref-player-art" aria-hidden="true"></div>'+
 go('menu','ref-home','Ana menü')+go('store','ref-buy','Satın al','<span>SATIN AL</span>')+go('finance','ref-money','Bütçe','<span>'+esc(euro(p.money))+'</span>')+go('tutorial','ref-help','Yardım')+
 go('more','ref-logo','Tüm kariyer özellikleri')+
 go('profile','ref-name','Futbolcu profili','<b>'+esc(p.name)+'</b><span>'+esc(p.age)+' ♂</span>')+
 go('league','ref-rank','Lig sıralaması','<b>'+esc(rank)+'</b><span>SIRALAMA</span>')+
 go('inventory','ref-energy','Enerji ve içecekler','<i style="width:'+pct(p.energy)*.67+'%"></i><span>ENERJİ <small>'+Math.round(pct(p.energy))+'%</small></span>')+
 '<div class="ref-tabs" role="navigation" aria-label="Kariyer sekmeleri">'+tab('hub','ref-tab-status','Durum')+tab('contracts','ref-tab-contract','Sözleşme')+tab('sponsors','ref-tab-sponsor','Sponsorlar')+'</div>'+
 '<div class="ref-content-panel"></div>'+
 (screen==='hub'?'<div class="ref-meters">'+meter('YETENEK',overall)+meter('MUTLULUK',p.happiness??p.morale)+meter('LÜKS',p.prestige)+'</div><div class="ref-cards">'+card('staff','ref-staff','Ekip','Sahip oldukların:',staff)+card('boots','ref-boots','Kramponlar','Sahip oldukların:',boot)+card('drinks','ref-drinks','YK','Sahip oldukların:',stock+' Kutu')+card('inventory','ref-drink','YK İç','Şunu içeceksin:',drinkName)+'</div>':'<div class="ref-detail">'+body+'</div>')+
 '<div class="ref-nav" role="navigation" aria-label="Ana navigasyon">'+go('league','ref-league','Lig','<span>Lig</span>')+go('training','ref-training','Yetenek','<span>Yetenek</span>')+go('life','ref-life','Hayat','<span>Hayat</span>')+go(next,'ref-play','Maça ilerle')+'</div>'+
 go('inbox','ref-ticker','Mesajlar ve haberler','<span>'+esc(ticker)+'</span>')+'</section>';
}
