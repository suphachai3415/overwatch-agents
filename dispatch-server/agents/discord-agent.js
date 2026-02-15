const axios = require('axios');

/**
 * ส่งการแจ้งเตือนไปยัง Discord via Webhook
 * @param {Object} incidentData - ข้อมูลของ Incident
 */
async function sendDiscordAlert(incidentData) {
    // หมายเหตุ: โปรดนำ Webhook URL มาใส่ที่นี่ หรือใช้ผ่าน .env
    const webhookUrl = process.env.DISCORD_WEBHOOK_URL || 'YOUR_DISCORD_WEBHOOK_URL_HERE';

    if (!webhookUrl || webhookUrl === 'YOUR_DISCORD_WEBHOOK_URL_HERE') {
        console.warn('[Discord Agent] Webhook URL is missing. Skipping alert.');
        return { success: false, error: 'Webhook URL missing' };
    }

    console.log('[Discord Agent] Preparing to send alert to Discord...');

    const payload = {
        embeds: [{
            color: 16711680, // สีแดง
            title: `รับแจ้งเหตุ : ${incidentData.type || 'ทั่วไป'}`,
            description: incidentData.text || incidentData.title || 'ไม่มีรายละเอียดเหตุการณ์',
            fields: [
                {
                    name: 'Priority',
                    value: incidentData.priority || 'HIGH',
                    inline: true
                },
                {
                    name: 'Time',
                    value: new Date().toLocaleString('th-TH'),
                    inline: true
                }
            ],
            footer: {
                text: 'Overwatch AI System'
            },
            timestamp: new Date().toISOString()
        }]
    };

    try {
        await axios.post(webhookUrl, payload);
        console.log('[Discord Agent] Discord alert sent successfully!');
        return { success: true };
    } catch (error) {
        console.error('[Discord Agent] Failed to send Discord alert:', error.message);
        return { success: false, error: error.message };
    }
}

module.exports = { sendDiscordAlert };
