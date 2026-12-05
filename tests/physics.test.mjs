import test from 'node:test';import assert from 'node:assert/strict';import {simulate,launch,advance} from '../src/physics.mjs';
test('centered moderate strike scores',()=>assert.equal(simulate({power:65,target:0}).result,'goal'));
test('wide shot misses',()=>assert.equal(simulate({power:65,target:4.6}).result,'miss'));
test('side contact produces mirrored curve',()=>{const a=simulate({power:70,u:.7,wind:0}),b=simulate({power:70,u:-.7,wind:0});assert.ok(Math.abs(a.x+b.x)<1e-8);assert.ok(Math.abs(a.x)>0.4)});
test('lower contact raises launch angle',()=>assert.ok(launch({v:.7}).vy>launch({v:-.7}).vy));
test('physics deterministic',()=>assert.deepEqual(simulate({power:82,u:.2,v:.1}),simulate({power:82,u:.2,v:.1})));
test('finished state does not change',()=>{const s=simulate({});const snapshot={...s};advance(s);assert.deepEqual(s,snapshot)});