const Agent = require('../agent');

class UserAgent extends Agent {
    async handleMessage(msg) {
        if (msg.body && msg.body.type === 'response') {
            console.log(
                `[${this.name}] received assistant response:`,
                msg.body.payload,
            );
            this.send('logger', {
                type: 'response',
                from: msg.from,
                payload: msg.body.payload,
            });
            return;
        }

        if (msg.body && msg.body.type === 'task') {
            console.log(
                `[${this.name}] received task from ${msg.from}:`,
                msg.body.payload,
            );
            this.send('logger', {
                type: 'task',
                from: msg.from,
                payload: msg.body.payload,
            });
            this.send('compressor', msg.body);
            return;
        }

        console.log(
            `[${this.name}] received message from ${msg.from}:`,
            msg.body,
        );
    }

    submitTask(task) {
        this.send('compressor', {
            type: 'task',
            payload: task,
        });
    }
}

module.exports = UserAgent;
