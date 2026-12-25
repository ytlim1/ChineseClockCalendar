window.calendarArt = (() => {
    const animals = new Map([
        ['鼠', 'Rat'], ['牛', 'Ox'], ['虎', 'Tiger'], ['兔', 'Rabbit'],
        ['龙', 'Dragon'], ['龍', 'Dragon'], ['蛇', 'Snake'], ['马', 'Horse'],
        ['馬', 'Horse'], ['羊', 'Goat'], ['猴', 'Monkey'], ['鸡', 'Rooster'],
        ['雞', 'Rooster'], ['狗', 'Dog'], ['猪', 'Pig'], ['豬', 'Pig']
    ]);
    const seasons = ['spring', 'summer', 'autumn', 'winter'];

    function select(now, lunar) {
        const animal = animals.get(lunar.getYearShengXiao());
        const day = lunar.getDay();
        const festive = animal && lunar.getMonth() === 1 && day >= 1 && day <= 15;
        const minutes = now.getHours() * 60 + now.getMinutes();
        const slot = Math.floor(minutes / 5) % (festive ? 6 : 4);
        const name = seasons[slot] || animal.toLowerCase() + (slot === 4 ? '-ink' : '-festive');
        return { animal, name };
    }

    const layers = Array.from(document.querySelectorAll('.scenery img'));
    let current = '', requested = '', active = 0, generation = 0, retryAt = 0;

    async function display(name) {
        if (requested === name && performance.now() < retryAt) return;
        const token = ++generation;
        requested = name;
        retryAt = Infinity;
        if (name === current) return;

        // Decode away from the outgoing layer, even during a rapid clock change.
        const next = new Image();
        next.alt = '';
        try {
            next.src = './assets/backgrounds/' + name + '.webp';
            await next.decode();
            if (token !== generation) return;
            layers[1 - active].replaceWith(next);
            layers[1 - active] = next;
            // Establish the initial opacity before starting the transition.
            getComputedStyle(next).opacity;
            layers[active].classList.remove('visible');
            next.classList.add('visible');
            active = 1 - active;
            current = name;
        } catch {
            if (token === generation) retryAt = performance.now() + 30000;
        }
    }

    return { select, display };
})();
