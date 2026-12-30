const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const pages = {
    '/': 'home.html',
    '/about': 'about.html',
    '/contact': 'contact.html'
};

for (const [route, fileName] of Object.entries(pages)) {
    app.get(route, async (req, res) => {
        try {
            const html = await fs.promises.readFile(path.join(__dirname, fileName), 'utf8');
            res.type('html').send(html);
        } catch (error) {
            console.error(`Unable to read ${fileName}:`, error.message);
            res.status(500).send(`Unable to load the ${route === '/' ? 'home' : route.slice(1)} page.`);
        }
    });
}

app.listen(PORT, () => {
    console.log(`Experiment 6 server running at http://localhost:${PORT}`);
});
