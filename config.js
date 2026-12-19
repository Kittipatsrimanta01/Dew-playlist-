// ตั้งค่า Dew playlist — แก้เฉพาะไฟล์นี้
window.DEW_CONFIG = {
  // 1) YouTube API key (ใช้ค้นหาเพลง) ถ้าเว้นว่างไว้ จะใช้ได้แค่วางลิงก์ YouTube
  youtubeApiKey: "",

  // 2) Firebase (ใช้เมื่ออยากให้เพื่อนสแกน QR แล้วสั่งคิวจากมือถือตัวเอง)
  // ถ้ายังไม่ตั้งค่า ให้ปล่อยเป็น null แล้วใช้ "โหมดเครื่องเดียว" ได้เลย
  // ตัวอย่าง:
  // firebase: {
  //   apiKey: "AIzaSyBo3iqtlmigXfKXEXe54vIQZ-gtZpq6Dpo",
  //   authDomain: "dew-playlist.firebaseapp.com",
  //   databaseURL: "https://dew-playlist-default-rtdb.asia-southeast1.firebasedatabase.app",
  //   projectId: "dew-playlist",
  //   appId: "1:462322496363:web:eafc9c5bc6f7a7eb39522e"
  // }
  firebase: null
};
