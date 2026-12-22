/* Contact form for lets-build/index.html.
   The site is static, so the form opens the visitor's email app with the message filled in. */
(function () {
    'use strict';

    const TO = 'sreedeepghosh2005yt@gmail.com';
    const $ = (id) => document.getElementById(id);
    const form = $('build-form');
    const after = $('after');
    const phone = $('phone');
    const lcdText = $('lcd-text');
    const lcdBox = lcdText.closest('.lcd-text');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');

    /* The phone screen shows what the visitor types */
    function drawScreen() {
        const name = form.elements.name.value.trim();
        const message = form.elements.message.value;
        $('lcd-from').textContent = name || 'New message';
        $('lcd-count').textContent = message.length;
        lcdText.textContent = message || 'So, what are we building?';
        lcdBox.scrollTop = lcdBox.scrollHeight;
    }

    function buzz() {
        if (still.matches || !phone.animate) return;
        phone.animate(
            [{ translate: '0' }, { translate: '-5px 2px' }, { translate: '5px -2px' }, { translate: '0' }],
            { duration: 90, iterations: 6 }
        );
    }

    function showAfter(text) {
        const line = document.createElement('p');
        line.textContent = 'Your email app should be open now. If nothing happened, copy the message and send it to ' + TO + '.';
        const copy = document.createElement('button');
        copy.type = 'button';
        copy.textContent = 'Copy the message';
        copy.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(text);
                copy.textContent = 'Copied';
            } catch (err) {
                copy.textContent = 'Copy failed. Select the text in the form instead.';
            }
        });
        after.replaceChildren(line, copy);
    }

    form.addEventListener('input', drawScreen);
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = form.elements.name.value.trim();
        const email = form.elements.email.value.trim();
        const text = form.elements.message.value.trim() + '\n\n' + name + '\n' + email;
        buzz();
        showAfter(text);
        window.location.href = 'mailto:' + TO +
            '?subject=' + encodeURIComponent('Let’s build something: ' + name) +
            '&body=' + encodeURIComponent(text.replace(/\r?\n/g, '\r\n'));
    });

    drawScreen();
    if (document.fonts) document.fonts.ready.then(drawScreen);
})();
