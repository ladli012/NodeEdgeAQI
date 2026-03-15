// //Sensor.js
// const mongoose = require('mongoose');

// const sensorSchema = new mongoose.Schema({
//     node: Number,
//     temperature: Number,
//     humidity: Number,
//     pm25: Number,
//     timestamp: { type: Date, default: Date.now }
// });

// module.exports = mongoose.model('Sensor', sensorSchema);





















































// const mongoose = require('mongoose');

// const sensorSchema = new mongoose.Schema({
//     node: Number,
//     temperature: Number,
//     humidity: Number,
//     pm25: Number,
//     timestamp: { type: Date, default: Date.now }
// });

// module.exports = mongoose.model('Sensor', sensorSchema);



































const mongoose = require('mongoose');

const sensorSchema = new mongoose.Schema({
    node: Number,
    temperature: Number,
    humidity: Number,
    pm25: Number,
    timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Sensor', sensorSchema);