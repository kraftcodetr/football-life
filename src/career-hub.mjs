// Only the Career Centre. All values and actions are supplied by the existing career UI.
export function renderCareerHub({s,p,overall,clubName,esc,uiIcon,link,b,fixtureCard,flow,menus}){
 const image=(name,cls='')=>'<img class="hub-art '+cls+'" src="./assets/hub/'+name+'.webp" alt="" width="479" height="358" decoding="async">';
 const action=(id)=>'data-action="go" data-args="'+esc(JSON.stringify({id}))+'"';
 const percent=(n)=>Math.max(0,Math.min(100,Number(n)||0));
 const meter=(n)=>'<span class="hub-meter" aria-hidden="true"><i style="width:'+percent(n)+'%"></i></span>';
 const stat=(name,value)=>'<div><span>'+esc(name)+'</span><b>'+esc(value)+'</b></div>';
 const card=(id,name,art)=>'<button type="button" class="hub-shortcut" '+action(id)+'>'+image(art)+'<span>'+uiIcon(id,'hub-icon')+'<strong>'+esc(name)+'</strong></span></button>';
 const section=(title,id,body)=>'<section class="hub-panel"><h2>'+uiIcon(id,'hub-icon')+esc(title)+'</h2>'+body+'</section>';
 const stats=[['Form',p.form],['Moral',p.morale],['Kondisyon',p.fitness],['İtibar',p.rep]];
 const extra=['skilltree','records','seasontargets','calendar','inbox','squad','world','news','coachoffice','captain','fans','contracts','sponsors','agents','settings','seasons'];
 return '<div class="hub-layout"><section class="hub-profile"><div class="hub-portrait">'+image('portrait')+'<span class="hub-ovr">GENEL<b>'+esc(overall)+'</b></span></div><div class="hub-person"><h2>'+esc(p.name)+'</h2><p>'+esc(p.age)+' yaş · '+esc(p.position)+' · '+esc(clubName)+'</p><div class="hub-stats">'+stat('Form',p.form)+stat('Moral',p.morale)+stat('Enerji',p.energy)+'</div><div class="hub-xp"><span>Gelişim</span><strong>'+esc(p.xp||0)+' / 100 XP</strong></div>'+meter(p.xp||0)+link('appearance','Görünümümü düzenle')+'</div></section>'+
 '<button type="button" class="hub-story" '+action('history')+'>'+image('story')+'<div><h2>Kariyer hikayem</h2><p>Hedeflerim, gelişimim ve kariyer yolculuğum.</p><span class="hub-story-arrow">›</span></div></button>'+
 section('Sonraki maç','calendar','<div class="hub-fixture">'+image('stadium')+'<div class="hub-fixture-content">'+fixtureCard()+link(flow(),'Maç gününe devam et','primary')+'</div></div>')+
 '<div class="hub-shortcuts">'+card('training','Antrenman','training')+card('objectives','Görevler','tasks')+card('achievements','Başarımlar','trophy')+card('transfers','Transfer merkezi','transfer')+card('health','Sağlık ve dinlenme','health')+card('profile','Futbolcu profili','profile')+'</div>'+
 section('Kariyer durumu','career','<div class="hub-status">'+stats.map(([name,n])=>'<div><span>'+esc(name)+'</span>'+meter(n)+'<b>'+esc(n)+' / 100</b></div>').join('')+'</div>')+
 '<details class="hub-more"><summary>Diğer kariyer seçenekleri <span>+</span></summary><div class="hub-extra">'+extra.filter(id=>menus[id]).map(id=>link(id)).join('')+'</div><p>Haftalık boş zaman: '+esc(s.days)+' / 3</p>'+b('Dinlen','rest')+'</details></div>';
}
