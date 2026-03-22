// 在 script 最上方定義
const IMAGE_BASE_URL = "https://sealevelkid.github.io/oldthing/"; 

// 修改資料庫中的 image 路徑 (範例)
// 原本是 image: "thingsimages/a1.魚筌.png"
// 渲染時改為：
// <img src="${IMAGE_BASE_URL}${selectedItem.image}">

// ==========================================
// 1. 知識點資料庫 (儲存所有文本與關卡細節)
// ==========================================
const websiteData = {
  artifacts: {
    title: "國小社會：器物與生活",
    levels: [
      {
        id: "1-1",
        title: "先民智慧百寶箱",
        desc: "早期家鄉的生活器物，就地取材，回歸自然。",
        content: {
          indigenous: [
            { name: "魚筌", material: "竹子、藤", usage: "捕捉魚蝦", image: "thingsimages/a1.魚筌.png", wisdom: "形狀像漏斗讓魚不易游出；旁邊有空隙讓小魚離開。" },
            { name: "木杵", material: "木頭", usage: "搗製食物", image: "thingsimages/a2.木杵.png", wisdom: "利用天然木材重量與物理原理加工食物。" },
            { name: "葉子", material: "月桃葉", usage: "包裹食物", image: "thingsimages/a3.原葉子.png", wisdom: "天然的包裝材，使用後可完全分解。" },
            { name: "背簍", material: "藤條，藤皮", usage: "背負農作物、獵物、工具、背小孩", image: "thingsimages/a4.背簍.png", wisdom: "輕便且通風，適合山林間活動搬運。" }
          ],
          han: [
            { name: "土灶", material: "泥土", usage: "用來煮菜(類似瓦斯爐)", image: "thingsimages/a5.土灶.png", wisdom: "藉由增減木柴控制火力，且餘熱跟灰燼也有作用。" },
            { name: "菜櫥", material: "木材", usage: "保存食物", image: "thingsimages/a6.菜櫥.png", wisdom: "早期沒有冰箱時的智慧收納。" },
            { name: "砧板", material: "木頭", usage: "切菜用，墊在下方", image: "thingsimages/a7.砧板.png", wisdom: "取自天然木材，質地適合刀具砍切。" },
            { name: "葉子", material: "麻竹葉、黃槿樹葉", usage: "粽葉、粿葉", image: "thingsimages/a8.漢葉子.png", wisdom: "北中南客家因米黏性不同選不同粽葉。" }
          ],
          common: "【跨族群特點】有些器物並非單一族群獨有，如「魚筌」在漢人生活中也有使用紀錄，並衍生出「得魚忘筌」的成語。"
        }
      },
      {
        id: "1-2",
        title: "古今器物變變變",
        desc: "一次選擇一組物品，比較古代與現代器物的材質、優缺點與科技演進。",
        content: [
          {
            category: "生火烹飪",
            ancient: { name: "土灶", material: "泥土、磚塊", pros: "就地取材、柴木灰燼可作天然肥料", cons: "生火費時、不易控制火候、會產生濃煙", image: "thingsimages/b1.土灶.png" },
            modern: { name: "瓦斯爐", material: "金屬、強化玻璃", pros: "一秒點火、火力容易調整控制、乾淨無煙", cons: "需消耗瓦斯資源、有氣爆潛在風險", image: "thingsimages/b2.瓦斯爐.png" }
          },
          {
            category: "食物保存",
            ancient: { name: "菜櫥", material: "木材、紗網", pros: "通風良好、防蒼蠅且不需依賴電力", cons: "無法低溫保鮮，食物在炎熱天氣易腐壞", image: "thingsimages/b3.菜櫥.png" },
            modern: { name: "電冰箱", material: "金屬、塑膠、冷媒", pros: "低溫保鮮、大幅延長食物保存期限", cons: "需持續耗電、體積笨重佔空間、冷媒可能影響環境", image: "thingsimages/b4.電冰箱.png" }
          },
          {
            category: "遮雨用具",
            ancient: { name: "蓑衣", material: "棕櫚葉、竹葉等植物纖維", pros: "材料天然透氣、就地取材容易取得", cons: "體積笨重活動不便、容易發霉、保養不易", image: "thingsimages/b5.蓑衣.png" },
            modern: { name: "雨衣", material: "塑膠、尼龍防水布", pros: "輕薄防水效果極佳、容易收納與攜帶", cons: "塑膠材質不透氣易悶熱、廢棄後難以自然分解", image: "thingsimages/b6.雨衣.png" }
          },
          {
            category: "炊煮器具",
            ancient: { name: "蒸籠", material: "竹子、木材", pros: "帶有天然竹木香氣、蒸氣透氣佳且不滴水", cons: "使用後需確實晾乾否則容易發霉。", image: "thingsimages/b7.蒸籠.png" },
            modern: { name: "電鍋", material: "不鏽鋼、鋁合金", pros: "一鍵自動烹煮、具有保溫功能、方便省時", cons: "必須依賴電力才能使用、耗電量較大", image: "thingsimages/b8.電鍋.png" }
          },
          {
            category: "盛水容器",
            ancient: { name: "木桶", material: "木板、鐵環、竹釘", pros: "全天然材質、某些木材會散發獨特香氣", cons: "空桶笨重、乾燥時木板容易收縮漏水、保養不當易腐壞", image: "thingsimages/b9.木桶.png" },
            modern: { name: "塑膠桶", material: "塑膠 (如聚乙烯、PP等)", pros: "非常輕便、一體成型不易漏水、便宜且耐用", cons: "接觸高溫易變形或釋出有毒物質、廢棄後造成環保問題", image: "thingsimages/b10.塑膠桶.png" }
          },
          {
            category: "計算工具",
            ancient: { name: "算盤", material: "木材、竹子", pros: "不需用電、攜帶輕便、有助於鍛鍊腦力", cons: "需要專門學習珠算技巧才能快速且正確使用", image: "thingsimages/b11.算盤.png" },
            modern: { name: "計算機", material: "塑膠外殼、電子晶片、面板", pros: "計算速度極快且精準度高、不需學習特殊技巧", cons: "需要裝電池或電力、容易讓人產生過度依賴", image: "thingsimages/b12.計算機.png" }
          },
          {
            category: "包裝材料",
            ancient: { name: "葉片", material: "月桃葉、竹葉、荷葉等", pros: "最天然的包裝材、使用後可完全自然分解、具植物香氣", cons: "容易破裂不耐撞、取得可能受限於生長季節或地區", image: "thingsimages/b13.葉片.png" },
            modern: { name: "塑膠袋", material: "石化原料", pros: "防水防油、輕薄堅韌、製造成本非常低廉", cons: "極難自然分解、造成嚴重的海洋與環境汙染", image: "thingsimages/b14.塑膠袋.png" }
          },
          {
            category: "遮陽帽具",
            ancient: { name: "斗笠", material: "竹篾(ㄇㄧㄝˋ)、竹葉", pros: "透氣性極佳、防曬防小雨、就地取材十分環保", cons: "體積固定不易收納、遇強風容易被吹落", image: "thingsimages/b15.斗笠.png" },
            modern: { name: "帽子", material: "棉布、人造纖維", pros: "柔軟輕便、款式多樣、容易摺疊收納攜帶", cons: "遇大雨容易濕透、某些材質較不透氣易悶熱", image: "thingsimages/b16.帽子.png" }
          },
          {
            category: "餐桌防護",
            ancient: { name: "竹編桌罩", material: "竹篾(ㄇㄧㄝˋ)", pros: "天然材質、堅固耐用不會塌陷、通風良好", cons: "體積固定佔空間無法收納、縫隙較大可能鑽入小蟲", image: "thingsimages/b17.竹編桌罩.png" },
            modern: { name: "防蠅紗罩", material: "尼龍網紗、金屬骨架", pros: "網眼細密防蟲效果極佳、可像雨傘般摺疊收納", cons: "網紗容易勾破損壞、金屬骨架久用或遇潮濕易生鏽", image: "thingsimages/b18.防蠅紗罩.png" }
          },
          {
            category: "搬運包具",
            ancient: { name: "背簍", material: "藤條、竹篾(ㄇㄧㄝˋ)", pros: "堅固耐重適合搬運農作、通風透氣背部不易悶熱", cons: "體積龐大無法摺疊、空簍本身也有一定的重量", image: "thingsimages/b19.背簍.png" },
            modern: { name: "雙肩背包", material: "尼龍、帆布、人造纖維", pros: "質地輕軟、分層多方便分類收納、多具防潑水功能", cons: "承重極限通常不及背簍、長時間背負背部容易悶熱", image: "thingsimages/b20.雙肩背包.png" }
          },
          {
            category: "飲用吸管",
            ancient: { name: "竹吸管", material: "細竹管", pros: "純天然材質可完全自然分解、製作容易、帶有植物香氣", cons: "管壁內部不易清洗、若未確實乾燥非常容易發霉", image: "thingsimages/b21.竹吸管.png" },
            modern: { name: "環保吸管 (不鏽鋼/玻璃)", material: "不鏽鋼、強化玻璃", pros: "搭配毛刷好清洗、可長期重複使用、玻璃材質可看清污垢", cons: "質地堅硬跑跳時使用有戳傷危險、外出需額外準備收納盒", image: "thingsimages/b22.環保吸管.png" }
          },
          {
            category: "綑綁材料",
            ancient: { name: "藤蔓/草繩", material: "植物藤蔓、樹皮、稻草", pros: "在野外就地取材非常方便、純天然材質使用後可完全自然分解", cons: "長度受限於植物本身、乾燥後容易脆化斷裂、承重力較不穩定", image: "thingsimages/b23.草繩.png" },
            modern: { name: "尼龍繩/塑膠繩", material: "人造纖維、塑膠", pros: "韌性極佳能承受重物不易斷裂、不怕水與潮濕、長度可自由裁剪", cons: "廢棄後無法自然分解、若隨意丟棄容易造成野生動物被纏繞受傷", image: "thingsimages/b24.塑膠繩.png" }
          }
        ]
      },
      {
        id: "1-3",
        title: "搶救海洋大作戰",
        desc: "認識塑膠帶來的環境問題與減塑運動。",
        content: null
      },
      {
        id: "1-4",
        title: "減塑大作戰", // 這裡可以順便把標題改掉
        desc: "幫左側的塑膠物品，從右邊找出最適合的「環保替代品」！",
        content: [
          { plastic: { name: '塑膠杯', icon: '🥤' }, options: [{ name: '紙杯', icon: '🍵', correct: false }, { name: '環保杯', icon: '🧋', correct: true }, { name: '保特瓶', icon: '🧴', correct: false }] },
          { plastic: { name: '塑膠袋', icon: '🛍️' }, options: [{ name: '網袋', icon: '🧅', correct: false }, { name: '紙盒', icon: '📦', correct: false }, { name: '購物袋', icon: '👜', correct: true }] },
          { plastic: { name: '塑膠吸管', icon: '🥤' }, options: [{ name: '不鏽鋼吸管', icon: '🥢', correct: true }, { name: '免洗湯匙', icon: '🥄', correct: false }, { name: '竹籤', icon: '🍢', correct: false }] },
          { plastic: { name: '外帶盒', icon: '🥡' }, options: [{ name: '保麗龍盒', icon: '🥡', correct: false }, { name: '玻璃盒', icon: '🍱', correct: true }, { name: '包裝紙', icon: '🍬', correct: false }] },
          { plastic: { name: '寶特瓶', icon: '💧' }, options: [{ name: '鋁罐', icon: '🥫', correct: false }, { name: '不鏽鋼瓶', icon: '🍶', correct: true }, { name: '利樂包', icon: '🧃', correct: false }] },
          { plastic: { name: '免洗筷', icon: '🥢' }, options: [{ name: '餐具組', icon: '🍴', correct: true }, { name: '塑膠叉', icon: '🍴', correct: false }, { name: '竹籤', icon: '🍢', correct: false }] },
          { plastic: { name: '保鮮膜', icon: '🌯' }, options: [{ name: '塑膠蓋', icon: '🥘', correct: false }, { name: '蜂蠟巾', icon: '🐝', correct: true }, { name: '錫箔紙', icon: '🗞️', correct: false }] },
          { plastic: { name: '輕便雨衣', icon: '🧥' }, options: [{ name: '尼龍雨衣', icon: '☔', correct: true }, { name: '塑膠袋', icon: '🥡', correct: false }, { name: '遮陽傘', icon: '⛱️', correct: false }] }
        ]
      }
    ]
  },
};

// ==========================================
// 2. 狀態管理 (State) - 紀錄使用者目前的選擇
// ==========================================
const state = {
  currentWorld: 'artifacts', // 目前的大主題：'artifacts'
  currentLevel: '1-1',       // 目前的關卡，預設進入 1-1
  activeTab: 'indigenous',   // 目前的分頁：'indigenous' | 'han' (Level 1-1 用)
  selectedItemIndex: 0    // 目前選中的物品索引
};

function setLevel(levelId) {
  state.currentLevel = levelId;
  state.activeTab = 'indigenous';
  state.selectedItemIndex = levelId === '1-1' ? 0 : null;
  renderApp();
}

function setTab(tab) {
  state.activeTab = tab;
  state.selectedItemIndex = 0;
  renderApp();
}

function selectItem(index) {
  state.selectedItemIndex = index;
  renderApp();
}

// ==========================================
// 4. 元件渲染函數 (Templates) - 將資料轉換為 HTML 字串
// ==========================================

// 渲染關卡 1-1 (先民智慧百寶箱) - 已修正版本
function renderLevel1_1(data) {
  const currentItems = data.content[state.activeTab];
  const selectedItem = state.selectedItemIndex !== null ? currentItems[state.selectedItemIndex] : null;

  // 1. 左側選單：純文字、窄寬度設計
  let itemsHtml = currentItems.map((item, idx) => {
    const isSelected = state.selectedItemIndex === idx;
    const btnClass = isSelected
      ? 'bg-orange-600 text-white shadow-md border-orange-600'
      : 'bg-white text-orange-900 border-orange-100 hover:border-orange-300';

    return `
      <button onclick="selectItem(${idx})" class="w-full py-3 px-2 mb-2 rounded-lg border-2 text-center font-bold text-base transition-all ${btnClass}">
        ${item.name}
      </button>
    `;
  }).join('');

  // 2. 右側詳細資訊區
  let detailHtml = '';
  if (selectedItem) {
    detailHtml = `
      <div class="bg-white rounded-2xl overflow-hidden shadow-lg border border-orange-100 flex flex-col lg:flex-row h-full animate-fade-in">
        
<div class="w-full lg:w-3/5 aspect-[4/3] shrink-0 overflow-hidden rounded-2xl"> 
  <img src="${selectedItem.image}" 
       onerror="this.src='https://placehold.co/800x600?text=圖片路徑錯誤'" 
       class="w-full h-full object-cover block">
</div>

        <div class="p-6 md:p-8 flex-1 flex flex-col justify-between">
          <div>
            <h3 class="text-4xl font-black text-orange-700 mb-6 border-b-4 border-orange-50 pb-2">
              ${selectedItem.name}
            </h3>
            
            <div class="space-y-4 mb-8">
              <div class="text-xl flex items-center">
                <span class="font-bold text-orange-800 bg-orange-50 px-3 py-1 rounded-lg mr-4 shrink-0">材質</span>
                <span class="text-gray-700 font-medium">${selectedItem.material}</span>
              </div>
              <div class="text-xl flex items-center">
                <span class="font-bold text-blue-800 bg-blue-50 px-3 py-1 rounded-lg mr-4 shrink-0">用途</span>
                <span class="text-gray-700 font-medium">${selectedItem.usage}</span>
              </div>
            </div>
          </div>

          <div class="bg-emerald-50 p-6 rounded-2xl border-2 border-emerald-100">
            <div class="font-bold text-emerald-800 text-2xl mb-3 flex items-center gap-2">
              <i class="fa-solid fa-lightbulb text-emerald-500"></i> 先民的智慧
            </div>
            <p class="text-emerald-700 font-medium text-xl leading-relaxed">
              ${selectedItem.wisdom}
            </p>
          </div>
        </div>
      </div>
    `;
  } else {
    detailHtml = `
      <div class="bg-white/50 rounded-2xl border-2 border-dashed border-orange-200 h-full flex items-center justify-center text-orange-300 min-h-[400px]">
        <p class="text-2xl font-bold">👈 請選擇器物開始探索</p>
      </div>
    `;
  }

  // 3. 組合佈局：左側 32 (128px)，右側自動填滿
  return `
    <div class="bg-orange-50 rounded-2xl p-4 shadow-inner">
      <div class="flex justify-center gap-3 mb-6">
        <button onclick="setTab('indigenous')" class="px-8 py-2 rounded-full font-bold transition-all ${state.activeTab === 'indigenous' ? 'bg-orange-600 text-white shadow-md' : 'bg-orange-200 text-orange-800'}">🌲 原住民器物</button>
        <button onclick="setTab('han')" class="px-8 py-2 rounded-full font-bold transition-all ${state.activeTab === 'han' ? 'bg-orange-600 text-white shadow-md' : 'bg-orange-200 text-orange-800'}">🏮 漢人器物</button>
      </div>

      <div class="flex flex-col md:flex-row gap-6">
        <div class="w-full md:w-32 flex flex-col shrink-0">
          ${itemsHtml}
        </div>
        <div class="flex-1">
          ${detailHtml}
        </div>
      </div>
    </div>
  `;
}

// 渲染關卡 1-2 (古今器物超級變變變)
function renderLevel1_2(data) {
  const activeIdx = state.selectedItemIndex !== null ? state.selectedItemIndex : 0;
  const pair = data.content[activeIdx];

  // 生成類別切換按鈕
  const categoryTabsHtml = data.content.map((item, idx) => {
    const isSelected = activeIdx === idx;
    const btnClass = isSelected
      ? "bg-indigo-600 text-white shadow-md transform scale-105"
      : "bg-white text-indigo-700 hover:bg-indigo-50 border border-indigo-200";
    return `
      <button onclick="selectItem(${idx})" class="px-5 py-2 rounded-full font-bold transition-all ${btnClass}">
        ${item.category}
      </button>
    `;
  }).join('');

  // 核心表格：鎖定 4:3 圖片並消除空白
  const tableHtml = `
    <div class="overflow-hidden rounded-2xl shadow-xl border-2 border-slate-200 bg-white">
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse min-w-[700px]">
          <thead>
            <tr>
            <th class="p-3 w-[14%] bg-slate-700 text-white text-center text-lg font-black shrink-0">比較項目</th>
            <th class="p-5 w-[43%] bg-amber-500 text-white text-center text-3xl font-black border-r border-amber-600">古代器物</th>
            <th class="p-5 w-[43%] bg-blue-500 text-white text-center text-3xl font-black">現代器物</th>
            </tr>
          </thead>
          <tbody class="text-xl">
<tr class="border-b border-slate-200">
  <td class="p-4 font-black text-slate-600 bg-slate-100 text-center border-r border-slate-200">外觀圖片</td>
  
  <td class="p-2 bg-white ">
    <div class="w-full aspect-[4/3] overflow-hidden rounded-xl">
      <img src="${pair.ancient.image}" class="w-full h-full object-cover block">
    </div>
  </td>
  
  <td class="p-2 bg-white border-l-[4px] border-white">
    <div class="w-full aspect-[4/3] overflow-hidden rounded-xl">
      <img src="${pair.modern.image}" class="w-full h-full object-cover block">
    </div>
  </td>
</tr>
            <tr class="border-b border-slate-200">
              <td class="p-4 font-black text-slate-600 bg-slate-100 text-center border-r border-slate-200">物品名稱</td>
              <td class="p-6 text-center text-amber-900 text-3xl font-black border-r border-amber-100">${pair.ancient.name}</td>
              <td class="p-6 text-center text-blue-900 text-3xl font-black">${pair.modern.name}</td>
            </tr>
            <tr class="border-b border-slate-200">
              <td class="p-4 font-black text-slate-600 bg-slate-100 text-center border-r border-slate-200">主要材質</td>
              <td class="p-5 text-amber-900 font-bold border-r border-amber-100 text-2xl">${pair.ancient.material}</td>
              <td class="p-5 text-blue-900 font-bold text-2xl">${pair.modern.material}</td>
            </tr>
            <tr class="border-b border-slate-200">
              <td class="p-4 font-black text-slate-600 bg-slate-100 text-center border-r border-slate-200">優點</td>
              <td class="p-5 text-emerald-800 leading-relaxed border-r border-amber-100 font-medium text-lg">${pair.ancient.pros}</td>
              <td class="p-5 text-emerald-800 leading-relaxed font-medium text-lg">${pair.modern.pros}</td>
            </tr>
            <tr>
              <td class="p-4 font-black text-slate-600 bg-slate-100 text-center border-r border-slate-200">缺點</td>
              <td class="p-5 text-rose-800 leading-relaxed border-r border-amber-100 font-medium text-lg">${pair.ancient.cons}</td>
              <td class="p-5 text-rose-800 leading-relaxed font-medium text-lg">${pair.modern.cons}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `;

  return `
    <div class="bg-indigo-50 rounded-3xl p-6 shadow-inner animate-fade-in">
      <div class="flex flex-wrap justify-center gap-2 mb-8">
        ${categoryTabsHtml}
      </div>
      
      <div class="max-w-5xl mx-auto">
        ${tableHtml}
      </div>
    </div>
  `;
}
// 渲染關卡 1-3 (搶救海洋大作戰)
function renderLevel1_3(data) {
  return `
    <div id="ocean-game-container" class="relative w-full h-[600px] flex flex-col rounded-2xl overflow-hidden border-4 border-blue-100 bg-white animate-fade-in">
        
        <div class="relative w-full p-3 md:p-4 bg-white/80 z-50 flex justify-between items-center shadow-sm">
            <h3 class="text-lg md:text-xl font-bold text-blue-800">🏖️ ${data.title}</h3>
            <div class="flex gap-2 md:gap-4 items-center">
                <p class="text-sm md:text-base font-bold text-gray-700 bg-white px-3 py-1 rounded-full shadow-sm border border-gray-200">
                    待拾物品: <span id="items-left" class="text-red-500 text-lg">0</span> / 10
                </p>
                <button onclick="initOceanGame()" class="bg-blue-500 text-white text-sm px-4 py-2 rounded-full hover:bg-blue-600 transition shadow">
                    重新開始
                </button>
            </div>
        </div>

        <div id="bins-area" class="w-full bg-blue-50/50 p-4 border-b-2 border-dashed border-gray-200 z-40 flex flex-wrap justify-center gap-2 md:gap-4 shrink-0">
            <div class="bin-container" data-type="paper" style="border-color: #818CF8;">
                <div class="bin-icon text-white" style="background-color: #818CF8;">📄</div>
                <div class="bin-label text-sm md:text-base">紙 類</div>
            </div>
            <div class="bin-container" data-type="plastic" style="border-color: #FBBF24;">
                <div class="bin-icon text-white" style="background-color: #FBBF24;">🧴</div>
                <div class="bin-label text-sm md:text-base">塑膠類</div>
            </div>
            <div class="bin-container" data-type="metal" style="border-color: #F87171;">
                <div class="bin-icon text-white" style="background-color: #F87171;">🥫</div>
                <div class="bin-label text-sm md:text-base">鐵金屬</div>
            </div>
            <div class="bin-container" data-type="glass" style="border-color: #34D399;">
                <div class="bin-icon text-white" style="background-color: #34D399;">🍾</div>
                <div class="bin-label text-sm md:text-base">玻璃類</div>
            </div>
            <div class="bin-container" data-type="general" style="border-color: #6B7280;">
                <div class="bin-icon text-white" style="background-color: #6B7280;">🗑️</div>
                <div class="bin-label text-sm md:text-base">一般垃圾</div>
            </div>
        </div>

        <div id="beach-area" class="relative flex-1 w-full bg-[#FFE4B5] p-4 overflow-hidden"></div>

        <div id="game-over-mask" class="hidden absolute inset-0 bg-black/80 z-[100] flex flex-col justify-center items-center text-white backdrop-blur-sm">
            <h2 class="text-4xl md:text-5xl font-extrabold mb-4 animate-bounce">🏖️ 淨灘完成！ 🏖️</h2>
            <p class="text-lg mb-8">謝謝你還給大自然乾淨的沙灘。</p>
            <button onclick="initOceanGame()" class="bg-white text-blue-600 font-bold px-8 py-3 rounded-full shadow-lg hover:scale-105 transition">
                再玩一次
            </button>
        </div>
    </div>
  `;
}

// 渲染建置中關卡
function renderPlaceholder(data) {
  return `
    <div class="bg-gray-50 rounded-3xl p-10 text-center border-4 border-dashed border-gray-200">
      <div class="text-6xl mb-4">🚧</div>
      <h2 class="text-2xl font-bold text-gray-700 mb-2">${data.title}</h2>
      <p class="text-gray-500 mb-6">${data.desc}</p>
      <p class="text-sm text-gray-400">網頁開發工程師努力建置中，敬請期待此關卡的互動遊戲！</p>
    </div>
  `;
}

// 渲染關卡選單
function renderLevelSelector() {
  const worldData = websiteData[state.currentWorld];
  const levelsHtml = worldData.levels.map(level => {
    const isActive = state.currentLevel === level.id;
    const btnClass = isActive
      ? 'bg-indigo-600 text-white shadow-lg scale-105'
      : 'bg-white text-slate-600 hover:bg-indigo-50 hover:text-indigo-700 shadow-sm border border-slate-200';

    const checkIcon = isActive ? `<i class="fa-solid fa-circle-check text-indigo-200"></i>` : '';

    return `
<button onclick="setLevel('${level.id}')" class="relative p-4 rounded-2xl transition-all flex items-center justify-center text-center min-h-[64px] ${btnClass}">
        <h3 class="font-bold text-lg leading-tight">${level.title}</h3>
        <div class="absolute right-4">
          ${checkIcon}
        </div>
      </button>
    `;
  }).join('');

  return `<div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">${levelsHtml}</div>`;
}

// ==========================================
// 5. 主渲染程式 (App rendering) - 網頁載入時的主要進入點
// ==========================================
function renderApp() {
  const appContainer = document.getElementById('app');
  const worldData = websiteData[state.currentWorld];
  const currentLevelData = worldData.levels.find(l => l.id === state.currentLevel);

  let levelContentHtml = '';
  if (state.currentLevel === '1-1') {
    levelContentHtml = renderLevel1_1(currentLevelData);
  } else if (state.currentLevel === '1-2') {
    levelContentHtml = renderLevel1_2(currentLevelData);
  } else if (state.currentLevel === '1-3') {
    levelContentHtml = renderLevel1_3(currentLevelData);
  } else if (state.currentLevel === '1-4') {
    levelContentHtml = renderLevel1_4(currentLevelData);
  } else {
    levelContentHtml = renderPlaceholder(currentLevelData);
  }

  appContainer.innerHTML = `
    <main class="max-w-6xl mx-auto px-4 mt-8">
      <div class="mb-8">
        <h2 class="text-3xl font-black text-slate-800 mb-2 border-l-8 border-indigo-500 pl-4">
          ${worldData.title}
        </h2>
      </div>

      ${renderLevelSelector()}

      <div class="bg-white rounded-3xl shadow-xl p-2 md:p-4 border-4 border-white/50 backdrop-blur-sm mb-12">
        ${levelContentHtml}
      </div>
    </main>
  `;

  // ★ 關鍵修改：確保切換到 1-3 關卡時，自動啟動遊戲機制 ★
  if (state.currentLevel === '1-3') {
    // 稍微延遲 0.1 秒，確保沙灘的 HTML 已經完全長在畫面上，再執行灑垃圾的動作
    setTimeout(() => {
      if (typeof initOceanGame === 'function') {
        initOceanGame();
      }
    }, 100);
  }
}
// 當整個 HTML 載入完成後，執行第一次畫面渲染
document.addEventListener('DOMContentLoaded', renderApp);

// ==========================================
// 搶救海洋大作戰 - 遊戲邏輯區
// ==========================================
const OCEAN_TRASH_DATA = [
  { type: 'paper', icon: '📄', label: '廣告單', size: '2.5rem' },
  { type: 'paper', icon: '📋', label: '舊考卷', size: '2.5rem' },
  { type: 'plastic', icon: '🧴', label: '塑膠瓶', size: '3rem' },
  { type: 'plastic', icon: '🥤', label: '塑膠杯', size: '2.5rem' },
  { type: 'glass', icon: '🍾', label: '玻璃瓶', size: '3rem' },
  { type: 'glass', icon: '🍸', label: '碎玻璃', size: '2rem' },
  { type: 'metal', icon: '🥫', label: '啤酒罐', size: '2.5rem' },
  { type: 'metal', icon: '🔩', label: '鐵釘', size: '2rem' },
  { type: 'plastic', icon: '🥡', label: '包裝盒', size: '2.5rem' },
  { type: 'general', icon: '🚬', label: '菸蒂', size: '1.5rem' },
  { type: 'general', icon: '🧻', label: '衛生紙', size: '2.5rem' }
];
const OCEAN_NATURAL_DATA = ['🐚', '🪵', '🍃', '🪨', '🍀', '✨'];

// 總共 10 樣物品
let oceanGameState = { itemsToPickup: 10, currentScore: 0 };

// ★ 補上這一段：減塑大作戰的進度狀態 ★
let reducePlasticState = {
  currentIndex: 0,
  isAnimating: false
};

function initOceanGame() {
  const beachArea = document.getElementById('beach-area');
  const itemsLeftSpan = document.getElementById('items-left');
  const gameOverMask = document.getElementById('game-over-mask');
  const bins = document.querySelectorAll('.bin-container');

  if (!beachArea) return; // 防呆機制，確保有此畫面

  oceanGameState.currentScore = 0;
  itemsLeftSpan.innerText = oceanGameState.itemsToPickup;
  gameOverMask.classList.add('hidden');
  beachArea.innerHTML = '';

  // 初始化回收桶拖曳事件
  bins.forEach(bin => {
    bin.ondragover = (e) => { e.preventDefault(); bin.classList.add('drag-over'); e.dataTransfer.dropEffect = 'move'; };
    bin.ondragleave = () => { bin.classList.remove('drag-over'); };
    bin.ondrop = (e) => {
      e.preventDefault();
      bin.classList.remove('drag-over');
      const trashId = e.dataTransfer.getData('text/plain');
      const trashEl = document.getElementById(trashId);
      if (!trashEl) return;

      if (trashEl.dataset.type === bin.dataset.type) {
        trashEl.remove();
        oceanGameState.currentScore++;
        const itemsLeft = oceanGameState.itemsToPickup - oceanGameState.currentScore;
        itemsLeftSpan.innerText = itemsLeft;
        if (itemsLeft <= 0) setTimeout(() => gameOverMask.classList.remove('hidden'), 500);
      } else {
        // 【修改這裡】取消桶子放大，改為顯示錯誤提示文字
        const oldMsg = document.getElementById('wrong-msg');
        if (oldMsg) oldMsg.remove();

        const msg = document.createElement('div');
        msg.id = 'wrong-msg';
        msg.innerText = "❌ 分類錯誤，請再試一次！";
        msg.className = 'fixed whitespace-nowrap bg-red-50 text-red-700 border-2 border-red-500 px-4 py-2 rounded-full shadow-lg font-bold pointer-events-none z-[100] transition-all duration-1000';

        // 讓提示文字出現在滑鼠放開(也就是該回收桶)的位置附近
        msg.style.left = `${e.clientX - 80}px`;
        msg.style.top = `${e.clientY - 40}px`;

        document.body.appendChild(msg);

        // 加上往上飄並淡出的動畫
        setTimeout(() => {
          msg.style.opacity = '0';
          msg.style.transform = 'translateY(-30px)';
        }, 50);

        // 動畫結束後徹底移除元素
        setTimeout(() => msg.remove(), 1050);
      }
    };
  });

  // 隨機定位函數
  function getPos() {
    const w = beachArea.clientWidth, h = beachArea.clientHeight;
    return {
      x: Math.random() * (w - 60) + 10,
      y: Math.random() * (h - 60) + 10
    };
  }

  // 1. 灑上大自然裝飾
  for (let i = 0; i < 15; i++) {
    const item = document.createElement('span');
    const pos = getPos();
    item.innerText = OCEAN_NATURAL_DATA[Math.floor(Math.random() * OCEAN_NATURAL_DATA.length)];

    item.className = 'absolute opacity-80 cursor-pointer hover:scale-110 transition z-0';
    item.style.fontSize = '2rem';
    item.style.left = `${pos.x}px`;
    item.style.top = `${pos.y}px`;
    item.style.transform = `rotate(${Math.random() * 360}deg)`;
    item.draggable = true;

    const handleNatureItem = (e) => {
      e.preventDefault();
      const oldMsg = document.getElementById('nature-msg');
      if (oldMsg) oldMsg.remove();

      const msg = document.createElement('div');
      msg.id = 'nature-msg';
      msg.innerText = "🌱 這是大自然的物品，請留在沙灘上！";
      msg.className = 'absolute whitespace-nowrap bg-emerald-50 text-emerald-700 border-2 border-emerald-400 px-4 py-2 rounded-full shadow-md font-bold pointer-events-none z-[100] transition-all duration-1000';

      let msgX = pos.x - 80;
      if (msgX < 10) msgX = 10;
      msg.style.left = `${msgX}px`;
      msg.style.top = `${Math.max(0, pos.y - 50)}px`;

      beachArea.appendChild(msg);

      setTimeout(() => {
        msg.style.opacity = '0';
        msg.style.transform = 'translateY(-30px)';
      }, 50);

      setTimeout(() => msg.remove(), 1050);
    };

    item.ondragstart = handleNatureItem;
    item.onclick = handleNatureItem;
    beachArea.appendChild(item);
  }

  // 2. 灑上需要撿拾的垃圾
  const shuffledTrash = [...OCEAN_TRASH_DATA].sort(() => 0.5 - Math.random());
  for (let i = 0; i < oceanGameState.itemsToPickup; i++) {
    const data = shuffledTrash[i];
    const item = document.createElement('span');
    const pos = getPos();

    item.innerText = data.icon;
    item.title = data.label;
    item.className = 'absolute hover:scale-125 transition cursor-grab z-10';
    item.style.fontSize = data.size;
    item.style.left = `${pos.x}px`;
    item.style.top = `${pos.y}px`;
    item.style.transform = `rotate(${Math.random() * 60 - 30}deg)`;

    item.draggable = true;
    item.dataset.type = data.type;
    item.id = `trash-${Date.now()}-${Math.random()}`;

    item.ondragstart = (e) => {
      e.target.style.opacity = '0.5';
      e.dataTransfer.setData('text/plain', e.target.id);
      e.dataTransfer.effectAllowed = 'move';
    };
    item.ondragend = (e) => {
      e.target.style.opacity = '1';
      bins.forEach(b => b.classList.remove('drag-over'));
    };

    beachArea.appendChild(item);
  }
}
function renderLevel1_4(data) {
  // 檢查遊戲是否結束
  if (reducePlasticState.currentIndex >= data.content.length) {
    return `
      <div class="bg-emerald-50 rounded-3xl p-10 text-center border-4 border-emerald-200 flex flex-col items-center justify-center min-h-[400px]">
        <h2 class="text-4xl font-black text-emerald-800 mb-4">🌍 減塑任務大成功！</h2>
        <button onclick="resetPlasticGame()" class="bg-emerald-500 text-white font-bold px-10 py-4 rounded-full shadow-lg">再挑戰一次</button>
      </div>`;
  }

  const currentQ = data.content[reducePlasticState.currentIndex];

  // 【關鍵：洗牌機制】這行代碼會把選項順序隨機弄亂
  const shuffledOptions = [...currentQ.options].sort(() => Math.random() - 0.5);

  const optionsHtml = shuffledOptions.map(opt => `
    <button onclick="checkPlasticAnswer(${opt.correct})" class="bg-white border-4 border-gray-100 hover:border-emerald-300 rounded-2xl p-6 transition-all transform hover:scale-105 flex flex-col items-center">
      <div class="text-5xl mb-2">${opt.icon}</div>
      <div class="text-lg font-bold text-gray-700">${opt.name}</div>
    </button>`).join('');

  return `
    <div class="bg-emerald-50 rounded-3xl p-6 md:p-10">
      <div class="text-center mb-8">
        <h2 class="text-3xl font-black text-emerald-800 mb-2">🌿 ${data.title}</h2>
        <div class="inline-block bg-white text-emerald-600 font-bold px-4 py-1 rounded-full border border-emerald-200">
            進度：${reducePlasticState.currentIndex + 1} / ${data.content.length}
        </div>
      </div>
      <div class="flex flex-col md:flex-row gap-8 items-center justify-center max-w-4xl mx-auto">
        <div class="bg-white rounded-3xl p-8 border-4 border-rose-200 text-center w-64 shadow-md">
          <div class="text-7xl mb-2">${currentQ.plastic.icon}</div>
          <h3 class="text-xl font-bold text-gray-800">${currentQ.plastic.name}</h3>
        </div>
        <div class="text-4xl text-emerald-300 rotate-90 md:rotate-0">➡️</div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 flex-1">${optionsHtml}</div>
      </div>
    </div>`;
}
// 遊戲重置函數
function resetPlasticGame() {
  reducePlasticState.currentIndex = 0;
  reducePlasticState.isAnimating = false;
  renderApp(); // 重新刷畫面
}

// 答案檢查函數
function checkPlasticAnswer(isCorrect) {
  if (reducePlasticState.isAnimating) return;

  // 建立提示訊息元素
  const msg = document.createElement('div');
  msg.className = 'fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-8 py-4 rounded-full shadow-2xl font-black text-2xl z-[200] animate-bounce';

  if (isCorrect) {
    reducePlasticState.isAnimating = true;
    msg.innerText = "✨ 答對了！這真是環保好選擇！";
    msg.classList.add('bg-emerald-500', 'text-white');
    document.body.appendChild(msg);

    setTimeout(() => {
      msg.remove();
      reducePlasticState.currentIndex++; // 進度加 1
      reducePlasticState.isAnimating = false;
      renderApp(); // 讓網頁畫出下一題
    }, 1200);
  } else {
    msg.innerText = "❌ 不太對喔，再試試看！";
    msg.classList.add('bg-rose-500', 'text-white');
    document.body.appendChild(msg);

    setTimeout(() => {
      msg.remove();
    }, 1000);
  }
}