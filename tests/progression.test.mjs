import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,act} from '../src/career-core.mjs';
import {extend} from '../src/progression.mjs';
const state=()=>extend(fresh());
function play(s){if(s.world?.cup.pending)act(s,'extraCup',{choice:'skip'});if(s.world?.national.pending)act(s,'extraNational',{choice:'skip'});if(s.pyramid?.continental.pending)act(s,'extraContinental',{choice:'skip'});for(const op of ['journey','travel','locker','brief','warmup','kickoff'])act(s,op);const m=s.match;while(m.phase!=='done'){if(m.phase==='feed')act(s,'matchTick');else if(m.phase==='half')act(s,'half');else act(s,'shot',{result:m.chances[m.index].kind==='pass'?'pass':'goal'})}act(s,'finish');return m}
test('save migration',()=>{const s=state();assert.equal(s.player.injury,null);assert.equal(s.career.starts,0)});
test('weekly reward paid once',()=>{const s=state();act(s,'rest');act(s,'weeklyClaim',{id:'wrest'});assert.equal(s.player.money,1030);assert.throws(()=>act(s,'weeklyClaim',{id:'wrest'}))});
test('starter 90 minutes',()=>{const s=state();for(const k of Object.keys(s.player.stats))s.player.stats[k]=80;s.player.form=85;s.player.rel.coach=90;assert.equal(play(s).role,'starter');assert.equal(s.career.minutes,90)});
test('bench 35 minutes',()=>{const s=state();s.player.rel.coach=30;s.player.form=45;const m=play(s);assert.equal(m.role,'bench');assert.equal(m.chances.length,3);assert.equal(s.career.minutes,35)});
test('injured player misses fixture and recovers',()=>{const s=state();s.player.injury={name:'Kas zorlanması',weeks:1};assert.equal(play(s).role,'injured');assert.equal(s.career.matches,0);assert.equal(s.player.injury,null);assert.ok(Object.values(s.table).every(t=>t.p===1))});
test('reserve does not play',()=>{const s=state();for(const k of Object.keys(s.player.stats))s.player.stats[k]=20;s.player.form=20;s.player.rel.coach=10;assert.equal(play(s).role,'reserve');assert.equal(s.career.minutes,0)});
test('suspension expires',()=>{const s=state();s.player.bans=1;assert.equal(play(s).role,'suspended');assert.equal(s.player.bans,0)});
test('treatment and training restriction',()=>{const s=state();s.player.injury={name:'Kas',weeks:1};assert.throws(()=>act(s,'train',{id:'shot'}));act(s,'treatment');assert.equal(s.player.money,920);assert.equal(s.player.injury,null)});
test('achievement reward paid once',()=>{const s=state();s.career.matches=1;act(s,'claim',{id:'debut'});assert.equal(s.player.money,1100);assert.throws(()=>act(s,'claim',{id:'debut'}))});
test('season archive',()=>{const s=state();for(let i=0;i<14;i++)play(s);assert.equal(s.year,2027);assert.equal(s.seasonArchive.length,1);assert.equal(s.seasonArchive[0].year,2026)});
