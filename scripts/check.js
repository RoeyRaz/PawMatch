const { readdirSync } = require('node:fs');
const { join } = require('node:path');
const { spawnSync } = require('node:child_process');
let count = 0;
function check(dir) {
    for (const item of readdirSync(dir, { withFileTypes: true })) {
        if (['node_modules', '.git'].includes(item.name)) continue;
        const path = join(dir, item.name);
        if (item.isDirectory()) check(path);
        else if (path.endsWith('.js')) {
            const run = spawnSync(process.execPath, ['--check', path], { encoding: 'utf8' });
            if (run.status !== 0) { process.stderr.write(run.stderr); process.exit(1); }
            count++;
        }
    }
}
check('.');
console.log(`Syntax checked ${count} JavaScript files`);
