const http = require('http');
const { startApp } = require('../src/index');

async function runTest() {
    const port = 4001;
    const { server, orchestrator } = await startApp(port);

    const payload = JSON.stringify({
        task: 'Create a summary of the multi-agent pipeline.',
    });
    const requestOptions = {
        hostname: '127.0.0.1',
        port,
        path: '/task',
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Content-Length': Buffer.byteLength(payload),
        },
    };

    const result = await new Promise((resolve, reject) => {
        const req = http.request(requestOptions, (res) => {
            let body = '';
            res.on('data', (chunk) => {
                body += chunk.toString();
            });
            res.on('end', () => {
                resolve({
                    statusCode: res.statusCode,
                    body: body ? JSON.parse(body) : null,
                });
            });
        });
        req.on('error', reject);
        req.write(payload);
        req.end();
    });

    console.log('Test result:', result);
    console.log('Agent names:', orchestrator.getAgentNames());
    console.log('History length:', orchestrator.getHistory().length);

    server.close();
    if (result.statusCode !== 200) {
        process.exit(1);
    }
}

runTest().catch((err) => {
    console.error('Test failure:', err);
    process.exit(1);
});
