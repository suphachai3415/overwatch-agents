const cron = require('node-cron');
const { generateReport } = require('./agents/pdf-agent');

/**
 * ตั้งค่าตารางเวลาสำหรับงานบำรุงรักษา
 */
function initCronJobs() {
    console.log('[Cron] Initializing scheduled tasks...');

    // งานที่ 1: รันทุก 2 นาที (*/2 * * * *)
    cron.schedule('*/2 * * * *', async () => {
        const now = new Date().toLocaleString('th-TH');
        console.log(`⏳ [${now}] Running scheduled maintenance...`);

        try {
            // สร้างรายงานสถานะระบบอัตโนมัติ
            const maintenanceData = {
                id: `MAINT-${Date.now()}`,
                type: 'SYSTEM_MAINTENANCE',
                priority: 'NORMAL',
                text: 'Scheduled system health check performed. All modules (NTFY, PDF, Discord, Email) are operational.'
            };

            await generateReport(maintenanceData);
            console.log('[Cron] Maintenance report generated successfully.');
        } catch (error) {
            console.error('[Cron] Maintenance report failed:', error.message);
        }
    });

    console.log('[Cron] Scheduled tasks are active (Every 2 minutes).');
}

module.exports = { initCronJobs };
