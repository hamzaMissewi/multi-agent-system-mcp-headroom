const Orchestrator = require('./orchestrator');
const { createServer } = require('./server');
const UserAgent = require('./agents/user_agent');
const CompressorAgent = require('./agents/compressor_agent');
const AssistantAgent = require('./agents/assistant_agent');
const LoggerAgent = require('./agents/logger_agent');

function createApp() {
    const orchestrator = new Orchestrator();
    const user = orchestrator.register(new UserAgent('user'));
    const compressor = orchestrator.register(new CompressorAgent('compressor'));
    const assistant = orchestrator.register(new AssistantAgent('assistant'));
    const logger = orchestrator.register(new LoggerAgent('logger'));

    return {
        orchestrator,
        server: createServer(orchestrator),
        agents: { user, compressor, assistant, logger },
    };
}

async function startApp(port = process.env.PORT || 3000) {
    const app = createApp();
    return new Promise((resolve, reject) => {
        const server = app.server.listen(port, () => {
            console.log(
                `Multi-agent system listening on http://localhost:${port}`,
            );
            resolve({ server, orchestrator: app.orchestrator });
        });
        server.on('error', reject);
    });
}

if (require.main === module) {
    startApp().catch((err) => {
        console.error('Error starting multi-agent system:', err);
        process.exit(1);
    });
}

module.exports = { createApp, startApp };
