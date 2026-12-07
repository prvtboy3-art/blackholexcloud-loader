// BlackholeXCLOUD Loader - Vercel Serverless Function
// Returns empty for browser, returns real script for Roblox only

export default function handler(req, res) {
    const userAgent = req.headers['user-agent'] || '';

    // If not Roblox, return empty like oblivion.menu/loader
    if (!userAgent.includes('Roblox')) {
        res.setHeader('Content-Type', 'text/plain');
        return res.status(200).send('');
    }

    // Real script - only Roblox can see this
    const realScript = `
        print("BlackholeXCLOUD Loaded")
        -- Your UI code here
        -- Keep UI code in this string
    `;

    res.setHeader('Content-Type', 'text/plain');
    return res.status(200).send(realScript);
}
