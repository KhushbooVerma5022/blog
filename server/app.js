const express = require('express');
const routes = require('./routes/blogs');
const path = require('path');
const cors = require('cors');
const app = express();

const PORT = 5000;

app.use(express.json());
app.use(cors());
app.use('/public/images', express.static(path.join(__dirname, 'public/images')));

app.use('/api', routes);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});