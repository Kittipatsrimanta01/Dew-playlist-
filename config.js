// ตั้งค่า Dew playlist — แก้เฉพาะไฟล์นี้
window.DEW_CONFIG = {
  // 1) YouTube API key (ใช้ค้นหาเพลง) ถ้าเว้นว่างไว้ จะใช้ได้แค่วางลิงก์ YouTube
  youtubeApiKey: "",

  // 2) Firebase (ใช้เมื่ออยากให้เพื่อนสแกน QR แล้วสั่งคิวจากมือถือตัวเอง)
  // ถ้ายังไม่ตั้งค่า ให้ปล่อยเป็น null แล้วใช้ "โหมดเครื่องเดียว" ได้เลย
  // ตัวอย่าง:
  // firebase: {
  //   apiKey: "AIza...",
  //   authDomain: "ชื่อโปรเจกต์.firebaseapp.com",
  //   databaseURL: "https://ชื่อโปรเจกต์-default-rtdb.asia-southeast1.firebasedatabase.app",
  //   projectId: "ชื่อโปรเจกต์",
  //   appId: "1:123:web:abc"
  // }
  firebase: null
};
