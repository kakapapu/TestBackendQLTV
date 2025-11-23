require('dotenv').config();
const app = require('./src/app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log('╔════════════════════════════════════════╗');
  console.log('║   📚 HỆ THỐNG QUẢN LÝ THƯ VIỆN      ║');
  console.log('╠════════════════════════════════════════╣');
  console.log(`║   🚀 Server: http://localhost:${PORT}     ║`);
  console.log(`║   📖 API Docs: http://localhost:${PORT}/api ║`);
  console.log('╠════════════════════════════════════════╣');
  console.log('║   API Endpoints:                       ║');
  console.log('║   • /api/the-loai (Thể loại)          ║');
  console.log('║   • /api/sach (Sách)                   ║');
  console.log('║   • /api/ban-doc (Bạn đọc)            ║');
  console.log('║   • /api/muon-tra (Mượn/Trả)          ║');
  console.log('║   • /api/thong-ke (Thống kê)          ║');
  console.log('╚════════════════════════════════════════╝');
});