// Runs against fera_dev inside a temporary schema, which is dropped afterwards.
import test, { after, before, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { cpSync, mkdtempSync, rmSync, writeFileSync, appendFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { connect } from '../db/connection.mjs';
import { migrate, pendingMigrations } from '../db/migrations.mjs';

const schema = 'test_' + randomBytes(6).toString('hex');
const migrations = fileURLToPath(new URL('../db/migrations/', import.meta.url));
let db, applied;

before(async () => {
  db = await connect();
  await db.query(`CREATE SCHEMA ${schema}`);
  await db.query(`SET search_path TO ${schema}`);
  applied = await migrate(db);
});
after(async () => {
  if (!db) return;
  await db.query(`DROP SCHEMA IF EXISTS ${schema} CASCADE`);
  await db.end();
});
// Each test is rolled back, so tests cannot affect each other.
beforeEach(() => db.query('BEGIN'));
afterEach(() => db.query('ROLLBACK'));

let counter = 0;
async function addProduct(fields = {}) {
  counter += 1;
  const row = { slug: 'piece-' + counter, reference_code: 'TEST-' + counter, name: 'Test piece', ...fields };
  const keys = Object.keys(row);
  const { rows } = await db.query(
    `INSERT INTO products (${keys}) VALUES (${keys.map((_, i) => '$' + (i + 1))}) RETURNING *`, Object.values(row));
  return rows[0];
}
const addPhoto = (productId, { refined = false, confirmed = false } = {}) => db.query(
  `INSERT INTO product_images (product_id, url_480, url_960, width, height, is_ai_refined, match_confirmed_at)
   VALUES ($1, 'a-480.webp', 'a-960.webp', 960, 1200, $2, $3)`, [productId, refined, confirmed ? new Date() : null]);
const ringsId = async () => (await db.query("SELECT id FROM categories WHERE slug = 'rings'")).rows[0].id;
const complete = async () => ({ category_id: await ringsId(), weight_grams: '4.125', price_inr: 45000 });
// Runs the commit-time checks without committing.
const checkNow = () => db.query('SET CONSTRAINTS ALL IMMEDIATE');
const violates = constraint => error => { assert.equal(error.constraint, constraint); return true; };

test('migrations apply once and include the approved defaults', async () => {
  assert.deepEqual(applied, ['001_initial_schema.sql', '002_default_content.sql']);
  assert.deepEqual(await pendingMigrations(db), []);
  const { rows } = await db.query('SELECT name FROM categories ORDER BY sort_order');
  assert.deepEqual(rows.map(r => r.name), ['Rings', 'Necklaces', 'Earrings', 'Bangles & Bracelets']);
  const { rows: [setting] } = await db.query("SELECT value FROM settings WHERE key = 'price_disclaimer'");
  assert.match(setting.value, /^Prices are approximate and rounded\..*today's price\.$/);
});

test('a product starts as a draft and needs only a name and identifiers', async () => {
  const product = await addProduct();
  await checkNow();
  assert.equal(product.status, 'draft');
  assert.equal(product.price_updated_at, null);
});

for (const field of ['category_id', 'weight_grams', 'price_inr']) {
  test(`publishing without ${field} fails`, async () => {
    const fields = await complete();
    await assert.rejects(addProduct({ ...fields, [field]: null, status: 'published' }), violates('products_publishable'));
  });
}

test('publishing needs a photo', async () => {
  await addProduct({ ...await complete(), status: 'published' });
  await assert.rejects(checkNow(), violates('products_published_photo'));
});

test('a complete product with a photo can be published', async () => {
  const product = await addProduct({ ...await complete(), status: 'published' });
  await addPhoto(product.id);
  await checkNow();
  assert.equal(product.weight_grams, '4.125');
});

test('an AI-refined photo must be confirmed before publishing', async () => {
  const product = await addProduct({ ...await complete(), status: 'published' });
  await addPhoto(product.id, { refined: true });
  await assert.rejects(checkNow(), violates('products_published_photo_confirmed'));
});

test('a confirmed AI-refined photo can be published', async () => {
  const product = await addProduct({ ...await complete(), status: 'published' });
  await addPhoto(product.id, { refined: true, confirmed: true });
  await checkNow();
});

test('the last photo of a published product cannot be removed', async () => {
  const product = await addProduct({ ...await complete(), status: 'published' });
  await addPhoto(product.id);
  await checkNow();
  await assert.rejects(db.query('DELETE FROM product_images'), violates('products_published_photo'));
});

test('deleting a published product removes its photos', async () => {
  const product = await addProduct({ ...await complete(), status: 'published' });
  await addPhoto(product.id);
  await checkNow();
  await db.query('DELETE FROM products WHERE id = $1', [product.id]);
  assert.equal((await db.query('SELECT 1 FROM product_images')).rowCount, 0);
});

test('the price date changes only when the price changes', async () => {
  const { id } = await addProduct({ price_inr: 45000 });
  // now() is fixed within a transaction, so move the stored date back first.
  await db.query("UPDATE products SET price_updated_at = '2020-01-01Z'");
  const year = async sql => (await db.query(sql + ' WHERE id = $1 RETURNING price_updated_at', [id])).rows[0].price_updated_at?.getUTCFullYear();
  assert.equal(await year("UPDATE products SET name = 'Renamed', price_inr = 45000"), 2020);
  assert.ok(await year('UPDATE products SET price_inr = 46000') > 2020);
  assert.equal(await year('UPDATE products SET price_inr = NULL'), undefined);
});

test('reference codes are unique regardless of letter case', async () => {
  await addProduct({ reference_code: 'FERA-RINGS-01' });
  await assert.rejects(addProduct({ reference_code: 'fera-rings-01' }), violates('products_reference_code_key'));
});

test('only one product can be the detail feature', async () => {
  await addProduct({ is_detail_feature: true });
  await assert.rejects(addProduct({ is_detail_feature: true }), violates('products_single_detail_feature'));
});

test('a category in use cannot be deleted', async () => {
  await addProduct({ category_id: await ringsId() });
  await assert.rejects(db.query("DELETE FROM categories WHERE slug = 'rings'"), violates('products_category_id_fkey'));
});

test('an edited or out-of-order migration is refused', async () => {
  const copy = mkdtempSync(path.join(tmpdir(), 'fera-migrations-'));
  try {
    cpSync(migrations, copy, { recursive: true });
    writeFileSync(path.join(copy, '000_late.sql'), 'SELECT 1;');
    await assert.rejects(pendingMigrations(db, copy), /000_late\.sql sorts before/);
    appendFileSync(path.join(copy, '001_initial_schema.sql'), '-- edited\n');
    await assert.rejects(pendingMigrations(db, copy), /was edited after it was applied/);
  } finally {
    rmSync(copy, { recursive: true });
  }
});

test('a failed migration leaves nothing behind', async () => {
  // migrate() manages its own transactions, so leave the one opened for this test.
  await db.query('ROLLBACK');
  const copy = mkdtempSync(path.join(tmpdir(), 'fera-migrations-'));
  try {
    cpSync(migrations, copy, { recursive: true });
    writeFileSync(path.join(copy, '999_broken.sql'), 'CREATE TABLE half_done (id int); SELECT 1/0;');
    await assert.rejects(migrate(db, copy), /999_broken\.sql failed and was rolled back/);
    const { rows: [row] } = await db.query("SELECT to_regclass('half_done') AS found");
    assert.equal(row.found, null);
    assert.deepEqual(await pendingMigrations(db), []);
  } finally {
    rmSync(copy, { recursive: true });
  }
});
