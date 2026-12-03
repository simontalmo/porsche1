import test from 'node:test';
import assert from 'node:assert/strict';
import { materialPixel, photoMasks, createPhotoRenderer } from '../js/studio-renderer.js';
import { models } from '../js/data.js';

test('material shading preserves dark-to-light order for every selectable finish',()=>{
 for(const colour of ['#345345','#b8b9b8','#7b263e','#c9c6bc','#242627']){
  const dark=materialPixel(35,35,35,colour);
  const light=materialPixel(180,180,180,colour);
  assert.ok(light.every((v,i)=>v>dark[i]));
  for(const v of [...dark,...light])assert.ok(Number.isInteger(v)&&v>=0&&v<=255);
 }
 assert.ok(materialPixel(100,100,100,'#7b263e')[0]>materialPixel(100,100,100,'#7b263e')[1]);
 assert.ok(materialPixel(100,100,100,'#345345')[1]>materialPixel(100,100,100,'#345345')[0]);
});

test('each model has its own paint, protected regions and two wheel masks',()=>{
 for(const model of models){
  const mask=photoMasks[model.id];
  assert.ok(mask.body.startsWith('M'));
  assert.ok(mask.holes.length>=6);
  assert.equal(mask.wheels.length,2);
  assert.ok(mask.size.every(n=>n>0));
 }
});

test('a failed image reports failure without losing the image fallback',async()=>{
 const OriginalImage=globalThis.Image;
 globalThis.Image=class{set src(value){queueMicrotask(()=>this.onerror());}};
 const states=[],fallback={},canvas={};
 try{
  await createPhotoRenderer(canvas,fallback,state=>states.push(state))(models[0],{color:'#345345'},{interior:'black'},'exterior');
  assert.deepEqual(states,['loading','error']);
  assert.equal(fallback.src,models[0].image);
  assert.equal(fallback.hidden,false);
  assert.equal(canvas.hidden,true);
 }finally{globalThis.Image=OriginalImage;}
});
