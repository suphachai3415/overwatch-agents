const axios = require('axios');

/**
 * ส่งการแจ้งเตือนไปยัง ntfy.sh
 * @param {Object} incidentData - ข้อมูลของ Incident
 */
async function sendNotification(incidentData) {
    const topic = 'overwatch_vru_security'; // ชื่อ Channel
    const url = `https://ntfy.sh/${topic}`;

    console.log(`[NTFY Agent] Preparing to send notification to channel: ${topic}`);

    const payload = {
        title: '🚨 ระบบตรวจพบเหตุการณ์ร้ายแรง!',
        message: `ประเภท: ${incidentData.type || 'ทั่วไป'}\nรายละเอียด: ${incidentData.text || incidentData.title || 'ไม่มีรายละเอียด'}\nเวลา: ${new Date().toLocaleTimeString('th-TH')}`,
        priority: 'urgent', // สูงสุดสำหรับมือถือ
        tags: ['rotating_light', 'biohazard', 'warning'],
        click: 'http://localhost:3001/health' // ลิงก์ไปยัง Gateway
    };

    try {
        await axios.post(url, {
            message: payload.message,
            title: payload.title,
            priority: 5, // 5 = urgent
            tags: payload.tags,
            click: payload.click,
            icon: 'https://ntfy.sh/static/img/ntfy.png'
        });
        console.log(`[NTFY Agent] Notification sent successfully via JSON!`);
        return { success: true, topic };
    } catch (error) {
        console.error(`[NTFY Agent] Failed to send notification:`, error.message);
        return { success: false, error: error.message };
    }
}

module.exports = { sendNotification };
