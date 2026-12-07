// League 180: approved artwork, live standings, original premium179 navigation.
const ART='./assets/reference/league180/';
const NAV='./assets/reference/premium179/navigation.webp';
const boxes={leagues:[39,654,459,738],leagueclubs:[468,654,890,738],fixtures:[39,744,459,828],clubs:[468,744,890,828],history:[39,834,459,918],records:[468,834,890,918],world:[39,924,459,1008],scorers:[468,924,890,1008],assistleaders:[39,1014,459,1098],cup:[468,1014,890,1098],national:[39,1103,459,1187],awards:[468,1103,890,1187],promotion:[39,1193,459,1278],champions:[468,1193,890,1278],continental:[39,1286,644,1371]};
const labels={leagues:'Ülkeler ve ligler',leagueclubs:'Lig kulüpleri',fixtures:'Fikstür',clubs:'Kulüpler',history:'Maç geçmişi',records:'Kariyer istatistikleri',world:'Futbol dünyası',scorers:'Gol krallığı',assistleaders:'Asist krallığı',cup:'Ulusal kupa',national:'Milli takım',awards:'Sezon ödülleri',promotion:'Yükselme ve düşme',champions:'Lig şampiyonları',continental:'Uluslararası kulüp kupası'};
const place=([x,y,r,b])=>'left:'+x/928*100+'%;top:'+y/1648*100+'%;width:'+(r-x)/928*100+'%;height:'+(b-y)/1648*100+'%';
const crests={'Northbridge FC':'northbridge','Ridge Albion':'ridge','Westfield FC':'westfield','Oakwood Town':'oakwood','Westport Athletic':'westport','Harbor United':'harbor','Vale Rovers':'vale','Kingsbay City':'kingsbay'};
export function renderLeague180({p,esc,euro,leagueName,year,rows,table,next}){
 const args=id=>esc(JSON.stringify({id}));
 const art=(url,box)=>'<img class="p179-art" src="'+url+'" style="'+place(box)+'" alt="" draggable="false">';
 const hit=(id,label,box,inside='',cls='')=>'<button type="button" class="p179-hit l180-hit '+cls+'" style="'+place(box)+'" data-action="go" data-args="'+args(id)+'" aria-label="'+esc(label)+'">'+inside+'</button>';
 const img=key=>'<img src="'+ART+key+'.webp" alt="" draggable="false">';
 const safe=n=>Number.isFinite(Number(n))?Number(n):0;
 const badge=x=>crests[x.name]?'<img class="l180-crest" src="'+ART+'crest-'+crests[x.name]+'.webp" alt="" draggable="false">':'<span class="l180-crest l180-crest-text" aria-hidden="true">'+esc(String(x.name||'?').split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase())+'</span>';
 const standings=rows.map((x,i)=>{const t=table[x.id]||{};return '<tr class="'+(x.id===p.club?'l180-mine':'')+'"><td>'+(i+1)+'</td><td><span class="l180-club">'+badge(x)+'<span>'+esc(x.name)+'</span></span></td><td>'+safe(t.p)+'</td><td>'+safe(t.w)+'</td><td>'+safe(t.d)+'</td><td>'+safe(t.l)+'</td><td>'+(safe(t.gf)-safe(t.ga))+'</td><td>'+safe(t.pts)+'</td></tr>'}).join('');
 return '<section class="ref-stage ref-premium179 ref-league180" aria-label="Lig puan durumu">'+
 art(ART+'header.webp',[0,0,928,138])+art(ART+'title.webp',[56,138,874,205])+
 hit('hub','Kariyer merkezi',[25,10,143,105])+hit('store','Satın al',[155,20,396,93])+hit('more','Tüm özellikler',[402,5,551,136])+hit('finance','Bütçe',[577,19,779,90])+hit('tutorial','Yardım',[799,10,901,104])+
 '<span class="p179-value l180-money" style="'+place([650,32,753,75])+'">'+esc(euro(p.money))+'</span>'+
 hit('hub','Geri',[58,140,151,204])+hit('more','Tüm özellikler',[779,140,875,204])+
 '<section class="l180-standings" style="'+place([46,216,882,640])+'"><h2>'+esc(leagueName)+' - '+esc(year)+'</h2><div class="l180-table-scroll" tabindex="0" aria-label="Lig sıralaması"><table aria-label="Puan durumu"><colgroup><col style="width:8%"><col style="width:43%"><col span="4" style="width:8%"><col style="width:8%"><col style="width:9%"></colgroup><thead><tr><th scope="col">#</th><th scope="col">Kulüp</th><th scope="col">O</th><th scope="col">G</th><th scope="col">B</th><th scope="col">M</th><th scope="col">AV</th><th scope="col">P</th></tr></thead><tbody>'+standings+'</tbody></table></div></section>'+
 Object.keys(boxes).map(id=>hit(id,labels[id],boxes[id],img(id),'l180-card')).join('')+
 art(NAV,[20,1414,907,1623])+hit('league','Lig',[24,1465,199,1596])+hit('training','Yetenek',[198,1465,347,1596])+hit(next,'Oyna · Maça ilerle',[347,1420,595,1618])+hit('life','Hayat',[641,1465,900,1596])+'</section>';
}
