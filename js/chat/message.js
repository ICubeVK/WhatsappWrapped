export const MessageType = Object.freeze({
    TEXT_FALLBACK: "TEXT_FALLBACK",
    SYSTEM: "SYSTEM",
    SINGLE_VIEW_IMAGE: "SINGLE_VIEW_IMAGE",
    SINGLE_VIEW_VOICE: "SINGLE_VIEW_VOICE",
    MEDIA: "MEDIA",
    STICKER: "STICKER",
    PHOTO: "PHOTO",
    VIDEO: "VIDEO",
    VOICE_NOTE: "VOICE_NOTE",
    VIDEO_NOTE: "VIDEO_NOTE",
    POLL: "POLL",
    EVENT: "EVENT",
    DELETED: "DELETED",
    ERROR: "ERROR"
});


export const EDITED_SUFFIX = '<Questo messaggio è stato modificato>';

export class Message {
    constructor(dateAndTime, user, messageType, isEdited, text) {
        // dateAndTime: Date or parseable value
        this.datetime = dateAndTime instanceof Date
            ? dateAndTime
            : new Date(dateAndTime);
        this.user = user;
        this.type = messageType; // e.g. MessageType.MEDIA
        this.is_edited = Boolean(isEdited);
        this.text = String(text ?? '');
    }

    toString() {
        // similar to Python __str__, use type name if available
        const typeName = this.type && this.type.name ? this.type.name : String(this.type);
        return `${this.datetime} | ${this.user} | ${typeName} | ${this.text} | Edited: ${this.is_edited}`;
    }

    export() {
        // returns a plain object suitable for JSON serialization
        return {
            datetime: this.datetime.toString(),
            user: this.user,
            type: this.type,
            edited: this.is_edited,
            text: this.text
        };
    }

    appendText(more) {
        const rstrip = string => string.replace(/\s*\n?$/, '')
        const newPart = rstrip(more ?? ''); // rstrip equivalent
        this.text = this.text + '\n' + newPart;

        // If text starts with the edited prefix, mark edited and remove the prefix.
        if (this.text.endsWith(EDITED_SUFFIX)) {
            this.is_edited = true;
            this.text = this.text.slice(0, -EDITED_SUFFIX.length);
        }
    }
}