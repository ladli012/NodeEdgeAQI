const express = require('express');
const cors = require('cors'); // Sabse upar
const bodyParser = require('body-parser');
const session = require('express-session');
const path = require('path');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const nodemailer = require('nodemailer');

const User = require('./models/User');
const Sensor = require('./models/Sensor');

const app = express();
app.use(cors());
const PORT = 3000;


const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'reysharma589@gmail.com',
        pass: 'ltsuhwgskcgtiqjn'
    }
});

function sendAlertEmail(node, pmValue) {
    // Agar Node 2 hai toh LED, varna Sprinkler
    const deviceName = (node === 2) ? "Indicator LED" : "Sprinkler";

    const mailOptions = {
        from: 'reysharma589@gmail.com',
        to: 'surbhisukanya23@gmail.com',
        subject: `⚠️ AQI ALERT: Node ${node} High Pollution`,
        text: `Urgent: Node ${node} detected high PM2.5 levels (${pmValue}). ${deviceName}  activated!`
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) console.log("❌ Email Error:", error);
        else console.log(' Email Sent: ' + info.response);
    });
}


mongoose.connect('mongodb://127.0.0.1:27017/nodeedgeaqi')
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log("MongoDB Error:", err));

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));


app.use(session({
    secret: 'nodeedgeaqi_secret',
    resave: true,
    saveUninitialized: true,
    cookie: { maxAge: 60 * 60 * 1000 } 
}));


app.use((req, res, next) => {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    next();
});

function checkAuth(req, res, next) {
    if (req.session.user) {
        next();
    } else {
        res.redirect('/');
    }
}


app.get('/', (req, res) => {
    if (req.session.user) return res.redirect('/home');
    res.sendFile(path.join(__dirname, 'public', 'login.html'));
});


app.get('/home', checkAuth, (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});



app.get('/register', (req, res) => {
    if (req.session.user) return res.redirect('/home');
    res.sendFile(path.join(__dirname, 'public', 'register.html'));
});

app.get('/dashboard', checkAuth, (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
});

app.get('/contact', checkAuth, (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'contact.html'));
});



app.use(express.static(path.join(__dirname, 'public'), { index: false }));




app.post('/register', async (req, res) => {
    const { username, email, password } = req.body;
    try {
        const existingUser = await User.findOne({ $or: [{ username }, { email }] });
        if (existingUser) return res.send("User already exists! <a href='/register'>Try again</a>");

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ username, email, password: hashedPassword });
        await newUser.save();
        res.send("Registration Successful! <a href='/'>Login now</a>");
    } catch (err) {
        res.send("Error in Registration.");
    }
});

app.post('/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await User.findOne({ username });
        if (user && await bcrypt.compare(password, user.password)) {
            req.session.user = username;
            return req.session.save(() => {
                res.redirect('/home'); 
            });
        }
        res.send("Invalid Credentials! <a href='/'>Try again</a>");
    } catch (err) {
        res.send("Login Error.");
    }
});

app.get('/logout', (req, res) => {
    req.session.destroy(() => {
        res.clearCookie('connect.sid');
        res.redirect('/');
    });
});

// Sensor Data APIs...
app.get('/sensor_data/:node', async (req, res) => {
    const node = parseInt(req.params.node);
    try {
        const latestData = await Sensor.findOne({ node }).sort({ timestamp: -1 });
        res.json(latestData || {});
    } catch (err) {
        res.json({});
    }
});



app.post('/api/sensor/update', async (req, res) => {
    try {
        
        const node = parseInt(req.body.node) || 0;
        const temperature = parseFloat(req.body.temperature) || 0.0;
        const humidity = parseFloat(req.body.humidity) || 0.0;
        const pm25 = parseFloat(req.body.pm25) || 0.0;

        // 2. Naya Sensor document banana
        const newData = new Sensor({
            node: node,
            temperature: temperature,
            humidity: humidity,
            pm25: pm25,
            timestamp: new Date()
        });

    
        await newData.save();
        console.log(`[NEW DATA] Node: ${node} | Temp: ${temperature}°C | PM2.5: ${pm25}`);

        // 4. Email Alert Logic
        if (pm25 > 10) {
            sendAlertEmail(node, pm25);
        }

        res.status(200).json({ message: "Success" });

    } catch (err) {
        console.error("Database Error:", err);
        res.status(500).json({ error: "Internal Server Error" });
    }
});



app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is LIVE on: http://10.161.233.122:${PORT}`);
});




// app.listen(PORT, '127.0.0.0', () => {
//     console.log(`Server is LIVE on: http://10.173.156.122:${PORT}`);
// });













































































































































// curl -X POST http://localhost:3000/api/sensor/update ^
// -H "Content-Type: application/json" ^
// -d "{\"node\":1,\"temperature\":30,\"humidity\":60,\"pm25\":20}"













