const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();
const { sendNotification } = require('./agents/ntfy-agent');
const { generateReport } = require('./agents/pdf-agent');
const { sendDiscordAlert } = require('./agents/discord-agent');
const { sendEmailAlert } = require('./agents/email-agent');
const { initCronJobs } = require('./cron-jobs');
const { startWatchdog } = require('./agents/watchdog-agent');

const app = express();
const PORT = 4000;

// เริ่มต้นงานที่ตั้งเวลาไว้
initCronJobs();

// เริ่มต้นระบบเฝ้าระวัง
startWatchdog();

// Config
app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Route: POST /dispatch
app.post('/dispatch', (req, res) => {
    console.log('🚨 ALERT RECEIVED:', JSON.stringify(req.body, null, 2));

    // เรียกใช้ NTFY Agent (Fire and Forget)
    sendNotification(req.body);

    // เรียกใช้ PDF Agent (Fire and Forget)
    generateReport(req.body);

    // เรียกใช้ Discord Agent (Fire and Forget)
    sendDiscordAlert(req.body);

    // เรียกใช้ Email Agent (Fire and Forget)
    sendEmailAlert(req.body);

    res.status(200).json({
        status: 'received',
        message: 'High priority incident dispatch received successfully'
    });
});

// Route: POST /task (Endpoint Expected by Agent Hub)
app.post('/task', (req, res) => {
    console.log('📋 TASK RECEIVED:', JSON.stringify(req.body, null, 2));

    res.status(200).json({
        status: 'success',
        message: 'Task received by Sub-Agent',
        receivedData: req.body
    });
});

// Route: GET /task (For Verification)
app.get('/task', (req, res) => {
    res.status(200).json({
        message: 'Dispatch Server /task is ready. Please use POST to send tasks.',
        status: 'online'
    });
});

// Route: GET /health (For Health Checks)
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        message: 'Dispatch Server is active',
        port: PORT
    });
});

app.get('/', (req, res) => {
    res.send('<h1>🚀 Dispatch Server is Online</h1><p>Use <b>POST /task</b> or <b>POST /dispatch</b> to interact.</p>');
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Dispatch Server is running on port ${PORT}`);
});
