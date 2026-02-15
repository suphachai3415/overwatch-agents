const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

/**
 * สร้างรายงาน PDF สำหรับ Incident
 * @param {Object} incidentData - ข้อมูลของ Incident
 */
function generateReport(incidentData) {
    return new Promise((resolve, reject) => {
        const timestamp = Date.now();
        const fileName = `report-${timestamp}.pdf`;
        const reportsDir = path.join(__dirname, '..', 'reports');
        const filePath = path.join(reportsDir, fileName);

        // ตรวจสอบว่าโฟลเดอร์มีอยู่จริง
        if (!fs.existsSync(reportsDir)) {
            fs.mkdirSync(reportsDir, { recursive: true });
        }

        const doc = new PDFDocument();
        const stream = fs.createWriteStream(filePath);

        doc.pipe(stream);

        // Header: ตัวใหญ่ สีแดง
        doc.fillColor('red')
            .fontSize(25)
            .text('CONFIDENTIAL REPORT', { align: 'center' });

        doc.moveDown();

        // รายละเอียด Incident
        doc.fillColor('black')
            .fontSize(14)
            .text(`Incident ID: ${incidentData.id || 'N/A'}`)
            .text(`Timestamp: ${new Date(timestamp).toLocaleString('th-TH')}`)
            .text(`Priority: ${incidentData.priority || 'N/A'}`)
            .text(`Type: ${incidentData.type || 'N/A'}`)
            .moveDown()
            .text('Description:', { underline: true })
            .text(incidentData.text || incidentData.title || 'No description provided.')
            .moveDown();

        // พิกัด (ถ้ามี)
        if (incidentData.latitude && incidentData.longitude) {
            doc.text(`Location: ${incidentData.latitude}, ${incidentData.longitude}`);
        }

        doc.end();

        stream.on('finish', () => {
            console.log(`[PDF Agent] Report generated: ${filePath}`);
            resolve({ success: true, fileName, filePath });
        });

        stream.on('error', (err) => {
            console.error(`[PDF Agent] Failed to generate report:`, err);
            reject(err);
        });
    });
}

module.exports = { generateReport };
