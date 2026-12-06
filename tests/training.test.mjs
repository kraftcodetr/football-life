import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,act,clubs,catalog} from '../src/career-core.mjs';
import {extend} from '../src/progression.mjs';
import {worldInit} from '../src/world.mjs';
import {lifeInit} from '../src/life-engine.mjs';
import {trainingInit,configs} from '../src/training-engine.mjs';
import {validateBackup} from '../src/backup.mjs';
function state(){const s=trainingInit(lifeInit(extend(fresh())));worldInit(s,clubs);return s}
function answer(s){const c=configs[s.training.id];return c.mode==='ball'?(c.kind==='pass'?'pass':'goal'):c.mode==='choice'?s.training.target:s.training.center}
test('all eight interactive drills',()=>{for(const id of Object.keys(configs)){const s=state(),old=s.player.stats[id];act(s,'trainingStart',{id});assert.equal(s.days,2);assert.equal(s.player.energy,85);for(let i=0;i<3;i++)act(s,'trainingAnswer',{answer:answer(s)});act(s,'trainingFinish');assert.equal(s.player.stats[id],old+3);assert.equal(s.trainingRecords[id].best,100);assert.equal(s.training,null)}});
test('failed shots grant no skill increase',()=>{const s=state(),old=s.player.stats.shot;act(s,'trainingStart',{id:'shot'});for(let i=0;i<3;i++)act(s,'trainingAnswer',{answer:'miss'});act(s,'trainingFinish');assert.equal(s.player.stats.shot,old)});
test('active training blocks early rewards and other activities',()=>{const s=state();act(s,'trainingStart',{id:'pass'});for(const op of ['trainingFinish','journey','rest'])assert.throws(()=>act(s,op));act(s,'trainingCancel');assert.equal(s.player.energy,85)});
test('native backup round trip and unsafe markup rejected',()=>{const s=state();assert.equal(validateBackup(JSON.stringify(s),clubs,catalog).world.players.length,576);s.player.name='<script>';assert.throws(()=>validateBackup(JSON.stringify(s),clubs,catalog))});
test('unfinished training backup rejected',()=>{const s=state();act(s,'trainingStart',{id:'shot'});assert.throws(()=>validateBackup(JSON.stringify(s),clubs,catalog))});
test('trajectory stored in match report',()=>{const s=state();for(const a of ['journey','travel','locker','brief','warmup','kickoff'])act(s,a);while(s.match.phase!=='done'){const m=s.match;if(m.phase==='feed')act(s,'matchTick');else if(m.phase==='half')act(s,'half');else act(s,'shot',{result:m.chances[m.index].kind==='pass'?'pass':'goal',trajectory:[[0,.1,18],[1,1,0]]})}act(s,'finish');assert.ok(s.last.replays.length>0);assert.equal(s.last.replays[0].points.length,2)});
