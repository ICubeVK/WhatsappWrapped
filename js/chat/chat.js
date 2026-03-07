export default class Chat {
    constructor(messages = []) {
        this.messages = messages;
    }
    add(message) {
        this.messages.push(message);
    }
    appendToLast(text) {
        // If there is no previous message, error out
        const last = this.messages[this.messages.length - 1];
        if (last) {
            last.appendText(text);
        } else {
            throw new Error(`Previous message doesn't exist! (raw: ${text})`)
        }
    }
    toJSON() {
        return JSON.stringify(this.messages.map(m => m.export()));
    }
}
