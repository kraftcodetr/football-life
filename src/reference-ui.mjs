// Reference-screen layout. Artwork is separated from all game values/actions.
export function renderReference({p,screen,esc,euro,overall,rank,staff,boot,stock,drinkName,next,body='',ticker='YK Liglerine hoş geldin!'}) {
 const args=d=>esc(JSON.stringify(d)), go=(id,cls,label,inside='')=>'<button type="button" class="ref-part '+cls+'" data-action="go" data-args="'+args({id})+'" aria-label="'+esc(label)+'">'+inside+'</button>';
 const pct=n=>Math.min(100,Math.max(0,Number(n)||0));
 const meter=(label,n)=>'<div class="ref-meter"><i style="width:'+pct(n)+'%"></i><b>'+esc(label)+'</b><span>'+Math.round(pct(n))+'</span></div>';
 const tab=(id,cls,label)=>go(id,'ref-tab '+cls+(id===screen?' is-active':''),label,'<span>'+esc(label)+'</span>');
 const card=(id,cls,label,caption,value)=>go(id,'ref-card '+cls,label,'<strong>'+esc(label)+'</strong><i></i><small>'+esc(caption)+'</small><b>'+esc(value)+'</b>');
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
