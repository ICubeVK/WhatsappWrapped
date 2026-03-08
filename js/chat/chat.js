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
            throw new Error(`Invalid message!\nraw: ${text}`)
        }
    }
    toJSON() {
        return JSON.stringify(this.messages.map(m => m.export()));
    }
    /**
     * Filters messages in this chat by user or type.
     * @param {Array} message_types - Can be null to not filter by them
     * @param {Array} users         - Can be null to not filter by them
     * @returns {Chat}
     */
    filter(message_types = null, users = null) {
        
        let layer1, layer2;

        // By messageType
        if (Array.isArray(message_types)) {
            layer1 = new Chat()
            message_types.forEach(mType => {
                this.messages.forEach(message => {
                    if (message.type === mType)
                        layer1.add(message)
                });
            })
        } else {
            layer1 = this.copy()
        }

        // By user
        if (users instanceof Array) {
            layer2 = new Chat()
            users.forEach(user => {
                layer1.messages.forEach(message => {
                    if (message.user === user)
                        layer2.add(message)
                });
            })
        } else {
            layer2 = layer1.copy()
        }
        return layer2
    }
    copy() {
        return new Chat(this.messages)
    }
}
