import { DOM } from './shared/utils.js';
import { readTextFile, readTxtFromZip } from './drag/dragarea.js';
import { parseChat } from './chat/parse.js';

async function handleFile(file) {
    let text;
    if (file.name.toLowerCase().endsWith('.txt')) {
        text = await readTextFile(file);
    } else {
        text = await readTxtFromZip(file);
    }
    const chat = parseChat(text)
    DOM("#output").textContent = chat.toJSON();
    /* TODO: Add the logic to show statistics */
}

/* ========== IO file logic ========== */
const card = DOM('#card');
const picker = DOM('#picker');

picker.addEventListener('change', async e => {
    const file = e.target.files[0];
    if (file) handleFile(file);
});

card.addEventListener('drop', e => {
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
});

card.addEventListener('click', () => picker.click());

// just a ui color changer
['dragenter', 'dragover'].forEach(ev =>
    card.addEventListener(ev, e => { e.preventDefault(); card.classList.add('dragover'); })
);
['dragleave', 'drop'].forEach(ev =>
    card.addEventListener(ev, e => { e.preventDefault(); card.classList.remove('dragover'); })
);
