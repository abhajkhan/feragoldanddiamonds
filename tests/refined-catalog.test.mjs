import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync } from 'node:fs';
import { catalog } from '../src/catalog.js';
import { refinedCatalog, refinedFeaturedKeys, refinedOccasionKeys } from '../src/refinedCatalog.js';

test('curated previews and originals remain separate', () => {
  assert.equal(catalog.length,20);
  assert.equal(refinedCatalog.length,29);
  assert.equal(new Set(refinedCatalog.map(p=>p.previewCode)).size,29);
  assert.equal(new Set(refinedCatalog.map(p=>p.key)).size,29);
  const categories=Object.fromEntries(['Rings','Necklaces','Bangles & Bracelets','Earrings'].map(c=>[c,refinedCatalog.filter(p=>p.category===c).length]));
  assert.deepEqual(categories,{'Rings':5,'Necklaces':6,'Bangles & Bracelets':6,'Earrings':12});
  for (const item of refinedCatalog) {
    assert.ok(!item.reference && !item.id);
    if (item.sourceKey) assert.ok(catalog.some(p=>p.key===item.sourceKey && p.category===item.category));
    if (item.category==='Earrings') assert.equal(item.sourceKey,null);
    for (const name of [item.image,item.thumbnail]) {
      const path='public/assets/'+name;
      assert.ok(existsSync(path),name);
      assert.ok(statSync(path).size<150_000,name);
    }
  }
  for(const p of catalog) assert.ok(existsSync('public/assets/'+p.image),p.key);
  for(const key of [...refinedFeaturedKeys,...refinedOccasionKeys]) assert.ok(refinedCatalog.some(p=>p.key===key));
});
