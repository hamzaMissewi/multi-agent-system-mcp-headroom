class Agent {
    constructor(name, orchestrator) {
        this.name = name;
        this.orchestrator = orchestrator;
    }

    // Called when the orchestrator dispatches a message to this agent
    async handleMessage(message) {
        // override in subclasses
        console.log(`[${this.name}] received message:`, message.body);
    }

    // Helper to send a message to another agent via orchestrator
    send(to, body) {
        this.orchestrator.send({ from: this.name, to, body });
    }
}

module.exports = Agent;
