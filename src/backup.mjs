// Import only native Football Life JSON backups. Reject malformed values before rendering.
export function validateBackup(raw,clubs,catalog){
 if(typeof raw!=="string"||raw.length>8_000_000)throw Error("Yedek dosyası çok büyük.");
 let s;try{s=JSON.parse(raw)}catch{throw Error("Geçersiz JSON dosyası.")}
 const object=x=>x&&typeof x==="object"&&!Array.isArray(x);
 const integer=(x,a,b)=>Number.isInteger(x)&&x>=a&&x<=b;
 const num=(x,a,b)=>typeof x==="number"&&Number.isFinite(x)&&x>=a&&x<=b;
 const fail=()=>{throw Error("Desteklenmeyen veya bozuk Football Life kaydı.")};
 function inspect(x,depth=0){if(depth>24)fail();if(x===null||typeof x==="boolean")return;if(typeof x==="number"){if(!Number.isFinite(x)||Math.abs(x)>1e12)fail();return}if(typeof x==="string"){if(x.length>4000||/[<>&"'\x60]/.test(x))fail();return}if(Array.isArray(x)){if(x.length>10000)fail();x.forEach(v=>inspect(v,depth+1));return}if(!object(x))fail();for(const [k,v] of Object.entries(x)){if(!/^[\p{L}\p{N}_-]+$/u.test(k)||["__proto__","prototype","constructor"].includes(k))fail();inspect(v,depth+1)}}
 // Text values are escaped before display; native logs can contain apostrophes, so normalize those only for validation.
 const checked=JSON.parse(JSON.stringify(s));function normalize(x){if(Array.isArray(x))return x.map(normalize);if(object(x)){for(const k of Object.keys(x))x[k]=normalize(x[k]);return x}return typeof x==="string"?x.replace(/'/g,"’").replace(/"/g,"”"):x}
 inspect(normalize(checked));
 if(!object(s)||s.version!==2||!integer(s.year,2026,2100)||!integer(s.week,0,13)||!integer(s.days,0,3)||!integer(s.seed,0,4294967295))fail();
 const p=s.player;if(!object(p)||typeof p.name!=="string"||p.name.length>30||!clubs.some(c=>c.id===p.club)||!["ST","CM","RW","CB","GK"].includes(p.position)||!integer(p.age,16,40)||!num(p.money,0,1e10)||!num(p.wage,0,1e8))fail();
 for(const k of ["energy","morale","form","rep","ethics","risk","fitness","fatigue","health","bootWear"])if(!num(p[k],0,100))fail();
 for(const k of ["shot","pass","pace","tech","vision","stamina","defense","keeper"])if(!num(p.stats?.[k],0,100))fail();
 for(const k of ["coach","team","fans","family","agent"])if(!num(p.rel?.[k],0,100))fail();
 for(const k of ["goalBonus","assistBonus","contractEnd"])if(!num(p[k],0,1e9))fail();
 for(const [group,prop,owned] of [["boots","boot","ownedBoots"],["homes","home","ownedHomes"],["cars","car","ownedCars"]])if(!catalog[group].some(x=>x.id===p[prop])||!Array.isArray(p[owned])||p[owned].some(id=>!catalog[group].some(x=>x.id===id)))fail();
 if(!object(p.drinks)||!object(p.staff)||!catalog.agents.some(x=>x.id===p.agent)||!object(s.career)||!object(s.season)||!object(s.table)||!object(s.settings))fail();
 for(const c of clubs){if(!s.pyramid&&c.league&&!s.table[c.id])continue;for(const k of ["p","w","d","l","gf","ga","pts"])if(!num(s.table[c.id]?.[k],0,10000))fail();}if(s.pyramid){if(!object(s.pyramid.membership)||clubs.some(c=>!["north1","north2","anatolia1","anatolia2"].includes(s.pyramid.membership[c.id]))||["north1","north2","anatolia1","anatolia2"].some(id=>clubs.filter(c=>s.pyramid.membership[c.id]===id).length!==8)||!object(s.pyramid.continental)||!Array.isArray(s.pyramid.continental.teams)||!Array.isArray(s.pyramid.movements)||!Array.isArray(s.pyramid.champions)||!Array.isArray(s.pyramid.continentalArchive))fail();}
 for(const k of ["matches","goals","assists"])if(!num(s.career[k],0,1e8)||!num(s.season[k],0,1e8))fail();
 for(const k of ["history","inbox","offers","ledger"])if(!Array.isArray(s[k]))fail();
 for(const h of s.history)if(!object(h)||!num(h.rating,0,10)||!num(h.my,0,100)||!num(h.opp,0,100))fail();
 // Import completed checkpoints only. Do not import in-flight game or training state.
 if(s.match||s.journey||s.training)throw Error("Maç veya antrenman bittikten sonra alınan yedeği kullan.");
 // Advanced data is optional in older versions. Reject malformed containers.
 for(const k of ["trainingHistory","claimed","seasonArchive","posts","lifeEvents","transferHistory"])if(s[k]!==undefined&&!Array.isArray(s[k]))fail();
 if(s.world&&(!object(s.world)||!Array.isArray(s.world.players)||!object(s.world.stats)||!object(s.world.cup)||!object(s.world.national)||!Array.isArray(s.world.awards)||!Array.isArray(s.world.news)||!Array.isArray(s.world.cupArchive)))fail();
 return checked;
}