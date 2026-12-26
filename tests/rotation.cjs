const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const context = {window: {}, document: {querySelectorAll: () => []}};
const source = path.join(__dirname, '../js/backgrounds.js');
vm.runInNewContext(fs.readFileSync(source, 'utf8'), context);
const {select} = context.window.calendarArt;
const seasons = ['spring', 'summer', 'autumn', 'winter'];
let checks = 0;
function check(month, day, sign, label, sequence) {
    const lunar = {getMonth: () => month, getDay: () => day, getYearShengXiao: () => sign};
    assert.strictEqual(select(new Date(2027, 1, 6), lunar).animal, label);
    for (let minute = 0; minute < 1440; minute++) {
        const expected = sequence[minute % sequence.length];
        for (const second of [0, 59]) {
            const now = new Date(2027, 1, 6, 0, minute, second);
            const actual = select(now, lunar).name;
            assert.strictEqual(actual, expected,
                `${sign} lunar ${month}/${day} minute ${minute} second ${second}: expected ${expected}, got ${actual}`);
            checks++;
        }
    }
}
const names = 'Rat Ox Tiger Rabbit Dragon Snake Horse Goat Monkey Rooster Dog Pig Dragon Horse Rooster Pig'.split(' ');
[...'鼠牛虎兔龙蛇马羊猴鸡狗猪龍馬雞豬'].forEach((sign, i) => {
    const animal = names[i].toLowerCase();
    const ink = animal + '-ink';
    const festive = animal + '-festive';
    for (const [month, day] of [[12, 30], [-1, 1], [1, 16], [2, 1]]) {
        check(month, day, sign, names[i], ['spring', 'summer', ink, 'autumn', 'winter', festive]);
    }
    for (const day of [1, 8, 15]) {
        check(1, day, sign, names[i], ['spring', ink, 'summer', festive, 'autumn', ink, 'winter', festive]);
    }
});
for (const day of [1, 16]) check(1, day, '?', undefined, seasons);
console.log(`Passed ${checks.toLocaleString('en-US')} artwork checks at seconds 0 and 59 across regular, Lunar New Year and fallback schedules.`);
