const fs = require('fs');
const path = require('path');

function single(text, pattern, label) {
    const matches = [...text.matchAll(pattern)];
    if (matches.length !== 1) {
        throw new Error('Expected exactly one ' + label + ', found ' + matches.length);
    }
    return matches[0][1].trim();
}

function checkVersions(html, worker) {
    const title = single(html, /<title\b[^>]*>([^<]*)<\/title>/gi, 'index.html title');
    const revision = single(html, /<div\b[^>]*\sclass=["']rev-tag["'][^>]*>([^<]*)<\/div>/gi, 'index.html revision');
    const cache = single(worker, /^\s*const\s+CACHE_NAME\s*=\s*['"]([^'"]+)['"]\s*;?\s*$/gm, 'sw.js CACHE_NAME');
    const match = revision.match(/^\d{4}-\d{2}-\d{2}-v(\d+)$/);
    if (!match) throw new Error('Expected YYYY-MM-DD-vN in .rev-tag, got ' + revision);

    const expectedTitle = 'Lunar Calendar V' + match[1];
    const expectedCache = 'lunar-clock-' + revision;
    if (title !== expectedTitle) {
        throw new Error('index.html title: expected "' + expectedTitle + '", got "' + title + '"');
    }
    if (cache !== expectedCache && !new RegExp('^' + expectedCache + '(-[a-zA-Z0-9]+)+$').test(cache)) {
        throw new Error('sw.js CACHE_NAME: expected ' + expectedCache + ' with optional suffix, got ' + cache);
    }
    return { title, revision, cache };
}

if (require.main === module) {
    const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
    console.log('Calendar versions agree:', checkVersions(read('index.html'), read('sw.js')));
}
module.exports = checkVersions;
