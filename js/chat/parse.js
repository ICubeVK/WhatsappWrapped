import { Message, MessageType, EDITED_SUFFIX } from "./message.js";
import Chat from "./chat.js";

const MESSAGE_RE = /^(?<day>\d{2})\/(?<month>\d{2})\/(?<year>\d{2}),\s(?<hour>\d{2}):(?<minute>\d{2})\s-\s(?:(?<sender>.*?):\s)?(?<text>.*)$/s;

export function parseMessage(raw) {
    const m = MESSAGE_RE.exec(raw.trim());
    if (!m) {
        throw new Error(`unrecognised message format: ${raw}`);
    }

    const g = m.groups;
    const dateAndTime = new Date(
        2000 + Number(g.year),
        Number(g.month) - 1, // JS months are 0-based
        Number(g.day),
        Number(g.hour),
        Number(g.minute)
    );

    const sender = g.sender || '$system$';
    let text = (g.text ?? '').trim();
    let isEdited = false;

    let message_type;
    if (sender === '$system$') {
        message_type = MessageType.SYSTEM;
    } else if (text === 'null') {
        message_type = MessageType.SINGLE_VIEW_TEXT;
    } else if (text === '<Il messaggio vocale visualizzabile una volta è stato omesso>') {
        message_type = MessageType.SINGLE_VIEW_VOICE;
    } else if (text === 'In attesa del messaggio') {
        message_type = MessageType.ERROR;
    } else if (text === '<Media omessi>') {
        message_type = MessageType.MEDIA;
    } else if (text === '<Video note omitted>') {
        message_type = MessageType.VIDEO_NOTE;
    } else if (text === 'Hai eliminato questo messaggio.'
        || text === "Questo messaggio è stato eliminato.") {
        message_type = MessageType.DELETED;
    } else if (text.startsWith('SONDAGGIO:')) {
        message_type = MessageType.POLL;
    } else if (text.startsWith('EVENTO:')) {
        message_type = MessageType.EVENT;
    } else {
        message_type = MessageType.TEXT_FALLBACK;
    }

    if (text.endsWith(EDITED_SUFFIX)) {
        isEdited = true;
        text = text.slice(0, -EDITED_SUFFIX.length);
    }

    return new Message(dateAndTime, sender, message_type, isEdited, text);
}


export function parseChat(fileContent) {
    const chat = new Chat();
    const lines = fileContent.split(/\r?\n/);

    for (const line of lines) {
        const trimmed = line.trim();
        if (MESSAGE_RE.test(trimmed)) {
            chat.add(parseMessage(line));
        } else {
            chat.appendToLast(line);
        }
    }

    return chat;
}