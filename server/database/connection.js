const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI).then((res) => {
    console.log('MongoDB Connected Successfully');
}).catch(error => {
    console.error(error);
});

module.exports = mongoose;