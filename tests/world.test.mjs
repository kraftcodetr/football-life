import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,act,clubs,ranking} from '../src/career-core.mjs';
import {extend} from '../src/progression.mjs';
import {worldInit,leaders,canCall} from '../src/world.mjs';
function state(){const s=extend(fresh());worldInit(s,clubs);return s}
function play(s){if(s.world.cup.pending)act(s,'extraCup',{choice:'balanced'});if(s.world.national.pending)act(s,'extraNational',{choice:'balanced'});if(s.pyramid?.continental.pending)act(s,'extraContinental',{choice:'skip'});for(const a of ['journey','travel','locker','brief','warmup','kickoff'])act(s,a);const m=s.match;while(m.phase!=='done'){if(m.phase==='feed')act(s,'matchTick');else if(m.phase==='half')act(s,'half');else act(s,'shot',{result:m.chances[m.index].kind==='pass'?'pass':'goal'})}act(s,'finish')}
test('576 unique NPCs',()=>{const s=state();assert.equal(s.world.players.length,576);assert.equal(new Set(s.world.players.map(p=>p.id)).size,576)});
test('all league goals credited once',()=>{const s=state();play(s);assert.equal(s.world.matches.length,16);assert.equal(leaders(s).reduce((a,p)=>a+p.goals,0),ranking(s).reduce((a,t)=>a+s.table[t.id].gf,0))});
test('cup scheduled and played once',()=>{const s=state();for(let i=0;i<3;i++)play(s);assert.ok(s.world.cup.pending);assert.throws(()=>act(s,'journey'));act(s,'extraCup',{choice:'balanced'});assert.equal(s.world.cup.teams.length,4);assert.throws(()=>act(s,'extraCup',{choice:'balanced'}))});
test('national eligibility and energy cost',()=>{const s=state();s.world.national.pending=true;s.player.rep=30;assert.ok(canCall(s));act(s,'extraNational',{choice:'attack'});assert.equal(s.world.international.caps,1);assert.equal(s.player.energy,88);const t=state();t.world.national.pending=true;act(t,'extraNational',{choice:'attack'});assert.equal(t.world.international.caps,0)});
test('complete season archives both tournaments and awards',()=>{const s=state();for(let i=0;i<14;i++)play(s);assert.equal(s.year,2027);assert.equal(s.world.year,2027);assert.equal(s.world.awards.length,1);assert.ok(s.world.cupArchive[0].cup);assert.ok(s.world.cupArchive[0].national)});
test('existing save migration',()=>{const s=extend(fresh());s.week=4;act(s,'rest');assert.equal(s.world.year,s.year);assert.equal(s.week,4)});
