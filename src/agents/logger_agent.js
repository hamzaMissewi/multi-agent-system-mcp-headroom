const Agent = require('../agent');

class LoggerAgent extends Agent {
    async handleMessage(msg) {
        const body =
            typeof msg.body === 'object'
                ? JSON.stringify(msg.body, null, 2)
                : String(msg.body);
        console.log(
            `[${this.name}] from=${msg.from} to=${msg.to} body=${body}`,
        );
    }
}

module.exports = LoggerAgent;
