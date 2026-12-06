export const climates={clear:{name:'Açık',grip:1,roll:.982,bounce:.47,wind:0,grass:0x39774b,sky:0x9ebac4},rain:{name:'Yağmur',grip:.91,roll:.989,bounce:.34,wind:2.8,grass:0x28563c,sky:0x748b99},snow:{name:'Kar',grip:.8,roll:.965,bounce:.25,wind:1.8,grass:0x9eb9ad,sky:0xc4d0d5},wind:{name:'Rüzgârlı',grip:.97,roll:.982,bounce:.47,wind:6,grass:0x39774b,sky:0x9aaebd}};
export const venues=[{name:'Riverside Arena',capacity:12000,style:'compact'},{name:'Crown Stadium',capacity:28000,style:'bowl'},{name:'Valley Park',capacity:18000,style:'open'},{name:'City Ground',capacity:36000,style:'tiered'}];
export function hashEnv(v){let h=2166136261;for(const c of String(v))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0}
export function conditions(year,week,home){const h=hashEnv(year+'-'+week+'-'+home),v=hashEnv(home);const weather=['clear','clear','rain','wind','snow'][h%5];return {weather,night:!!(h&16),windSign:h&32?-1:1,venue:v%venues.length}}
export function getClimate(id){return climates[id]||climates.clear}
export function environmentParams(c){return {weather:c?.weather||'clear',night:c?.night?'1':'0',windSign:String(c?.windSign===-1?-1:1),venue:String(c?.venue||0)}}
