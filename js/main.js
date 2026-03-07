import { DOM } from './shared/utils.js';
import { readTextFile, readTxtFromZip } from './drag/dragarea.js';
import { parseChat } from './chat/parse.js';

async function handleFile(file) {
    cleanupDOM()
    try {
    let text;
    if (file.name.toLowerCase().endsWith('.txt')) {
        text = await readTextFile(file);
    } else {
        text = await readTxtFromZip(file);
    }
    const chat = parseChat(text)
    DOM("#output").textContent = chat.toJSON();
    /* TODO: Add the logic to show statistics */
    } catch (error) {
        DOM("#error_card").textContent = error.message;
    }
}

/* ========== IO file logic ========== */
const load_card = DOM('#load_card');
const picker = DOM('#picker');

picker.addEventListener('change', async e => {
    const file = e.target.files[0];
    if (file) handleFile(file);
});

load_card.addEventListener('drop', e => {
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
});

load_card.addEventListener('click', () => picker.click());

// just a ui color changer
['dragenter', 'dragover'].forEach(ev =>
    load_card.addEventListener(ev, e => { e.preventDefault(); load_card.classList.add('dragover'); })
);
['dragleave', 'drop'].forEach(ev =>
    load_card.addEventListener(ev, e => { e.preventDefault(); load_card.classList.remove('dragover'); })
);
