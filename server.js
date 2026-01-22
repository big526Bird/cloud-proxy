const express = require('express');
const axios = require('axios');
const app = express();
const PORT = 3000;

app.get('/view', async (req, res) => {
    const targetUrl = req.query.url; // e.g., /view?url=https://example.com

    if (!targetUrl) {
        return res.send("Please provide a URL in the query string.");
    }

    try {
        // 1. Fetch the external website's HTML
        const response = await axios.get(targetUrl);
        let html = response.data;

        // 2. Simple Link Rewriting (Crucial Step)
        // This ensures that relative links (like /style.css) 
        // point back to the original site so they don't break.
        const origin = new URL(targetUrl).origin;
        html = html.replace(/(src|href)="\//g, `$1="${origin}/`);

        // 3. Send the modified HTML to the user's browser
        res.send(html);

    } catch (error) {
        res.status(500).send("Error fetching the website: " + error.message);
    }
});

app.listen(PORT, () => {
    console.log(`Proxy server running at http://localhost:${PORT}`);
});