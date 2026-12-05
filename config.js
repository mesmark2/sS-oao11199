const WEDDING_CONFIG = {
  // 1. 新郎與新娘中英文姓名
  groomName: "王焌邦",
  groomEnName: "Jun-Bang",
  brideName: "陳泱如",
  brideEnName: "Yang-Ru",
  scrollSealText: "囍", // 卷軸中央印章文字

  // 2. 婚禮日期與首頁標語（第 4 頁日曆與倒數計時會自動讀取此日期）
  weddingDateDisplay: "2026 . 12 . 26 (六)",
  weddingTime24h: "18:00", // 倒數計時目標時間（24小時制）
  coverSubtitle: "誠摯邀請您見證我們的幸福時刻",

  // 3. 背景音樂（請確認 GitHub 根目錄的音樂檔名確實為 bgm.mp3）
  BGM_URL: "./bgm.mp3",
  BGM_START_TIME: 4, // 打開信封後從第 4 秒開始播放

  // 4. Google 表單連結（第 6 頁點擊「是」後開啟）
  GOOGLE_FORM_URL: "https://forms.google.com/",

  // 5. 各頁照片設定（可填網址，或放同一資料夾填寫檔名如 "groom.jpg"）
  groomPhoto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=85", // 新郎單獨照
  bridePhoto: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=85", // 新娘單獨照
  coverPhoto: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85",
  storyPhoto1: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=600&q=80",
  storyPhoto2: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=600&q=80",
  galleryPhotos: [
    { url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=700&q=80", caption: "執子之手" },
    { url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=700&q=80", caption: "微風與你" },
    { url: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=700&q=80", caption: "餘生皆甜" },
    { url: "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=700&q=80", caption: "命中注定" }
  ],
  // 第 4 頁（婚禮日曆頁）專屬拍立得照片與圖說
  calendarPhoto: "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=800&q=85",
  calendarCaption: "許下今生約定",

  // 第 6 頁（RSVP 邀請頁）專屬滿版背景照片（獨立不與前幾頁重複）
  rsvpPhoto: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=900&q=85",

  // 6. 愛情故事時間軸（第 2 頁）
  stories: [
    {
      year: "2021 · 初遇心動",
      title: "在最平凡的日子裡遇見光",
      desc: "一次偶然的相聚，開啟了我們有說不完的話題，從那刻起，日常有了不一樣的溫度。"
    },
    {
      year: "2023 · 攜手同行",
      title: "看遍山海風景，依然最喜歡你",
      desc: "一起走過山林步道、聽過無數場現場音樂，在彼此身邊總能找到最安心的歸屬。"
    },
    {
      year: "2026 · 許下承諾",
      title: "從「我與你」成為「我們」",
      desc: "歷經歲月沉澱，我們決定攜手步入人生下一段旅程，建立屬於我們的溫暖小家。"
    }
  ],

  // 7. 喜宴資訊與 Google 地圖（第 5 頁）
  banquetInfo: {
    dateFull: "2026 年 12 月 26 日（星期六）",
    timeDetail: "17:30 迎賓酒會 ｜ 18:00 準時開席",
    venueName: "台北君悅酒店 · 凱悅廳",
    address: "台北市信義區松壽路 2 號 3 樓",
    parkingName: "台北君悅酒店地下停車場（Grand Hyatt Taipei Parking）",
    parkingAddress: "台北市信義區松壽路 2 號",
    parkingDiscount: "喜宴賓客可折抵 4 小時停車費",
    parkingMapUrl: "https://www.google.com/maps/search/?api=1&query=%E5%8F%B0%E5%8C%97%E5%90%9B%E6%82%A6%E9%85%92%E5%BA%97%E5%81%9C%E8%BB%8A%E5%A0%B4+%E5%8F%B0%E5%8C%97%E5%B8%82%E4%BF%A1%E7%BE%A9%E5%8D%80%E6%9D%BE%E5%A3%BD%E8%B7%AF2%E8%99%9F",
    dressCode: "大地色系 / 優雅正裝（避開純白禮服）",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3614.933616301431!2d121.56062307595633!3d25.036324838197296!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3442abb6da80a7ad%3A0xacc4d11dc963103c!2z5Y-w5YyX5ZCb5oKF6YWS5bqX!5e0!3m2!1szh-TW!2stw!4v1700000000000!5m2!1szh-TW!2stw",
    mapDirectUrl: "https://maps.google.com/?q=台北君悅酒店"
  }
};