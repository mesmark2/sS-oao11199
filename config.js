const WEDDING_CONFIG = {
  // 1. 新郎與新娘中英文姓名
  groomName: "王焌邦",
  groomEnName: "Jun-Bang",
  brideName: "陳泱如",
  brideEnName: "Yang-Ru",
  scrollSealText: "囍",

  // 2. 婚禮日期與首頁標語（已同步更新為 2027 . 01 . 30，第 4 頁日曆與倒數會自動讀取）
  weddingDateDisplay: "2027 . 01 . 30 (六)",
  weddingTime24h: "12:00",
  coverSubtitle: "誠摯邀請您見證我們的幸福時刻",

  // 3. 背景音樂
  BGM_URL: "./bgm.mp3",
  BGM_START_TIME: 4,

  // 4. Google 表單連結
  GOOGLE_FORM_URL: "https://forms.google.com/",

  // 5. 各頁照片設定（放在同一層資料夾，直接寫 ./檔名.jpg，免填網址）
  groomPhoto: "./groom.jpg",
  bridePhoto: "./bride.jpg",
  coverPhoto: "./cover.jpg",
  storyPhoto1: "./story1.jpg",
  storyPhoto2: "./story2.jpg",
  galleryPhotos: [
    { url: "./gallery1.jpg", caption: "執子之手" },
    { url: "./gallery2.jpg", caption: "微風與你" },
    { url: "./gallery3.jpg", caption: "餘生皆甜" },
    { url: "./gallery4.jpg", caption: "命中注定" }
  ],
  calendarPhoto: "./calendar.jpg",
  calendarCaption: "許下今生約定",
  rsvpPhoto: "./rsvp.jpg",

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
    dateFull: "2027 年 01 月 30 日（星期六）",
    timeDetail: "11:30 迎賓入場 ｜ 12:00 準時開席",
    venueName: "蘭克斯特 Lancaster House",
    address: "臺中市北屯區松竹里崇德路二段347號",
    parkingName: "松竹停車場",
    parkingAddress: "臺中市北屯區松竹里梅川東路五段與崇德六路口",
    parkingDiscount: "喜宴賓客可折抵 4 小時停車費",
    parkingMapUrl: "https://www.google.com/maps/place/%E6%9D%BE%E7%AB%B9%E5%81%9C%E8%BB%8A%E5%A0%B4/@24.1801985,120.6805018,17z/data=!3m1!4b1!4m6!3m5!1s0x346917c6c8fe4185:0x9315754bf277599!8m2!3d24.1801985!4d120.6830767!16s%2Fg%2F11c6t8g5f6?authuser=0&entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D",
    dressCode: "大地色系 / 優雅正裝（避開純白禮服）",
    mapEmbedUrl: "https://maps.google.com/maps?q=蘭克斯特+Lancaster+House+臺中市北屯區崇德路二段347號&hl=zh-TW&z=16&output=embed",
    mapDirectUrl: "https://www.google.com/maps/place/%E8%98%AD%E5%85%8B%E6%96%AF%E7%89%B9+Lancaster+House/@24.1788446,120.6831899,17z/data=!3m1!4b1!4m6!3m5!1s0x346917c2f3a8466b:0xb810e32976768e49!8m2!3d24.1788446!4d120.6857648!16s%2Fg%2F11smxxj_b5?authuser=0&entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D"
  }
};