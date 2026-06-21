const EventEmitter = require('events');

class Orchestrator extends EventEmitter {
    constructor() {
        super();
        this.agents = new Map();
        this.queue = [];
        this.history = [];
        this.running = false;
    }

    register(agent) {
        agent.orchestrator = this;
        this.agents.set(agent.name, agent);
        return agent;
    }

    send(message) {
        // message: { from, to, body }
        const entry = {
            timestamp: new Date().toISOString(),
            ...message,
        };
        this.history.push(entry);
        this.queue.push(message);
    }

    async run() {
        this.running = true;
        while (this.queue.length > 0) {
            const msg = this.queue.shift();
            const agent = this.agents.get(msg.to);
            if (!agent) {
                console.warn(`No agent registered with name: ${msg.to}`);
                continue;
            }
            try {
                await agent.handleMessage(msg);
            } catch (err) {
                console.error(`Error in agent ${agent.name}:`, err);
            }
        }
        this.running = false;
    }

    getAgentNames() {
        return Array.from(this.agents.keys());
    }

    getHistory() {
        return this.history.slice();
    }
}

module.exports = Orchestrator;
