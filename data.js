/* 美感提升｜設計案例資料庫 — 資料檔
   新增案例：在 CASES 加一筆，圖片放進 img/<編號>/
   新增風格：在 STYLES 加一筆，案例的 style 欄位填風格的 id */

window.STYLES = [
  {
    id: 'lab-manual',
    no: '01',
    family: '當代編輯設計',
    familyEn: 'Contemporary Editorial',
    name: '實驗手冊風',
    nameEn: 'Lab-manual Editorial',
    intro: '借用說明書、實驗紀錄、規格表與表單的視覺語言來編排內容，讓作品看起來像一份公開的研究文件，而不是廣告。',
    traits: [
      ['多字體角色分工', 'Multiple type voices', '粗黑體、等寬字、襯線字、手寫各自負責一種語氣。'],
      ['表單與規格表語言', 'Forms & spec sheets', '索引表、編號、Fig. 圖說、細線表格成為版面骨架。'],
      ['黑白底＋局部高彩', 'Mono base, spot colour', '大面積黑白灰，高彩度只留給主角。'],
      ['保留過程痕跡', 'Process made visible', '草圖、手寫註解、實驗步驟直接上版面。']
    ]
  }
];

window.CASES = [
  {
    id: '01',
    style: 'lab-manual',
    title: 'A Manual for Living',
    client: 'Curated for Nike',
    type: '刊物',
    typeEn: 'Publication',
    added: '2026.12.10',
    cover: 'img/01/spread-2-colour.jpg',
    overlays: [
      { code: '01—A', label: 'T1 跨頁 Spread 2/11', src: 'img/01/overlay-a-t1.jpg' },
      { code: '01—B', label: '色彩跨頁 Colour', src: 'img/01/overlay-b-colour.jpg' },
      { code: '01—C', label: '食譜跨頁 Spread 7/11', src: 'img/01/overlay-c-recipe.jpg' }
    ],
    images: [
      'img/01/spread-1-sound.jpg',
      'img/01/spread-2-colour.jpg',
      'img/01/spread-3-earth.jpg',
      'img/01/spread-4-recipe.jpg',
      'img/01/spread-5-t1.jpg'
    ],
    palette: ['#111111', '#F2F2F0', '#E8505B', '#3A5BC7', '#F26B3A', '#D7E84A'],
    note: '照片為斜拍，參考線與欄數為近似值；字體名稱依字形推測。',
    analysis: [
      {
        key: 'A', zh: '基礎', en: 'Basics',
        items: [
          ['參考線／網格', 'Grid', '色彩跨頁左右頁皆為 6 欄，半頁剛好 3 欄。其他跨頁在同一套欄線上變化，但頁首帶、底部縮圖帶、頁緣索引三個框架固定不動。'],
          ['字體', 'Typeface', '粗體新怪誕無襯線（Neo-grotesk）為主，搭配打字機感等寬字（Mono）、書籍襯線字（Serif），另有手寫。'],
          ['字距', 'Tracking', '大標題字距收緊、字身幾乎相貼，顯得很重；等寬字字距固定較鬆，形成一冷一熱的對比。'],
          ['字級規劃', 'Type Scale', '層級拉得很開：章節碼（5、T1）約為內文 8 倍以上，副標約 2–3 倍，說明與圖說都很小，中間幾乎沒有過渡字級。'],
          ['風格名稱', 'Style', '當代編輯設計 → 實驗手冊風']
        ]
      },
      {
        key: 'B', zh: '版面與排字', en: 'Layout & Type',
        items: [
          ['字體角色分工', 'Type Roles', '粗黑體＝標題與事實；等寬字＝操作說明（CALIBRATION、THE IDEA）；襯線字＝人說的話（引言、色彩感受）；手寫＝思考過程。'],
          ['內文排法', 'Text Setting', '食譜內文左右對齊、有斷字、行距很緊，像技術文件；引言與說明靠左不齊。字密但欄寬窄，仍讀得下去。'],
          ['留白與視覺動線', 'Space & Flow', '跨頁之間密度差很大：第一張上半頁幾乎全空，讓色帶與大數字先抓住視線；T1 跨頁則用草圖填滿，製造「工作桌」感。']
        ]
      },
      {
        key: 'C', zh: '系統', en: 'System',
        items: [
          ['導航與識別系統', 'Navigation', '左緣表單式索引（THIS / First / Last / Team / Occupation / Date）每頁出現，像識別證；加上直排書眉、Fig. 編號、大號章節碼，把風格各異的頁面串成一本書。'],
          ['色彩：色票＋策略', 'Colour', '黑白灰為底，高彩度只集中在主角（色帶、色票、食材表上的彩虹小色條）；色彩跨頁用模糊漸層，讓顏色像光而非印刷色塊。'],
          ['頁面節奏', 'Pacing', '互動頁（可刮出聲音的條紋）、資料頁（色票、食譜）、過程頁（草圖）、影像頁（地球）交替出現，資訊密度忽高忽低，讀者不疲乏。']
        ]
      },
      {
        key: 'D', zh: '概念', en: 'Concept',
        items: [
          ['形式與內容對應', 'Form & Content', '書名是「生活說明書」，整本借用說明書、實驗紀錄、規格表、表單的語言；連食譜都排成規格表，運動員飲食被當成一份「配方」。形式本身就是內容的隱喻。']
        ]
      },
      {
        key: 'E', zh: '延伸思考：客群分析', en: 'Audience',
        items: [
          ['給誰看', 'Who', '推測不是一般消費者型錄，而是給設計師、創意工作者、品牌合作夥伴與核心愛好者：內容都是研發草圖、設計團隊色彩註解、主廚食譜等「幕後」。'],
          ['為什麼這樣設計', 'Why', '這群人對廣告感免疫，卻吃「過程」與「真實」。用手繪、表單、規格表、實驗步驟呈現，品牌像在公開研究室而非推銷；可刮出聲音的觸感頁讓讀者動手，書因此被收藏而不是讀完就丟。'],
          ['我可以學的', 'Takeaway', '要打動專業受眾時，把「成品」換成「過程」，用文件與系統的語言建立可信度。']
        ]
      }
    ]
  }
];
