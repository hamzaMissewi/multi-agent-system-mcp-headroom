const Agent = require('../agent');

class AssistantAgent extends Agent {
    async handleMessage(msg) {
        if (msg.body && msg.body.type === 'task') {
            const payload = String(msg.body.payload);
            const summary = `Assistant processed task: ${payload.slice(0, 120)}`;
            this.send('user', {
                type: 'response',
                payload: summary,
                originalSource: msg.from,
            });
            return;
        }

        console.log(
            `[${this.name}] received message from ${msg.from}:`,
            msg.body,
        );
    }
}

module.exports = AssistantAgent;
