// Small function to get nodes in the DOM
const DOM = to_get => document.querySelector(to_get);
const log = txt => DOM('#log').textContent += txt + '\n';

/* ========== Reading logic ========== */
function readTextFile(file) {
    return new Promise((resolve, reject) => {
        if (!file.name.toLowerCase().endsWith('.txt'))
            return reject(new Error('Only .txt files allowed'));

        const r = new FileReader();
        r.onload = () => resolve(r.result);
        r.onerror = () => reject(r.error);
        r.readAsText(file);
    });
}

async function readTxtFromZip(zipFile) {
    // 1. turn the raw File into a JSZip instance; 2. loadAsync returns a promise -> await waits until done
    const zip = await JSZip.loadAsync(zipFile);
    const txtEntries = Object.values(zip.files) // zip.files is an object whose values are zip entries
        .filter(
            f => !f.dir                                     // skip folders
                && f.name.split('/').length === 1           // the root one
                && f.name.toLowerCase().endsWith('.txt')    // only .txt
        );
    return txtEntries[0].async('string'); // turn that zip entry into a JS string
}

async function handleFile(file) {
    let text;
    if (file.name.toLowerCase().endsWith('.txt')) {
        text = await readTextFile(file);
    } else {
        text = await readTxtFromZip(file);
    }
    DOM("#output").textContent = text;
}

/* ========== IO file logic ========== */
const card = DOM('#card');
const picker = DOM('#picker');

picker.addEventListener('change', async e => {
    const file = e.target.files[0];
    if (file) handleFile(file);
});

card.addEventListener('click', () => DOM('#picker').click());

card.addEventListener('drop', e => {
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
});

// just a ux color changer
['dragenter', 'dragover'].forEach(ev =>
    card.addEventListener(ev, e => { e.preventDefault(); card.classList.add('dragover'); })
);
['dragleave', 'drop'].forEach(ev =>
    card.addEventListener(ev, e => { e.preventDefault(); card.classList.remove('dragover'); })
);

