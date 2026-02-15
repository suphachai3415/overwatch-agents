# 1. ใช้ Base Image node:18-alpine
FROM node:18-alpine

# 2. กำหนด Working Directory
WORKDIR /app

# 3. Copy ไฟล์ package.json จากโฟลเดอร์ dispatch-server มาติดตั้ง
COPY dispatch-server/package*.json ./
RUN npm install

# 4. Copy โค้ดทั้งหมดจากโฟลเดอร์ dispatch-server เข้ามาใน Container
COPY dispatch-server/ .

# 5. เปิดพอร์ต 4000 สำหรับ Dispatch Server
EXPOSE 4000

# 6. คำสั่งเริ่มต้นระบบ (รันโดยตรงจาก server.js)
CMD ["node", "server.js"]
