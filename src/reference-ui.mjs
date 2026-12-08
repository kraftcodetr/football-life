// Premium 179: reference geometry, separately loaded artwork and live career values.
const ART='./assets/reference/premium179/';
const regions={topbar:[25,25,905,146],hero:[0,145,928,641],'tab-status':[31,639,322,735],'tab-contract':[319,639,603,735],'tab-sponsor':[605,639,899,735],'meter-skill':[23,745,325,944],'meter-mood':[332,745,599,944],'meter-luxury':[605,745,906,944],ekip:[26,975,457,1118],kramponlar:[471,975,901,1118],yk:[26,1128,457,1271],'yk-ic':[471,1128,901,1271],navigation:[20,1314,907,1523],footer:[0,1535,928,1610]};
const place=([x,y,r,b])=>{const sx=n=>Math.round(n*941/928)/941*100,sy=n=>Math.round(n*1672/1648)/1672*100;return 'left:'+sx(x)+'%;top:'+sy(y)+'%;width:'+(sx(r)-sx(x))+'%;height:'+(sy(b)-sy(y))+'%'};
export function renderReference({p,screen,esc,euro,overall,rank,staff,boot,stock,drinkName,next,body='',ticker='YK Liglerine hoş geldin!'}) {
 const args=d=>esc(JSON.stringify(d)),pct=n=>Math.min(100,Math.max(0,Number(n)||0));
 const art=key=>'<img class="p179-art" style="'+place(regions[key])+'" src="'+ART+key+'.webp" alt="" draggable="false">';
 const hit=(id,label,b,inside='',extra='',pressed=null)=>'<button type="button" class="p179-hit '+extra+'" style="'+place(b)+'" data-action="go" data-args="'+args({id})+'" aria-label="'+esc(label)+'"'+(pressed===null?'':' aria-pressed="'+pressed+'"')+'>'+inside+'</button>';
 const text=(cls,b,v)=>'<span class="p179-value '+cls+'" style="'+place(b)+'">'+esc(v)+'</span>';
 const bar=(b,n,green=false)=>'<div class="p179-track'+(green?' green':'')+'" style="'+place(b)+'"><i style="width:'+pct(n)+'%"></i></div>';
 const tab=(id,key,label)=>hit(id,label,regions[key],'<img src="'+ART+key+'.webp" alt="" draggable="false">','p179-tab '+(screen===id?'selected':'unselected')+(id==='hub'?' gold-source':' blue-source'),screen===id);
 const banner=(id,key,label,value)=>hit(id,label+' — '+value,regions[key],'<img src="'+ART+key+'.webp" alt="" draggable="false">','p179-card');
 const mood=pct(p.happiness??p.morale),face=mood<25?'😢':mood<50?'😐':mood<75?'🙂':'😄';
 const meter=(key,label,n,numberBox,trackBox)=>art(key)+'<div class="p179-meter-semantic" role="meter" aria-label="'+esc(label)+'" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+Math.round(pct(n))+'">'+text('stat',numberBox,Math.round(pct(n)))+bar(trackBox,n)+'</div>';
 let html='<section class="ref-stage ref-premium179'+(screen==='hub'?' p179-hub':' p179-subpage')+'" aria-label="Kariyer merkezi">';
 html+=art('topbar')+art('hero')+hit('menu','Ana menü',[42,35,151,139])+hit('store','Satın al',[194,48,492,122])+hit('finance','Bütçe',[515,48,749,122])+hit('tutorial','Yardım',[785,35,889,139])+hit('more','Tüm kariyer özellikleri',[449,145,787,451])+hit('profile','Futbolcu profili',[20,145,385,639])+hit('profile','Oyuncu bilgileri',[380,449,896,527])+hit('league','Lig sıralaması',[282,541,553,618])+hit('inventory','Enerji ve içecekler',[587,541,896,629]);
 html+=text('money',[596,64,732,108],euro(p.money))+text('name',[412,459,712,509],p.name)+text('age',[753,460,826,514],p.age)+text('rank',[324,557,361,608],rank)+text('rank-label',[374,562,531,598],'LİG SIRASI')+text('energy-label',[675,551,781,582],'ENERJİ')+text('energy',[791,551,869,582],Math.round(pct(p.energy))+'%')+bar([674,590,864,607],p.energy,true);
 html+=tab('hub','tab-status','Durum')+tab('contracts','tab-contract','Sözleşme')+tab('sponsors','tab-sponsor','Sponsorlar');
 if(screen==='hub'){
 html+=meter('meter-skill','Yetenek',overall,[119,839,258,890],[90,895,292,915])+meter('meter-mood','Mutluluk',p.happiness??p.morale,[393,839,537,890],[365,895,567,915])+meter('meter-luxury','Lüks',p.prestige,[671,839,815,890],[639,895,841,915])+text('mood-face',[429,752,503,806],face);
 html+=banner('staff','ekip','Ekip',staff)+banner('boots','kramponlar','Kramponlar',boot)+banner('drinks','yk','YK',stock+' Kutu')+banner('inventory','yk-ic','YK İç',drinkName);
 }else html+='<div class="p179-detail">'+body+'</div>';
 html+=art('navigation')+hit('league','Lig',[24,1365,199,1496])+hit('training','Yetenek',[198,1365,347,1496])+hit(next,'Oyna · Maça ilerle',[347,1320,595,1518])+hit('life','Hayat',[641,1365,900,1496])+art('footer')+hit('inbox','Yıldız olma yolculuğu · '+ticker,regions.footer);
 return html+'</section>';
}
