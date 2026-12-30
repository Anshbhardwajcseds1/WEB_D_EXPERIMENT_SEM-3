const http = require('http');

const PORT = Number(process.env.PORT) || 3000;
let nextId = 3;
let items = [
    { id: 1, name: 'Apple' },
    { id: 2, name: 'Banana' }
];

function sendJson(res, statusCode, data) {
    res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(data));
}

function readJsonBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';

        req.on('data', (chunk) => {
            body += chunk.toString();
        });
        req.on('end', () => {
            try {
                resolve(JSON.parse(body));
            } catch {
                reject(new Error('Request body must contain valid JSON.'));
            }
        });
        req.on('error', reject);
    });
}

const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const itemMatch = url.pathname.match(/^\/items\/(\d+)$/);

    try {
        if (url.pathname === '/items' && req.method === 'GET') {
            return sendJson(res, 200, items);
        }

        if (url.pathname === '/items' && req.method === 'POST') {
            const body = await readJsonBody(req);
            if (typeof body.name !== 'string' || !body.name.trim()) {
                return sendJson(res, 400, { error: 'A non-empty name is required.' });
            }

            const item = { id: nextId++, name: body.name.trim() };
            items.push(item);
            return sendJson(res, 201, item);
        }

        if (itemMatch && req.method === 'PUT') {
            const item = items.find((entry) => entry.id === Number(itemMatch[1]));
            if (!item) {
                return sendJson(res, 404, { error: 'Item not found.' });
            }

            const body = await readJsonBody(req);
            if (typeof body.name !== 'string' || !body.name.trim()) {
                return sendJson(res, 400, { error: 'A non-empty name is required.' });
            }

            item.name = body.name.trim();
            return sendJson(res, 200, item);
        }

        if (itemMatch && req.method === 'DELETE') {
            const index = items.findIndex((entry) => entry.id === Number(itemMatch[1]));
            if (index === -1) {
                return sendJson(res, 404, { error: 'Item not found.' });
            }

            const [item] = items.splice(index, 1);
            return sendJson(res, 200, { message: 'Item deleted.', item });
        }

        if (url.pathname === '/items' || itemMatch) {
            res.setHeader('Allow', url.pathname === '/items' ? 'GET, POST' : 'PUT, DELETE');
            return sendJson(res, 405, { error: 'Method not allowed.' });
        }

        return sendJson(res, 404, { error: 'Route not found.' });
    } catch (error) {
        return sendJson(res, 400, { error: error.message });
    }
});

server.listen(PORT, () => {
    console.log(`Experiment 5 server running at http://localhost:${PORT}`);
});
