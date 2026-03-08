import { Message, MessageType, EDITED_SUFFIX } from "./message.js";
import Chat from "./chat.js";

const ANDROID_MESSAGE_RE = /^(?<day>\d{2})\/(?<month>\d{2})\/(?<year>\d{2}),\s(?<hour>\d{2}):(?<minute>\d{2})\s-\s(?:(?<sender>.*?):\s)?(?:(?<text>.*))?$/s;
const IOS_MESSAGE_RE = /^\[(?<day>\d{2})\.(?<month>\d{2})\.\d\d(?<year>\d{2}),\s(?<hour>\d{2}):(?<minute>\d{2}):(?<second>\d{2})\]\s(?<sender>.*?):\s(?:(?<text>.*))?$/;

export function parseMessage(raw, pattern) {
    const rawMatch = pattern.exec(raw.trim());
    if (!rawMatch) {
        throw new Error(`unrecognised message format: ${raw}`);
    }

    const g = rawMatch.groups;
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
        message_type = MessageType.SINGLE_VIEW_IMAGE;
    } 
    else if (text === 'In attesa del messaggio') {
        message_type = MessageType.ERROR;
    } else if (text.startsWith("<") && text.endsWith(">")) {
        if (text === '<Il messaggio vocale visualizzabile una volta è stato omesso>')
            message_type = MessageType.SINGLE_VIEW_VOICE;
        else if (text === '<Video note omitted>')
            message_type = MessageType.VIDEO_NOTE;

        // When exported with media
        else if (text.includes("STICKER")) 
            message_type = MessageType.STICKER;
        else if (text.includes("PHOTO")) 
            message_type = MessageType.PHOTO;
        else if (text.includes("AUDIO")) 
            message_type = MessageType.VOICE_NOTE;
        else if (text.includes("VIDEO")) 
            message_type = MessageType.VIDEO;

        // If not exported with media but is media
        else
            message_type = MessageType.MEDIA;
    } else if (text === 'Hai eliminato questo messaggio.'
        || text === "Questo messaggio è stato eliminato.") {
        message_type = MessageType.DELETED;
        isEdited = true; // if deleted, it's obviusly edited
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
    const MFL = RE => RE.test(lines[0].trim())
    
    /* Check if it's a valid chat and choose the regex pattern */
    let message_re;
    if (MFL(ANDROID_MESSAGE_RE)) {
        message_re = ANDROID_MESSAGE_RE;
    }
    else if (MFL(IOS_MESSAGE_RE)) {
        message_re = IOS_MESSAGE_RE
    } else {
        throw new Error(`Not a WhatsApp chat!`)
    }

    /* Parse using the pattern */
    lines.forEach(line => {
        if (message_re.test(line.trim())) {
            chat.add(parseMessage(line, message_re));
        } else {
            chat.appendToLast(line);
        }
    });

    return chat;
}