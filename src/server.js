const http = require('http');
const fs = require('fs');
const path = require('path');

const FRONTEND_INDEX = path.join(__dirname, 'frontend', 'index.html');

function parseJsonBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';
        req.on('data', (chunk) => {
            body += chunk.toString();
        });
        req.on('end', () => {
            if (!body) {
                resolve(null);
                return;
            }
            try {
                resolve(JSON.parse(body));
            } catch (err) {
                reject(new Error('Invalid JSON body'));
            }
        });
        req.on('error', reject);
    });
}

function sendJson(res, payload, status = 200) {
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(payload));
}

function sendStaticFile(res, filePath, contentType) {
    fs.readFile(filePath, (err, data) => {
        if (err) {
            sendJson(res, { error: 'Frontend file not found' }, 500);
            return;
        }
        res.writeHead(200, { 'Content-Type': contentType });
        res.end(data);
    });
}

function createServer(orchestrator) {
    const server = http.createServer(async (req, res) => {
        const { method, url } = req;

        if (method === 'GET' && url === '/') {
            return sendStaticFile(res, FRONTEND_INDEX, 'text/html');
        }

        if (method === 'GET' && url === '/status') {
            return sendJson(res, {
                status: 'ok',
                agents: orchestrator.getAgentNames(),
            });
        }

        if (method === 'GET' && url === '/agents') {
            return sendJson(res, {
                agents: orchestrator.getAgentNames(),
            });
        }

        if (method === 'GET' && url === '/history') {
            return sendJson(res, orchestrator.getHistory());
        }

        if (method === 'POST' && url === '/task') {
            try {
                const body = await parseJsonBody(req);
                if (!body || typeof body.task !== 'string') {
                    return sendJson(
                        res,
                        { error: 'Request body must include a "task" string.' },
                        400,
                    );
                }

                orchestrator.send({
                    from: 'http',
                    to: 'user',
                    body: { type: 'task', payload: body.task },
                });
                await orchestrator.run();
                return sendJson(res, {
                    status: 'task accepted',
                    queueLength: orchestrator.queue.length,
                    historySize: orchestrator.getHistory().length,
                });
            } catch (err) {
                return sendJson(res, { error: err.message }, 400);
            }
        }

        if (method === 'POST' && url === '/send') {
            try {
                const body = await parseJsonBody(req);
                if (!body || typeof body.to !== 'string') {
                    return sendJson(
                        res,
                        {
                            error: 'Request body must include a "to" string and optional "body" value.',
                        },
                        400,
                    );
                }

                orchestrator.send({
                    from: body.from || 'http',
                    to: body.to,
                    body: body.body,
                });
                await orchestrator.run();
                return sendJson(res, {
                    status: 'sent',
                    queueLength: orchestrator.queue.length,
                    historySize: orchestrator.getHistory().length,
                });
            } catch (err) {
                return sendJson(res, { error: err.message }, 400);
            }
        }

        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Not found' }));
    });

    return server;
}

module.exports = { createServer };
