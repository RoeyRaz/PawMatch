const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const calls = [];
let result = [];
let failure = false;
const dbPath = require.resolve('../util/database');
require.cache[dbPath] = { id: dbPath, filename: dbPath, loaded: true, exports: {
    execute: async (sql, params) => {
        calls.push({ sql, params });
        if (failure) throw Object.assign(new Error('private SQL details'), { code: 'TEST_DB_ERROR' });
        return [result];
    }
} };
const app = require('../app');
let server, base;
before(async () => {
    server = app.listen(0, '127.0.0.1');
    await new Promise(resolve => server.once('listening', resolve));
    base = `http://127.0.0.1:${server.address().port}`;
});
after(() => new Promise(resolve => server.close(resolve)));
async function request(path, options) {
    const response = await fetch(base + path, options);
    return { status: response.status, body: await response.json(), location: response.headers.get('location') };
}
const animal = { name: 'ניסוי', type: 'כלב', age: 0, activityLevel: 'נמוכה', environment: 'דירה', shelter: 'עמותה', costEstimate: '250-500' };
const shelter = { name: 'עמותה', region: 'שפלה', contactPhone: '050-1111111', email: 'test@example.com' };
const post = body => ({ method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

test('all fourteen API routes dispatch through models', async () => {
    result = [{ id: 1, region: 'שפלה' }];
    for (const entity of ['animals', 'shelters']) {
        const special = entity === 'animals' ? 'featured' : 'summary';
        for (const path of ['', '/' + special, '/search', '/1']) {
            assert.equal((await request('/api/' + entity + path)).status, 200);
        }
        for (const method of ['PUT', 'DELETE']) {
            const response = await request('/api/' + entity + '/1', { method });
            assert.equal(response.status, 501);
            assert.match(response.body.message, /not implemented/i);
        }
        result = { insertId: 123 };
        const response = await request('/api/' + entity, post(entity === 'animals' ? animal : shelter));
        assert.equal(response.status, 201);
        assert.equal(response.body.id, 123);
        assert.match(response.body.message, /added successfully/);
        assert.match(calls.at(-1).sql, /^INSERT /);
        result = [{ id: 1, region: 'שפלה' }];
    }
});
test('invalid and missing ids, unknown route', async () => {
    result = [];
    for (const entity of ['animals', 'shelters']) {
        for (const id of ['0', '-1', 'abc', '1.5', '2147483648']) {
            assert.equal((await request(`/api/${entity}/${id}`)).status, 400);
        }
        assert.equal((await request(`/api/${entity}/999`)).status, 404);
    }
    assert.equal((await request('/missing')).status, 404);
});
test('body validation rejects malformed, missing and oversized fields before SQL', async () => {
    const count = calls.length;
    for (const body of [null, [], {}, { ...animal, age: -1 }, { ...animal, age: '2' },
        { ...animal, name: ' ' }, { ...animal, costEstimate: 'x'.repeat(31) }]) {
        assert.equal((await request('/api/animals', post(body))).status, 400);
    }
    for (const body of [{}, { ...shelter, email: 'invalid' }, { ...shelter, region: 'x'.repeat(101) }]) {
        assert.equal((await request('/api/shelters', post(body))).status, 400);
    }
    assert.equal((await request('/api/animals', { ...post({}), body: '{bad' })).status, 400);
    assert.equal((await request('/api/animals', post({ name: 'x'.repeat(110000) }))).status, 413);
    assert.equal(calls.length, count);
});
test('search parameters stay separate from SQL and wildcard characters remain literal', async () => {
    result = [];
    assert.equal((await request('/api/animals/search?type=' + encodeURIComponent("כלב%_!'"))).status, 200);
    assert.deepEqual(calls.at(-1).params, ["כלב%_!'", "כלב%_!'"]);
    assert.equal((await request('/api/shelters/search?region=' + encodeURIComponent("שפלה' OR 1=1"))).status, 200);
    assert.deepEqual(calls.at(-1).params, ["שפלה' OR 1=1"]);
    for (const path of ['/api/animals/search?type=a&type=b', '/api/shelters/search?region=a&region=b']) {
        assert.equal((await request(path)).status, 400);
    }
});
test('database failures return generic 500 without SQL leakage', async () => {
    failure = true;
    try {
        for (const entity of ['animals', 'shelters']) {
            const response = await request('/api/' + entity);
            assert.equal(response.status, 500);
            assert.match(response.body.message, /^Failed to fetch /);
            assert.ok(!JSON.stringify(response.body).includes('private SQL'));
        }
    } finally { failure = false; }
});
