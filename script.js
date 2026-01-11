const spots = [
  {
    name: "淺草寺",
    desc: "淺草寺（日語：浅草寺／せんそうじ Sensō ji），正式名稱為金龍山淺草寺（日語：金龍山浅草寺／きんりゅうざんせんそうじ Kinryuuzan Sensō ji），位於日本東京都台東區淺草二丁目，是東京都內歷史最悠久的寺院。山號為金龍山。供奉的本尊是聖觀音。原屬天台宗，於第二次世界大戰後獨立，成為聖觀音宗的總本山。觀音菩薩本尊通稱為「淺草觀音」。",
    access: "搭乘銀座線至淺草站，步行約5分鐘。",
    image: "https://cdn.zekkei-japan.jp/images/spots/0b6079b6bb893a525c39c88eb5d95077.jpg",
    map: "https://www.google.com/maps?q=Asakusa&output=embed"
  },
  {
    name: "東京鐵塔",
    desc: "東京鐵塔（日語：東京タワー／とうきょうタワー Tōkyō tawā，中文亦譯為東京塔），正式名稱為日本電波塔（日本電波塔／にっぽんでんぱとう Nippon denpatō），是位於日本東京芝公園的一座電波塔。建於1958年。高332.9公尺（1,092 英尺），是日本第二高的結構物，僅次於東京晴空塔。該塔結構以巴黎艾菲爾鐵塔為範本而建造，漆成白色和國際橙色，以符合航空安全法規。",
    image: "https://prd-static.gltjp.com/glt/data/article/13000/12052/20191110_220429_a19d59a4_w1920.jpg",
    access: "搭乘大江戶線至赤羽橋站，步行約5分鐘。",
    map: "https://www.google.com/maps?q=Tokyo+Tower&output=embed"
  },
  {
    name: "澀谷十字路口",
    desc: "澀谷十字路口，全稱澀谷全向交叉路口（日語：渋谷スクランブル交差点／しぶやスクランブルこうさてん Shibuya sukuranburu kōsaten），是位於日本東京都澀谷區的路口，採用行人保護時相。正式名稱為澀谷站前交叉口（渋谷駅前交差点）。該路口座落於JR澀谷站西北側，是澀谷人流往來最密集的地方，被視為日本都市風景的象徵[1]，也被稱為「世界最著名路口」之一[2][3]。據2016年統計，在人流往來較多時，一次綠燈（約2分）的時間內有約3,000人通過該路口。",
    image: "https://images.unsplash.com/photo-1542051841857-5f90071e7989",
    access: "搭乘 JR 山手線至澀谷站，出站即達。",
    map: "https://www.google.com/maps?q=Shibuya+Crossing&output=embed"
  },
  {
    name: "上野公園",
    desc: "上野公園（日語：上野公園／うえのこうえん Ueno kōen），全名上野恩賜公園（上野恩賜公園／うえのおんしこうえん Ueno onshi kōen），是位於日本東京都台東區上野的公園，也是日本第一座公園，佔地約53萬平方公尺。全域在1873年指定為公園、1876年正式開園。公園原屬日本皇室所有，至1924年始由大正天皇下賜（恩賜）予東京市管理，故冠名「恩賜公園」。目前由東京都建設局管轄。目前「上野公園」也是正式地名，為東京都台東區的下屬町名。",
    image: "https://static.gltjp.com/glt/data/article/21000/20394/20230831_131736_902a620c_w1920.webp",
    access: "搭乘 JR 至上野站，步行約2分鐘。",
    map: "https://www.google.com/maps?q=Ueno+Park&output=embed"
  },
  {
    name: "明治神宮",
    desc: "明治神宮（日語：明治神宮／めいじじんぐう Meiji Jingū）是位於日本東京都澀谷區的神社，供奉明治天皇（第122代，同時為近現代第1代天皇）、昭憲皇太后（明治天皇皇后）的靈位。1920年啟用，占地70公頃，緊臨著原宿、新宿等東京兩大商圈，占據了從代代木到原宿站之間的整片地帶，與相鄰的代代木公園構成東京都內除了皇居以外最大的一塊綠地。正式書記中，「宮」的寫法採取日本古代常見寫法，下方「呂」中間沒有一撇「丿」，為「明治神宫」。",
    image: "https://th.bing.com/th/id/R.76dc76bb527670cc984b93e41a52d116?rik=Kx8c9GHX6aJucw&pid=ImgRaw&r=0",
    access: "搭乘 JR 至原宿站，步行約10分鐘。",
    map: "https://www.google.com/maps?q=Meiji+Jingu&output=embed"
  }
];

const foods = [
  {
    name: "廻転鮨銀座おのでら本店",
    desc: "來自銀座、連續四年獲得米其林二星的迴轉壽司名店。每日從豐洲市場直送海鮮，堅持現點現做，並使用高級「赤醋飯」。",
    access: "表參道站 A1 出口步行 1 分鐘。",
    image: "https://marukoblog.tw/wp-content/uploads/2024/01/%E9%8A%80%E5%BA%A7%E9%AE%A8_1-scaled.jpg",
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d25931.634708596972!2d139.67193527431644!3d35.665813299999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188dd122b193c9%3A0x30641d8efc7d0a5b!2sConveyor%20Kaiten%20Sushi%20Ginza%20Onodera%20HONTEN!5e0!3m2!1szh-TW!2stw!4v1768154106704!5m2!1szh-TW!2stw"
  },
  {
    name: "Blue Bottle Coffee (澀谷公園店)",
    desc: "位於澀谷北谷公園內，兩層樓的落地玻璃建築設計，白天採光極佳，夜晚則有不同氛圍。這是藍瓶咖啡在東京最具特色的分店之一，很適合外帶一杯咖啡坐在公園長椅上，享受東京慢活時光。",
    access: "搭乘 JR 山手線至澀谷站，步行約十分鐘。",
    image: "https://marukoblog.tw/wp-content/uploads/2023/12/%E8%97%8D%E7%93%B6_13-scaled.jpg",
    map:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12965.857794685515!2d139.68468569827024!3d35.665564290766014!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188db56f1c7a89%3A0x842e161c85415579!2z6JeN55O25ZKW5ZWhIOa-gOiwtw!5e0!3m2!1szh-TW!2stw!4v1768160564415!5m2!1szh-TW!2stw"
  },
  {
    name: "Ivorish 法式吐司",
    desc: "來自福岡的超人氣法式吐司專賣店，經常大排長龍。",
    access: "搭乘 JR 山手線至澀谷站，步行約五分鐘。",
    image: "https://marukoblog.tw/wp-content/uploads/flickr/46598006722_5931895671_c.jpg",
    map:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3241.5707480117444!2d139.6964242109414!3d35.662946072478874!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188ca8d89acf6d%3A0xe7aa4c7f4dc71434!2zSXZvcmlzaCDmuIvosLflupc!5e0!3m2!1szh-TW!2stw!4v1768160750955!5m2!1szh-TW!2stw"
  },
  {
    name: "築地虎杖うに虎",
    desc: "築地場外市場的海膽專門店，主打五種以上產地海膽的奢華丼飯。早上七點就營業！不用預約也能吃到，推薦點「海膽五種食べ比べ」，享受實現海膽自由的奢華早餐。",
    access: "搭乘地鐵日比谷線至築地站，步行約兩分鐘。",
    image: "https://marukoblog.tw/wp-content/uploads/2025/02/%E9%8A%80%E5%BA%A7%E6%97%A9%E9%A4%90-_5.jpg",
    map:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3241.4638403962376!2d139.7679291109414!3d35.66557927247801!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188bdf270a08ed%3A0x6d303301c3bd21f8!2sTsukiji%20Unitora%20Nakadori!5e0!3m2!1szh-TW!2stw!4v1768160985865!5m2!1szh-TW!2stw"
  },
  {
    name: "狐狸屋牛雜丼",
    desc: "築地 70 年老字號，經過就能聞到濃濃醬香。雖然要立食（站著吃）且大排長龍，但那燉煮到入味的牛雜與熱騰騰白飯，是老饕最愛的重口味早餐。注意店家只營業到中午喔！",
    access: "搭乘地鐵日比谷線至築地站，步行約三分鐘。",
    image: "https://marukoblog.tw/wp-content/uploads/2024/01/%E7%8B%90%E7%8B%B8%E5%B1%8B%E7%89%9B%E4%B8%BC_1-scaled.jpg",
    map:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3241.4575553210625!2d139.7672632109415!3d35.66573407247797!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188bdedd884c3f%3A0x955ce7e61b61f102!2z54uQ54u45bGL54mb5Li8!5e0!3m2!1szh-TW!2stw!4v1768161090868!5m2!1szh-TW!2stw"
  }
];

// ===== 生成景點卡片 =====
const spotList = document.getElementById("spotList");
spots.forEach((spot, index) => {
  const div = document.createElement("div");
  div.className = "card";
  div.innerText = spot.name;
  div.onclick = () => showSpot(index);
  spotList.appendChild(div);
});

// ===== 生成美食卡片 =====
const foodList = document.getElementById("foodList");
foods.forEach((food, index) => {
  const div = document.createElement("div");
  div.className = "card";
  div.innerText = food.name;
  div.onclick = () => showFood(index);
  foodList.appendChild(div);
});

// ===== 點擊景點 / 美食顯示詳細資訊 =====
function showSpot(index) {
  const spot = spots[index];
  document.getElementById("detailSection").style.display = "grid";
  document.getElementById("spotName").innerText = spot.name;
  document.getElementById("spotDesc").innerText = spot.desc;
  document.getElementById("spotAccess").innerText = spot.access;
  document.getElementById("spotImage").src = spot.image;
  document.getElementById("map").src = spot.map;
}

function showFood(index) {
  const food = foods[index];
  document.getElementById("detailSection").style.display = "grid";
  document.getElementById("spotName").innerText = food.name;
  document.getElementById("spotDesc").innerText = food.desc;
  document.getElementById("spotAccess").innerText = food.access;
  document.getElementById("spotImage").src = food.image;
  document.getElementById("map").src = food.map;
}

// ===== 分頁切換 =====
function showTab(tab) {
  if(tab === 'spots'){
    document.getElementById("spotListContainer").style.display = "block";
    document.getElementById("foodListContainer").style.display = "none";
  } else {
    document.getElementById("spotListContainer").style.display = "none";
    document.getElementById("foodListContainer").style.display = "block";
  }
  document.getElementById("detailSection").style.display = "none"; // 切換時隱藏詳細區
}

