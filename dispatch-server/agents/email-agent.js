const nodemailer = require('nodemailer');

/**
 * ส่งการแจ้งเตือนทางอีเมล (ใช้ Ethereal สำหรับการจำลอง SMTP)
 * @param {Object} incidentData - ข้อมูลของ Incident
 */
async function sendEmailAlert(incidentData) {
    console.log('[Email Agent] Initializing mock SMTP account...');

    try {
        // 1. สร้างบัญชีทดสอบ Ethereal (Fake SMTP)
        let testAccount = await nodemailer.createTestAccount();

        // 2. สร้าง Transporter จาก Account นั้น
        let transporter = nodemailer.createTransport({
            host: "smtp.ethereal.email",
            port: 587,
            secure: false, // true for 465, false for other ports
            auth: {
                user: testAccount.user, // generated ethereal user
                pass: testAccount.pass, // generated ethereal password
            },
        });

        // 3. เตรียมเนื้อหาอีเมล
        let info = await transporter.sendMail({
            from: '"Overwatch AI System" <system@overwatch.ai>',
            to: "commander@overwatch.ai",
            subject: `🚨 Incident Alert: ${incidentData.type || 'UNKNOWN'} - ${incidentData.priority || 'NORMAL'}`,
            text: `Incident details:\n\nID: ${incidentData.id}\nType: ${incidentData.type}\nText: ${incidentData.text || incidentData.title}\nTime: ${new Date().toLocaleString('th-TH')}`,
            html: `
                <div style="font-family: sans-serif; border: 1px solid #ddd; padding: 20px; border-radius: 8px;">
                    <h2 style="color: #d32f2f;">🚨 Incident Alert</h2>
                    <p><strong>ID:</strong> ${incidentData.id}</p>
                    <p><strong>Type:</strong> ${incidentData.type}</p>
                    <p><strong>Priority:</strong> <span style="color: ${incidentData.priority === 'HIGH' ? 'red' : 'black'}; font-weight: bold;">${incidentData.priority}</span></p>
                    <p><strong>Description:</strong> ${incidentData.text || incidentData.title}</p>
                    <hr>
                    <p style="font-size: 12px; color: #666;">Time: ${new Date().toLocaleString('th-TH')}</p>
                    <p style="font-size: 12px; color: #666;">Sent by Overwatch AI System</p>
                </div>
            `,
        });

        console.log("[Email Agent] Email sent successfully!");
        console.log("[Email Agent] Message ID:", info.messageId);

        // 4. แสดง URL สำหรับเข้าไปดูข้อความจริงใน Ethereal
        console.log("[Email Agent] 🔗 View Email at:", nodemailer.getTestMessageUrl(info));

        return {
            success: true,
            messageId: info.messageId,
            testUrl: nodemailer.getTestMessageUrl(info)
        };
    } catch (error) {
        console.error("[Email Agent] Failed to send email:", error.message);
        return { success: false, error: error.message };
    }
}

module.exports = { sendEmailAlert };
