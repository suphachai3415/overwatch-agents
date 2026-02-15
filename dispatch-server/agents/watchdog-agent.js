const axios = require('axios');
const { sendNotification } = require('./ntfy-agent');

/**
 * ฟังก์ชันตรวจสอบความพร้อมของระบบ Core
 */
async function checkSystemHealth() {
    const coreUrl = 'http://localhost:3000/status';

    try {
        const response = await axios.get(coreUrl);
        if (response.status === 200) {
            console.log('✅ Core Online');
        }
    } catch (error) {
        console.error('❌ [Watchdog] CORE DISCONNECTED:', error.message);

        // ส่งแจ้งเตือนทันทีผ่าน NTFY
        const alertData = {
            type: 'SYSTEM_DOWN',
            text: '🚨 SYSTEM DOWN: CORE DISCONNECTED. Immediate action required!',
            priority: 'HIGH'
        };

        sendNotification(alertData);
    }
}

/**
 * เริ่มต้นระบบเฝ้าระวัง (Watchdog) รันทุก 10 วินาที
 */
function startWatchdog() {
    console.log('[Watchdog Agent] Starting health monitoring (Every 10 seconds)...');
    setInterval(checkSystemHealth, 10000);
}

module.exports = { startWatchdog };
