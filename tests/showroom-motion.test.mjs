import test from 'node:test';
import assert from 'node:assert/strict';
import { galleryWindow, adjacentIndex } from '../src/showroomMotion.js';

const cards=Array.from({length:6},(_,i)=>({start:i*110,width:100}));
test('gallery progress and visible range at start and end',()=>{
  assert.deepEqual(galleryWindow(0,320,650,cards),{start:true,end:false,first:1,last:3,fraction:0,coverage:320/650});
  assert.deepEqual(galleryWindow(330,320,650,cards),{start:false,end:true,first:4,last:6,fraction:1,coverage:320/650});
});
test('small gallery fits, clamps overscroll and reports full coverage',()=>{
  assert.deepEqual(galleryWindow(-10,320,210,cards.slice(0,2)),{start:true,end:true,first:1,last:2,fraction:0,coverage:1});
});
test('partially visible cards use half-visibility threshold',()=>{
  const result=galleryWindow(70,210,650,cards);
  assert.equal(result.first,2);
  assert.equal(result.last,3);
});
test('detail browsing never leaves its current collection',()=>{
  assert.equal(adjacentIndex(0,-1,5),0);
  assert.equal(adjacentIndex(0,1,5),1);
  assert.equal(adjacentIndex(4,1,5),4);
  assert.equal(adjacentIndex(-1,1,0),-1);
});
