const path = require('node:path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env'), quiet: true });
if (process.env.PAWMATCH_INTEGRATION !== '1' || !/^\w+_test$/.test(process.env.DB_NAME || '')) {
    console.error('Set PAWMATCH_INTEGRATION=1 and DB_NAME ending in _test. Use a dedicated test database.');
    process.exit(1);
}
const assert = require('node:assert/strict');
const db = require('../util/database');
const app = require('../app');
async function run() {
    const server = app.listen(0, '127.0.0.1');
    await new Promise(resolve => server.once('listening', resolve));
    const base = `http://127.0.0.1:${server.address().port}`;
    const inserted = [];
    const marker = 'PawMatch-test-' + Date.now();
    async function request(route, options) {
        const response = await fetch(base + route, options);
        return { status: response.status, body: await response.json() };
    }
    try {
        const payloads = {
            animals: { name: marker, type: 'כלב', age: 2, activityLevel: 'בינונית', environment: 'דירה', shelter: marker, costEstimate: '250-500' },
            shelters: { name: marker, region: 'שפלה', contactPhone: '050-0000000', email: 'test@example.com' }
        };
        for (const entity of ['animals', 'shelters']) {
            const created = await request('/api/' + entity, {
                method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payloads[entity])
            });
            // Remember a returned ID before assertions, so cleanup still runs on failure.
            if (Number.isSafeInteger(created.body.id) && created.body.id > 0) inserted.push([entity, created.body.id]);
            assert.equal(created.status, 201);
            assert.ok(Number.isSafeInteger(created.body.id));
            const found = await request(`/api/${entity}/${created.body.id}`);
            assert.equal(found.status, 200);
            assert.equal(found.body.name, marker);
            const [rows] = await db.execute(`SELECT name FROM ${entity} WHERE id = ?`, [created.body.id]);
            assert.equal(rows[0].name, marker);
            assert.equal((await request('/api/' + entity)).status, 200);
            const query = entity === 'animals' ? 'type=' + encodeURIComponent('כלב') : 'region=' + encodeURIComponent('שפלה');
            const searched = await request(`/api/${entity}/search?${query}`);
            assert.equal(searched.status, 200);
            assert.ok(searched.body.some(row => row.id === created.body.id));
            assert.equal((await request(`/api/${entity}/` + (entity === 'animals' ? 'featured' : 'summary'))).status, 200);
            assert.equal((await request(`/api/${entity}/invalid`)).status, 400);
            assert.equal((await request('/api/' + entity, {
                method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}'
            })).status, 400);
        }
        console.log('Real MySQL POST, GET, search, special routes, validation and SQL readback passed.');
    } finally {
        try {
            // Fixed table allowlist above; delete only rows created by this run.
            for (const [entity, id] of inserted) {
                await db.execute(`DELETE FROM ${entity} WHERE id = ? AND name = ?`, [id, marker]);
            }
        } finally {
            await new Promise(resolve => server.close(resolve));
            await db.end();
        }
    }
}
run().catch(error => {
    console.error('Integration failed:', error.code || error.message);
    process.exitCode = 1;
});
