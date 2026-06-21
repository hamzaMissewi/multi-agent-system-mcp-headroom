const Agent = require('../agent');
const { compressMessages } = require('../headroom');

class CompressorAgent extends Agent {
    async handleMessage(msg) {
        if (msg.body && msg.body.type === 'task') {
            console.log(
                `[${this.name}] compressing task payload from ${msg.from}`,
            );
            const payload = String(msg.body.payload);
            const compressed = await compressMessages(
                [{ role: 'tool', content: payload }],
                { model: 'claude-sonnet-4-6' },
            );

            this.send('assistant', {
                type: 'task',
                payload: payload,
                compressed,
            });
            return;
        }

        console.log(
            `[${this.name}] received message from ${msg.from}:`,
            msg.body,
        );
    }
}

module.exports = CompressorAgent;
