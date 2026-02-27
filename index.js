// تعيين المنفذ: يستخدم المنفذ الخاص بالسيرفر العالمي أو 3000 محلياً
const PORT = process.env.PORT || 3000;

const io = require("socket.io")(PORT, {
  cors: {
    origin: "*", // يسمح بالاتصال من أي تطبيق موبايل
    methods: ["GET", "POST"]
  }
});

console.log(`🚀 السيرفر يعمل الآن بنجاح على المنفذ: ${PORT}`);

io.on("connection", (socket) => {
  console.log("✅ مستخدم متصل جديد، معرفه: " + socket.id);

  // استقبال الرسالة من تطبيق الفلاتر
  socket.on("send_message", (data) => {
    console.log("📩 رسالة من " + data.senderId + ": " + data.text);
    
    // إرسال الرسالة فوراً لكل المستخدمين الآخرين
    socket.broadcast.emit("receive_message", data);
  });

  // عند قطع الاتصال
  socket.on("disconnect", () => {
    console.log("❌ مستخدم قطع الاتصال");
  });
});
