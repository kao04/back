const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.static('public')); // Serve static files from 'public' directory

app.get('/api/message', (req, res) => {
    res.json({ message: "o back end esta funcionando" });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
