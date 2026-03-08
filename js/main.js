import { DOM, cleanupDOM, randomPalette } from './shared/utils.js';
import { readTextFile, readTxtFromZip } from './drag/dragarea.js';
import { parseChat } from './chat/parse.js';
import { MessageType } from './chat/message.js';
import makePieChart from './chart/chart.js';

async function handleFile(file) {
    cleanupDOM()
    try {
        let text;
        let name = file.name.toLowerCase()
        if (name.endsWith('.txt')) {
            text = await readTextFile(file);
        } else if (name.endsWith('.zip')) {
            try {
                text = await readTxtFromZip(file);
            } catch (error) {
                throw new Error(`Not a WhatsApp chat!`)
            }
        } else {
            throw new Error(`Not a WhatsApp chat!`)
        }

        /* Remove invisible U+200E characters */
        text = text.replace(/\u200E/g, '')

        const chat = parseChat(text)
        DOM("#output").textContent = `
Total messages: ${chat.messages.length}
Text messages: ${chat.filterByType([MessageType.TEXT]).messages.length}
System messages: ${chat.filterByType([MessageType.SYSTEM]).messages.length}
Single view image messages: ${chat.filterByType([MessageType.SINGLE_VIEW_IMAGE]).messages.length}
Single view voice messages: ${chat.filterByType([MessageType.SINGLE_VIEW_VOICE]).messages.length}
Media messages: ${chat.filterByType([MessageType.MEDIA]).messages.length}
Sticker messages: ${chat.filterByType([MessageType.STICKER]).messages.length}
Photo messages: ${chat.filterByType([MessageType.PHOTO]).messages.length}
Video messages: ${chat.filterByType([MessageType.VIDEO]).messages.length}
Voice note messages: ${chat.filterByType([MessageType.VOICE_NOTE]).messages.length}
Video note messages: ${chat.filterByType([MessageType.VIDEO_NOTE]).messages.length}
Poll messages: ${chat.filterByType([MessageType.POLL]).messages.length}
Event messages: ${chat.filterByType([MessageType.EVENT]).messages.length}
Deleted messages: ${chat.filterByType([MessageType.DELETED]).messages.length}
Error messages: ${chat.filterByType([MessageType.ERROR]).messages.length}
        `;

        const chatData = new Map([
            // ['Total messages', chat.messages.length],
            ['Text messages', chat.filterByType([MessageType.TEXT]).messages.length],
            ['System messages', chat.filterByType([MessageType.SYSTEM]).messages.length],
            ['Single view image messages', chat.filterByType([MessageType.SINGLE_VIEW_IMAGE]).messages.length],
            ['Single view voice messages', chat.filterByType([MessageType.SINGLE_VIEW_VOICE]).messages.length],
            ['Media messages', chat.filterByType([MessageType.MEDIA]).messages.length],
            ['Sticker messages', chat.filterByType([MessageType.STICKER]).messages.length],
            ['Photo messages', chat.filterByType([MessageType.PHOTO]).messages.length],
            ['Video messages', chat.filterByType([MessageType.VIDEO]).messages.length],
            ['Voice note messages', chat.filterByType([MessageType.VOICE_NOTE]).messages.length],
            ['Video note messages', chat.filterByType([MessageType.VIDEO_NOTE]).messages.length],
            ['Poll messages', chat.filterByType([MessageType.POLL]).messages.length],
            ['Event messages', chat.filterByType([MessageType.EVENT]).messages.length],
            ['Deleted messages', chat.filterByType([MessageType.DELETED]).messages.length],
            ['Error messages', chat.filterByType([MessageType.ERROR]).messages.length],
        ]);
        makePieChart(chatData, DOM("#chart"));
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
