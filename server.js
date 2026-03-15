// const express = require('express');
// const bodyParser = require('body-parser');
// const session = require('express-session');
// const path = require('path');
// const mongoose = require('mongoose');
// const bcrypt = require('bcrypt');
// const nodemailer = require('nodemailer');

// const User = require('./models/User');
// const Sensor = require('./models/Sensor');

// const app = express();
// const PORT = 3000;

// // --- 📧 EMAIL SETUP ---
// const transporter = nodemailer.createTransport({
//     service: 'gmail',
//     auth: {
//         user: 'reysharma589@gmail.com',
//         pass: 'ltsuhwgskcgtiqjn'
//     }
// });

// function sendAlertEmail(node, pmValue) {
//     const mailOptions = {
//         from: 'reysharma589@gmail.com',
//         to: 'ladlikumari180@gmail.com',
//         subject: `⚠️ AQI ALERT: Node ${node} High Pollution`,
//         text: `Urgent: Node ${node} detected high PM2.5 levels (${pmValue}). Sprinkler activated!`
//     };

//     transporter.sendMail(mailOptions, (error, info) => {
//         if (error) console.log("❌ Email Error:", error);
//         else console.log('📧 Email Sent: ' + info.response);
//     });
// }

// // 1. MongoDB Connection
// mongoose.connect('mongodb://127.0.0.1:27017/nodeedgeaqi')
// .then(() => console.log("✅ MongoDB Connected"))
// .catch(err => console.log("❌ MongoDB Error:", err));

// // 2. Middlewares
// app.use(bodyParser.urlencoded({ extended: true }));
// app.use(bodyParser.json());

// app.use(session({
//     secret: 'nodeedgeaqi_secret',
//     resave: true,
//     saveUninitialized: true,
//     cookie: { maxAge: 60 * 60 * 1000 } 
// }));

// // Cache control to prevent going back after logout
// app.use((req, res, next) => {
//     res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
//     next();
// });

// function checkAuth(req, res, next) {
//     if (req.session.user) {
//         next();
//     } else {
//         res.redirect('/');
//     }
// }

// // --- 3. GET ROUTES (STRICT ORDER) ---

// // Root Route: Sabse pehle Login page dikhayega
// app.get('/', (req, res) => {
//     if (req.session.user) return res.redirect('/home');
//     res.sendFile(path.join(__dirname, 'public', 'login.html'));
// });

// // Home Route: Login ke baad hi 'index.html' khulega
// app.get('/home', checkAuth, (req, res) => {
//     res.sendFile(path.join(__dirname, 'public', 'index.html'));
// });

// // --- 4. STATIC FILES (MODIFIED) ---
// // Yahan humne 'index: false' kiya hai taaki browser direct index.html na khol sake
// app.use(express.static(path.join(__dirname, 'public'), { index: false }));

// // Baaki Routes...
// app.get('/register', (req, res) => {
//     if (req.session.user) return res.redirect('/home');
//     res.sendFile(path.join(__dirname, 'public', 'register.html'));
// });

// app.get('/dashboard', checkAuth, (req, res) => {
//     res.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
// });

// app.get('/contact', checkAuth, (req, res) => {
//     res.sendFile(path.join(__dirname, 'public', 'contact.html'));
// });

// // --- 5. POST ROUTES ---

// app.post('/register', async (req, res) => {
//     const { username, email, password } = req.body;
//     try {
//         const existingUser = await User.findOne({ $or: [{ username }, { email }] });
//         if (existingUser) return res.send("User already exists! <a href='/register'>Try again</a>");

//         const hashedPassword = await bcrypt.hash(password, 10);
//         const newUser = new User({ username, email, password: hashedPassword });
//         await newUser.save();
//         res.send("Registration Successful! <a href='/'>Login now</a>");
//     } catch (err) {
//         res.send("Error in Registration.");
//     }
// });

// app.post('/login', async (req, res) => {
//     const { username, password } = req.body;
//     try {
//         const user = await User.findOne({ username });
//         if (user && await bcrypt.compare(password, user.password)) {
//             req.session.user = username;
//             return req.session.save(() => {
//                 res.redirect('/home'); // Login ke baad landing page par bhej rahe hain
//             });
//         }
//         res.send("Invalid Credentials! <a href='/'>Try again</a>");
//     } catch (err) {
//         res.send("Login Error.");
//     }
// });

// app.get('/logout', (req, res) => {
//     req.session.destroy(() => {
//         res.clearCookie('connect.sid');
//         res.redirect('/');
//     });
// });

// // Sensor Data APIs...
// app.get('/sensor_data/:node', async (req, res) => {
//     const node = parseInt(req.params.node);
//     try {
//         const latestData = await Sensor.findOne({ node }).sort({ timestamp: -1 });
//         res.json(latestData || {});
//     } catch (err) {
//         res.json({});
//     }
// });

// app.post('/api/sensor/update', async (req, res) => {
//     try {
//         const { node, temperature, humidity, pm25 } = req.body;
//         const newData = new Sensor({
//             node: parseInt(node),
//             temperature: parseFloat(temperature),
//             humidity: parseFloat(humidity),
//             pm25: parseFloat(pm25),
//             timestamp: new Date()
//         });
//         await newData.save();
//         if (parseFloat(pm25) > 10) {
//             sendAlertEmail(node, pm25);
//         }
//         res.status(200).json({ message: "Success" });
//     } catch (err) {
//         res.status(500).json({ error: "Database Error" });
//     }
// });

// app.listen(PORT, () => console.log(`🚀 Server ready: http://localhost:${PORT}`));


























































































const express = require('express');
const bodyParser = require('body-parser');
const session = require('express-session');
const path = require('path');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const nodemailer = require('nodemailer');

const User = require('./models/User');
const Sensor = require('./models/Sensor');

const app = express();
const PORT = 3000;

// --- 📧 EMAIL SETUP ---
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'reysharma589@gmail.com',
        pass: 'ltsuhwgskcgtiqjn' // App Password
    }
});

function sendAlertEmail(node, pmValue) {
    const mailOptions = {
        from: 'reysharma589@gmail.com',
        to: 'ladlikumari180@gmail.com',
        subject: `⚠️ AQI ALERT: Node ${node} High Pollution`,
        text: `Urgent: Node ${node} detected high PM2.5 levels (${pmValue}). Sprinkler activated!`
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) console.log("❌ Email Error:", error);
        else console.log('📧 Email Sent: ' + info.response);
    });
}

// 1. MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/nodeedgeaqi')
.then(() => console.log("✅ MongoDB Connected Successfully"))
.catch(err => console.log("❌ MongoDB Error:", err));

// 2. Middlewares
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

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

// --- 3. GET ROUTES ---
app.get('/', (req, res) => {
    if (req.session.user) return res.redirect('/home');
    res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

app.get('/home', checkAuth, (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.use(express.static(path.join(__dirname, 'public'), { index: false }));

app.get('/register', (req, res) => {
    if (req.session.user) return res.redirect('/home');
    res.sendFile(path.join(__dirname, 'public', 'register.html'));
});

app.get('/dashboard', checkAuth, (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
});

// --- 4. SENSOR APIs ---

// Browser mein check karne ke liye: GET /api/sensor/status
app.get('/api/sensor/status', (req, res) => {
    res.json({ status: "API is running. Waiting for POST data from NodeMCU." });
});

// Latest data fetch karne ke liye (Frontend/Dashboard ke liye)
app.get('/sensor_data/:node', async (req, res) => {
    const node = parseInt(req.params.node);
    try {
        const latestData = await Sensor.findOne({ node }).sort({ timestamp: -1 });
        res.json(latestData || { message: "No data found" });
    } catch (err) {
        res.status(500).json({ error: "Database error" });
    }
});

// --- HARDWARE UPDATER (The main one) ---
app.post('/api/sensor/update', async (req, res) => {
    try {
        const { node, temperature, humidity, pm25 } = req.body;

        // Basic validation
        if (!node) return res.status(400).json({ error: "Node ID is missing!" });

        console.log(`\n📥 [NEW DATA] Node: ${node} | Temp: ${temperature}°C | PM2.5: ${pm25}`);

        const newData = new Sensor({
            node: parseInt(node),
            temperature: parseFloat(temperature) || 0,
            humidity: parseFloat(humidity) || 0,
            pm25: parseFloat(pm25) || 0,
            timestamp: new Date()
        });

        await newData.save();
        console.log("✅ Data saved to MongoDB");

        if (parseFloat(pm25) > 10) { 
            console.log(`⚠️ High Pollution! Sending alert...`);
            sendAlertEmail(node, pm25);
        }

        res.status(200).json({ message: "Success" });
    } catch (err) {
        console.log("❌ Error:", err);
        res.status(500).json({ error: "Server Internal Error" });
    }
});

// --- 5. AUTH POST ROUTES ---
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
            return req.session.save(() => { res.redirect('/home'); });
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

app.listen(PORT, () => {
    console.log(`\n🚀 Server live at: http://localhost:${PORT}`);
    console.log(`📡 Hardware Post URL: http://10.173.156.122:${PORT}/api/sensor/update`);
});





















