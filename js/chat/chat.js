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
    filterByUser(users) {
        if (!(Array.isArray(users))) 
            throw new Error("Users should be an array!")

        let filtered = new Chat()
        users.forEach(user => {
            this.messages.forEach(msg => {
                if (msg.user === user)
                    filtered.add(msg)
            });
        })
        return filtered
    }
    filterByType(message_types) {
        if (!(Array.isArray(message_types))) 
            throw new Error("message_types should be an array!")

        let filtered = new Chat()
        message_types.forEach(type => {
            this.messages.forEach(msg => {
                if (msg.type === type)
                    filtered.add(msg)
            });
        })
        return filtered
    }
    filterByEdited(is_edited = true) {
        if (typeof is_edited !== 'boolean') 
            throw new Error("is_edited should be a boolean!")

        return new Chat(
            this.messages.filter(msg =>
                msg.is_edited === is_edited
            )
        )
    }
    filterByDate(startDate, endDate) {
        if (!(startDate instanceof Date && endDate instanceof Date)) {
            throw new Error("startDate and endDate should be Date instances");
        }
        if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
            throw new Error("startDate or endDate is an invalid Date");
        }

        const [from, to] = startDate <= endDate
            ? [startDate, endDate]
            : [endDate, startDate];

        return new Chat(
            this.messages.filter(msg => 
                from <= msg.datetime && msg.datetime <= to
            )
        );
    }
    copy() {
        return new Chat(this.messages)
    }
}
