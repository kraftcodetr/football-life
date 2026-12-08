// League 180: approved artwork, live standings, original premium179 navigation.
const ART='./assets/reference/league180/';
const NAV='./assets/reference/premium179/navigation.webp';
const atlasBoxes={"leagues":[0,0,584,218],"leagueclubs":[584,0,1169,218],"fixtures":[0,224,389,477],"clubs":[389,224,779,477],"history":[779,224,1169,477],"world":[0,480,389,680],"assistleaders":[389,480,779,680],"scorers":[779,480,1169,680],"national":[0,684,389,844],"promotion":[389,684,779,844],"records":[779,684,1169,844],"cup":[0,848,389,1020],"champions":[389,848,779,1020],"awards":[779,848,1169,1020],"continental":[0,1025,1169,1279]};
const atlasPlace=([x,y,r,b])=>'left:'+x/1169*100+'%;top:'+y/1279*100+'%;width:'+(r-x)/1169*100+'%;height:'+(b-y)/1279*100+'%';
const labels={leagues:'Ülkeler ve ligler',leagueclubs:'Lig kulüpleri',fixtures:'Fikstür',clubs:'Kulüpler',history:'Maç geçmişi',records:'Kariyer istatistikleri',world:'Futbol dünyası',scorers:'Gol krallığı',assistleaders:'Asist krallığı',cup:'Ulusal kupa',national:'Milli takım',awards:'Sezon ödülleri',promotion:'Yükselme ve düşme',champions:'Lig şampiyonları',continental:'Uluslararası kulüp kupası'};
const place=([x,y,r,b],h=216,offset=0)=>'left:'+x/928*100+'%;top:'+(y-offset)/h*100+'%;width:'+(r-x)/928*100+'%;height:'+(b-y)/h*100+'%';
const crests={'Northbridge FC':'northbridge','Ridge Albion':'ridge','Westfield FC':'westfield','Oakwood Town':'oakwood','Westport Athletic':'westport','Harbor United':'harbor','Vale Rovers':'vale','Kingsbay City':'kingsbay'};
export function renderLeague180({p,esc,euro,leagueName,year,rows,table,next}){
 const args=id=>esc(JSON.stringify({id}));
 const art=(url,box,h=216,offset=0)=>'<img class="p179-art" src="'+url+'" style="'+place(box,h,offset)+'" alt="" draggable="false">';
 const hit=(id,label,box,inside='',cls='',h=216,offset=0)=>'<button type="button" class="p179-hit l180-hit '+cls+'" style="'+place(box,h,offset)+'" data-action="go" data-args="'+args(id)+'" aria-label="'+esc(label)+'">'+inside+'</button>';
 const img=key=>'<img src="'+ART+key+'.webp" alt="" draggable="false">';
 const safe=n=>Number.isFinite(Number(n))?Number(n):0;
 const badge=x=>/^(north1|anatolia[12])-[0-7]$/.test(x.id)?'<img class="l180-crest" src="'+ART+'crest-'+x.id+'.svg" alt="" draggable="false">':crests[x.name]?'<img class="l180-crest" src="'+ART+'crest-'+crests[x.name]+'.webp" alt="" draggable="false">':'<span class="l180-crest l180-crest-text" aria-hidden="true">'+esc(String(x.name||'?').split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase())+'</span>';
 const standings=rows.map((x,i)=>{const t=table[x.id]||{};return '<tr class="'+(x.id===p.club?'l180-mine':'')+'"><td>'+(i+1)+'</td><td><span class="l180-club">'+badge(x)+'<span>'+esc(x.name)+'</span></span></td><td>'+safe(t.p)+'</td><td>'+safe(t.w)+'</td><td>'+safe(t.d)+'</td><td>'+safe(t.l)+'</td><td>'+(safe(t.gf)-safe(t.ga))+'</td><td>'+safe(t.pts)+'</td></tr>'}).join('');
 return '<section class="ref-stage ref-premium179 ref-league180" aria-label="Lig puan durumu"><div class="l183-header">'+
 art(ART+'header.webp',[0,0,928,138])+art(ART+'title.webp',[56,138,874,205])+
 hit('hub','Kariyer merkezi',[25,10,143,105])+hit('store','Satın al',[155,20,396,93])+hit('more','Tüm özellikler',[402,5,551,136])+hit('finance','Bütçe',[577,19,779,90])+hit('tutorial','Yardım',[799,10,901,104])+
 '<span class="p179-value l180-money" style="'+place([650,32,753,75])+'">'+esc(euro(p.money))+'</span>'+
 hit('hub','Geri',[58,140,151,204])+hit('more','Tüm özellikler',[779,140,875,204])+
 '</div><section class="l180-standings"><h2>'+esc(leagueName)+' - '+esc(year)+'</h2><div class="l180-table-scroll" tabindex="0" aria-label="Lig sıralaması"><table aria-label="Puan durumu"><colgroup><col style="width:8%"><col style="width:43%"><col span="4" style="width:8%"><col style="width:8%"><col style="width:9%"></colgroup><thead><tr><th scope="col">#</th><th scope="col">Kulüp</th><th scope="col">O</th><th scope="col">G</th><th scope="col">B</th><th scope="col">M</th><th scope="col">AV</th><th scope="col">P</th></tr></thead><tbody>'+standings+'</tbody></table></div></section>'+
 '<div class="l181-menu" aria-label="Lig menüsü"><div class="l181-atlas"><img class="l181-original" src="./assets/reference/league181/menu-atlas.webp" alt="" draggable="false">'+Object.entries(atlasBoxes).map(([id,rect])=>'<button type="button" class="p179-hit l181-hotspot" style="'+atlasPlace(rect)+'" data-action="go" data-args="'+args(id)+'" aria-label="'+esc(labels[id])+'"></button>').join('')+'</div></div>'+
 '<div class="l183-nav">'+art(NAV,[20,1414,907,1623],244,1404)+hit('league','Lig',[24,1465,199,1596],'','',244,1404)+hit('training','Yetenek',[198,1465,347,1596],'','',244,1404)+hit(next,'Oyna · Maça ilerle',[347,1420,595,1618],'','',244,1404)+hit('life','Hayat',[641,1465,900,1596],'','',244,1404)+'</div></section>';
}
