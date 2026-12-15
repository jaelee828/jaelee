/*
  ============================================================
  사이트의 모든 작업 내용은 이 파일 하나에서 관리합니다.
  - 작업 추가: 아래 목록에 { ... } 블록 하나를 복사해서 붙여넣고 내용 수정
  - 순서: 목록에 적힌 순서대로 사이트에 나옵니다
  - year: 연도 (같은 연도끼리 묶여서 최신 연도가 위로)
  - cover: 리스트에서 마우스를 올렸을 때 화면 전체에 뜨는 이미지
  - blocks: 작업 페이지 내용 (text = 글, images = 이미지 묶음)
  ============================================================
*/

const IMG = "https://images.squarespace-cdn.com/content/v1/673ccb17db43902bfe8e0674/";
// ↑ 지금은 스퀘어스페이스 서버의 이미지를 임시로 불러오고 있어요.
//   구독을 해지하기 전에 이미지를 images/ 폴더에 넣고 경로를 바꿔 주세요.

const SITE = {
  name: "Jae Lee",
  role: "Art Director",
  email: "lee592323@gmail.com",
  phone: "+1 551 799 4735",
  resume: "#", // ← 이력서 구글 드라이브 링크를 여기에 붙여넣기
};

const PROJECTS = [
  // ───────────────────────── WORK ─────────────────────────
  {
    id: "skip-the-fantasy", hero: "images/skip-the-fantasy/ooh-car-crash-v2.webp",
    video: "videos/skip-the-fantasy.mp4", poster: "videos/skip-the-fantasy.jpg",
    category: "work",
    year: 2025,
    title: "Skip the Fantasy",
    client: "Hinge",
    cover: "images/skip-the-fantasy/ooh-car-crash-v2.webp",
    blocks: [
      { text: "Couples that have met on apps often skip the story on how they met, or think they need some grand story like a hollywood movie. But truthfully, it doesn't matter how you meet. It just matters that you actually met." },
      { images: [ "images/skip-the-fantasy/ooh-car-crash-v2.webp" ]},
      { images: [ "youtube:wa0NONjAYmU", "youtube:LJPk4jyFBkI" ]},
      { images: [ "images/skip-the-fantasy/ooh-train-v2.webp", "images/skip-the-fantasy/ooh-runners.webp" ]},
      { heading: "Travel Activity · The Romantic Destination You’ve Been Searching For",
        text: "People see places like Paris or the Eiffel Tower as romantic spots where love might happen. But those movie moments rarely do. So Hinge reframes it: “If you didn’t find love there, find it here.” The idea is to position Hinge as the real romantic activity." },
      { images: [ "images/skip-the-fantasy/ooh-new-york.webp", "images/skip-the-fantasy/ooh-london.webp", "images/skip-the-fantasy/ooh-paris.webp" ]},
      { heading: "Activation · Hijacking Travel Activity Platforms",
        text: "Position Hinge as a “romantic activity” on travel booking sites, treating it like a tour or experience you can book." },
      { images: [ "images/skip-the-fantasy/expedia.webp" ]},
      { heading: "Activation · Adult Fairy Tale",
        text: "Disney-style fairy tales don’t happen in real life. So Hinge created a “Reality Check Romance Book” for adults." },
      { images: [ "images/skip-the-fantasy/fairy-tale-books.webp" ]},
      { book: [ "images/skip-the-fantasy/book/01.webp", "images/skip-the-fantasy/book/02.webp", "images/skip-the-fantasy/book/03.webp", "images/skip-the-fantasy/book/04.webp", "images/skip-the-fantasy/book/05.webp", "images/skip-the-fantasy/book/06.webp", "images/skip-the-fantasy/book/07.webp", "images/skip-the-fantasy/book/08.webp", "images/skip-the-fantasy/book/09.webp" ]}
    ],
  },
  {
    id: "good-runners", hero: "images/nike/hero.webp",
    category: "work",
    year: 2025,
    title: "Good Runners Buy Nike, Great Runners Throw Nike Away",
    client: "Nike",
    cover: "images/nike/hero.webp",
    thumbColor: "#111",
    blocks: [
      { text: "You can read a runner by the bottom of their shoes. A sole worn flat is proof of every early morning and every extra mile. Great runners don’t retire a pair halfway. They run it into the ground, and only then let it go. Nike turns that last, worn-out pair into a badge of honor." },
      { images: [ "images/nike/hero.mp4" ]},
      { heading: "Activation · Infinity Track",
        text: "A track with no finish line, built for runners who keep going until their shoes give out first." },
      { images: [ "images/nike/infinity-top.webp", "images/nike/infinity-angle.webp" ]},
      { heading: "Activation · Run for Nothing",
        text: "An ultra-endurance race with no set distance. It ends when your Nike soles do." },
      { images: [ "images/nike/run-for-nothing.webp" ]},
      { images: [ "images/nike/run-for-nothing.mp4" ]},
      { heading: "Activation · Nike x The Met",
        text: "An exhibition that treats fully worn-out running shoes like masterpieces, honoring the pairs their owners never gave up on." },
      { images: [ "images/nike/met-banner.webp" ]},
      { images: [ "images/nike/met-statue.webp", "images/nike/met-tombstones.webp" ]},
      { heading: "Activation · The Finish Bin",
        text: "Street bins made only for shoes that are truly finished, a nudge for runners who toss their pairs too early." },
      { images: [ "images/nike/finish-bin.webp" ]},
      { heading: "Activation · Repackaging",
        text: "Once a pair is worn to the end, runners can lay it to rest in a keepsake box that carries their story with it." },
      { narrow: true, images: [ "images/nike/box-set.webp" ]},
      { narrow: true, grid: true, images: [ "images/nike/box-hands.webp", "images/nike/box-letter.webp" ]}
    ],
  },
  {
    id: "you-are-one-of-us", hero: "videos/you-are-one-of-us.mp4",
    video: "videos/you-are-one-of-us.mp4", poster: "videos/you-are-one-of-us.jpg",
    category: "work",
    year: 2025,
    title: "You Are One of Us",
    client: "New York Yankees",
    thumb: "images/you-are-one-of-us/thumb.webp",
    cover: "images/you-are-one-of-us/nepo-subway.webp",
    blocks: [
      { text: "New York is a city of differences. Different backgrounds, ages, identities. But when people wear the same cap and cheer for the same team, they become one. This campaign challenges the way we label people. Using bold, stereotype-driven words to grab attention, then reframing them as something shared." },
      { images: [ "film:you-are-one-of-us" ]},
      { images: [ "images/you-are-one-of-us/nepo-baby.webp" ]},
      { images: [ "images/you-are-one-of-us/drag-queen.webp" ]},
      { images: [ "images/you-are-one-of-us/couch-potato.webp" ]},
      { images: [ "images/you-are-one-of-us/fin-bro.webp" ]},
      { images: [ "images/you-are-one-of-us/karen.webp" ]},
      { grid: true, cols: 4, images: [
        "images/you-are-one-of-us/ipad-kid.webp",
        "images/you-are-one-of-us/metal-head.webp",
        "images/you-are-one-of-us/red-neck.webp",
        "images/you-are-one-of-us/tech-bro.webp"
      ]},
      { images: [
        "images/you-are-one-of-us/wildposting.webp",
        "images/you-are-one-of-us/nepo-subway.webp",
        "images/you-are-one-of-us/ooh-fin-bro.webp"
      ]},
      { heading: "Pin Your Identity",
        text: "A series of pins allows people to express who they are, while still being part of the same team." },
      { images: [
        "images/you-are-one-of-us/pins.webp",
        "images/you-are-one-of-us/pin-afro.webp",
        "images/you-are-one-of-us/pin-korean.webp",
        "images/you-are-one-of-us/pin-black.webp"
      ]},
      { heading: "The Roster",
        text: "The campaign extends into baseball card–style portraits of New York–based influencers from different backgrounds, bringing them together into a single collective image." },
      { images: [ "images/you-are-one-of-us/card-spread.mp4" ]},
      { images: [ "images/you-are-one-of-us/mural.webp" ]},
      { heading: "Under the Brim",
        text: "A challenge where fans write their identity under the brim of their cap and share it to show they’re one of us." },
      { feed: true, images: [
        "images/you-are-one-of-us/caps-grid-1.webp",
        "images/you-are-one-of-us/caps-grid-2.webp"
      ]}
    ],
  },
  {
    id: "brooklyn-is-not-for-sale", hero: "autofilm:brooklyn-is-not-for-sale",
    video: "videos/brooklyn-is-not-for-sale.mp4", poster: "videos/brooklyn-is-not-for-sale.jpg",
    category: "work",
    year: 2025,
    title: "Brooklyn is not for sale",
    client: "Brooklyn Brewery",
    cover: "images/brooklyn-is-not-for-sale/the-cafe.webp",
    blocks: [
      { text: "The more Brooklyn got loved, the more of it got sold. Making way for luxury residences, high-end boutiques, and massive chain stores. We wanted to shine a light on the unchanging soul of Brooklyn. The parts that aren't for sale. It’s the spontaneous joy of a neighborhood corner party. It’s the quiet comfort of the bodega on your block. It’s your neighbor Eric, holding court on the same brownstone stoop, day after day. That is the real Brooklyn. The one we’ve always known. Brooklyn is not for sale." },
      { images: [ "images/brooklyn-is-not-for-sale/hero.mp4" ]},
      { images: [ "images/brooklyn-is-not-for-sale/poster-1.webp", "images/brooklyn-is-not-for-sale/poster-3.webp", "images/brooklyn-is-not-for-sale/poster-2.webp", "images/brooklyn-is-not-for-sale/poster-4.webp" ]},
      { heading: "Local shops",
        text: "Local shops are disappearing because of gentrification. So, we're putting up posters on construction walls to remember the stores we've lost." },
      { images: [ "images/brooklyn-is-not-for-sale/nail-spa.webp", "images/brooklyn-is-not-for-sale/deli-wall.webp", "images/brooklyn-is-not-for-sale/the-cafe.webp" ]},
      { heading: "Unsellable Stories",
        text: "We featured Brooklyn's old, historic shops on our beer cans. The ones now being pushed out by gentrification." },
      { images: [ "images/brooklyn-is-not-for-sale/cans.webp", "images/brooklyn-is-not-for-sale/deli-can.webp", "images/brooklyn-is-not-for-sale/cheers.webp" ]},
      { heading: "Recycled beer boxes",
        text: "We're recycling Brooklyn Brewery beer boxes and turning them into tables and chairs for block parties." },
      { images: [ "images/brooklyn-is-not-for-sale/crate-table.webp", "images/brooklyn-is-not-for-sale/block-party-1.webp", "images/brooklyn-is-not-for-sale/block-party-2.webp", "images/brooklyn-is-not-for-sale/block-party-3.webp" ]}
    ],
  },
  {
    id: "ask-humans", hero: "images/ask-humans/ask-humans.webp",
    video: "videos/ask-humans.mp4", poster: "videos/ask-humans.jpg",
    category: "work",
    year: 2025,
    title: "Ask Humans",
    client: "Reddit",
    cover: "images/ask-humans/ooh-chile.webp",
    blocks: [
      { text: "AI answers can look polished but still miss the point, and when they do, the cost is often time, money, or poor decisions. Ironically, people usually recognize the value of human insight only after something goes wrong. Reddit is not just a database. It is a living archive of lived experience. When AI gets it wrong, Reddit offers answers shaped by people who have actually been there, responses tested in real life, not just generated from patterns." },
      { images: [ "images/ask-humans/ask-humans.webp", "images/ask-humans/ooh-chile.webp", "images/ask-humans/ooh-scammed.webp", "images/ask-humans/ooh-subway.webp", "images/ask-humans/ooh-legit.webp", "images/ask-humans/ooh-insomnia.webp" ]},
      { heading: "Caffè /Promted",
        text: "A café powered by AI’s worst culinary ideas." },
      { grid: true, images: [ "images/ask-humans/menu-1.webp", "images/ask-humans/menu-2.webp", "images/ask-humans/menu-3.webp", "images/ask-humans/menu-4.webp" ]},
      { images: [ "images/ask-humans/caffe-robot-1.webp", "images/ask-humans/caffe-robot-2.webp" ]},
      { heading: "The AI Dating Bible",
        text: "A collection of pickup lines written by someone who has never been on a date. The least qualified love expert in history." },
      { images: [ "images/ask-humans/love-book-cover.webp", "images/ask-humans/dating-bible-book.webp" ]},
      { heading: "Ask Humans Bottle",
        text: "Every ChatGPT question uses about 0.5 liters of water. So we made an empty bottle that reminds you to pause, think, and ask a human first." },
      { images: [ "images/ask-humans/bottles.webp", "images/ask-humans/bottle-1.webp", "images/ask-humans/bottle-2.webp", "images/ask-humans/bottle-3.webp" ]}
    ],
  },
  {
    id: "starbucks-now", hero: "videos/starbucks-now.mp4",
    video: "videos/starbucks-now.mp4", poster: "videos/starbucks-now.jpg",
    category: "work",
    year: 2025,
    title: "Starbucks Now",
    client: "Starbucks",
    thumb: "images/starbucks-now/thumb.webp",
    cover: "images/starbucks-now/cover.webp",
    color: "#00704A",
    blocks: [
      { text: "People order micro-customized drinks at Starbucks. Like Grande Flat White Latte with whipped cream and skim milk. However, their Today's Menu needs to reflect the orders people are actually placing. So, to help people order customized drinks and encourage them to share their drinks socially, we're creating a new platform called ‘Now.’ A completely new menu system based on real-time data that shows what people are ordering now." },
      { images: [ "film:starbucks-now" ]},
      { images: [ "images/starbucks-now/custom-cups.webp" ]},
      { heading: "Out of Home",
        text: "Real-time leaderboard showing the most popular custom drinks in each region." },
      { images: [ "images/starbucks-now/leaderboard-subway.mp4", "images/starbucks-now/leaderboard-bus.mp4" ]},
      { images: [ "images/starbucks-now/notification.webp" ]},
      { bleed: true, images: [ "images/starbucks-now/tiktok.webp" ]},
      { images: [ "images/starbucks-now/now-logo.mp4" ]}
    ],
  },
  {
    id: "bic", hero: "images/bic/very-first-google-wide.webp",
    video: "videos/bic.mp4", poster: "videos/bic.jpg",
    category: "work",
    year: 2025,
    title: "BIC",
    client: "BIC",
    thumb: "images/bic/thumb.webp",
    cover: "images/bic/very-first-google-wide.webp",
    blocks: [
      { text: "At BIC, we believe every great idea starts with a simple stroke of a pen. Long before tech giants changed the world, their ideas were sketched, scribbled, and brainstormed with a BIC. From garage startups to boardroom breakthroughs, we’ve been the quiet partner behind innovation. Our pens have sparked the inventions, products, and technologies that shape our lives today. We’re more than just writing tools, we’re the first step in every revolution." },
      { images: [ "images/bic/very-first-google-wide.webp" ]},
      { images: [ "film:bic" ]},
      { heading: "An innovation that created innovations",
        text: "An innovation that created innovations Edition honors the pen that sparked world-changing innovations. With a vintage, worn design, each pen symbolizes the sketches and notes behind history’s biggest innovations." },
      { grid: true, images: [
        "images/bic/very-first-tesla.webp",
        "images/bic/very-first-google.webp",
        "images/bic/very-first-netflix.webp",
        "images/bic/very-first-amazon.webp"
      ]},
      { images: [
        "images/bic/bus-shelter.webp",
        "images/bic/ooh-google.webp",
        "images/bic/pen-boxes.webp",
        "images/bic/banner.webp"
      ]}
    ],
  },
  {
    id: "tardy-but-loved", hero: "images/tardy-but-loved/letter.webp", heroFit: true,
    video: "videos/tardy-but-loved.mp4", poster: "videos/tardy-but-loved.jpg",
    category: "work",
    year: 2025,
    title: "Tardy but Loved",
    client: "Self-initiated",
    thumb: "images/tardy-but-loved/thumb.webp",
    cover: "images/tardy-but-loved/poster.webp",
    blocks: [
      { text: "New York’s infamous orange subway seats are finally retiring! 🚇💨 Late, worn-out, and sometimes… suspiciously smelly. But always there. A silent companion on groggy commutes, a cradle for naps, and an unexpected stage for human drama. Now, it’s time for the last ride. Always late, always real. Thanks, orange seats!" },
      { small: true, images: [ "images/tardy-but-loved/poster.webp" ]},
      { heading: "@TardybutLoved", text: "" },
      { space: true, wide: true, images: [ "images/tardy-but-loved/seats-grid.webp" ]},
      { space: true, images: [ "images/tardy-but-loved/in-the-wild.webp" ]},
      { space: true, grid: true, images: [
        "images/tardy-but-loved/seat-letter.mp4",
        "images/tardy-but-loved/subway-door.mp4"
      ]},
      { space: true, wide: true, images: [ "images/tardy-but-loved/instagram-stories.webp" ]}
    ],
  },
  {
    id: "blue-shield", hero: "images/blue-shield/tattoo-skin.webp", heroRatio: 3.4,
    video: "videos/blue-shield.mp4", poster: "videos/blue-shield.jpg",
    category: "work",
    year: 2025,
    title: "Blue Shield",
    client: "Vaseline",
    cover: "images/blue-shield/tattoo-skin.webp",
    blocks: [
      { text: "The U.S. tattoo industry is booming, but hygiene standards aren’t keeping up. Every year, 2 million infections are reported due to a lack of regulation. As a trusted name in tattoo aftercare, Vaseline will set a new standard for sanitation. Helping tattoo parlors stay clean and customers stay safe." },
      { images: [ "images/blue-shield/tattoo-skin.webp" ]},
      { images: [ "film:blue-shield" ]},
      { heading: "Blue Shield Stars",
        text: "Like Michelin Stars, but for cleanliness. The more stars, the cleaner the studio." },
      { grid: true, images: [
        "images/blue-shield/star-1.webp",
        "images/blue-shield/star-2.webp",
        "images/blue-shield/star-3.webp"
      ]},
      { images: [
        "images/blue-shield/window-stickers.webp",
        "images/blue-shield/map.webp"
      ]},
      { heading: "Vaseline Artist Edition",
        text: "Collaborations with renowned artists. Unique, collectible packages that elevate our standard." },
      { grid: true, images: [
        "images/blue-shield/bangbang.webp", "images/blue-shield/dr-woo.webp",
        "images/blue-shield/mr-k.webp"
      ]},
      { heading: "Hygiene Care Kit",
        text: "Designed a tattoo hygiene care kit including essential aftercare items to promote safe and sanitary tattoo healing." },
      { images: [ "images/blue-shield/care-kit.webp" ]}
    ],
  },
  {
    id: "heinzack-the-morning", hero: "videos/heinzack-the-morning.mp4",
    video: "videos/heinzack-the-morning.mp4", poster: "videos/heinzack-the-morning.jpg",
    category: "work",
    year: 2025,
    title: "Heinzack the Morning",
    client: "Heinz",
    cover: "videos/heinzack-the-morning.jpg",
    blocks: [
      { text: "In 2013, McDonald’s ended its 40-year partnership with Heinz, all because Heinz hired the former Burger King CEO as a new boss. McDonald’s made its ketchup, but sales fell, and customers left. Now, Heinz is spicing things up with a bold move to promote the series of hot ketchup by parking a food truck near McDonald’s drive-thru and upgrading breakfasts with free ketchup. Hey, McDonald’s, Let’s spice it up again." },
      { images: [ "film:heinzack-the-morning" ]},
      { heading: "Heinzack the Morning",
        text: "We hijacked their drive-thru and upgraded the McMornings with Heinz spicy ketchup and fresh ingredients." },
      { grid: true, images: [
        "images/heinzack-the-morning/drive-thru-map.mp4",
        "images/heinzack-the-morning/mcmuffin.mp4"
      ]},
      { text: "We will also distribute packages with customer preferences written on them during board meetings." },
      { images: [ "images/heinzack-the-morning/package.mp4" ]}
    ],
  },
  {
    id: "imagine-if-they-chose", hero: "images/imagine-if-they-chose/jordan.webp",
    video: "videos/imagine-if-they-chose.mp4", poster: "videos/imagine-if-they-chose.jpg",
    category: "work",
    year: 2025,
    title: "Imagine if they chose",
    client: "Impossible Foods",
    thumb: "images/imagine-if-they-chose/jordan.webp",
    cover: "images/imagine-if-they-chose/billboard-he.webp",
    blocks: [
      { text: "Red meat is often viewed as the protein king, but it comes with inflammatory baggage. Contrary to popular belief, plant-based alternatives pack a protein punch for building strength without the inflammation. Helping you power further and last longer." },
      { grid: true, images: [
        "images/imagine-if-they-chose/jordan.webp",
        "images/imagine-if-they-chose/nadal.webp",
        "images/imagine-if-they-chose/arnold.webp", "images/imagine-if-they-chose/billboard-serena.webp",
        "images/imagine-if-they-chose/alex-morgan.webp"
      ]},
      { heading: "Out of Home",
        text: "Bring back the retired athletes to show that plant-based meat is a choice that helps maintain long-term performance." },
      { images: [
        "images/imagine-if-they-chose/billboard-he.webp",
        "images/imagine-if-they-chose/billboard-she.webp",
        "images/imagine-if-they-chose/patty-shake-plate.webp"
      ]},
      { heading: "Collaborations",
        text: "We collaborated with the largest protein brand to create burger patty-flavored shakes and weight plates shaped like burger patties, capturing the attention of gym enthusiasts. Additionally, we partnered with FC24 to bring retired legendary players back into the game." },
      { images: [
        "images/imagine-if-they-chose/fc24.mp4"
      ]},
      { images: [
        "images/imagine-if-they-chose/fc24-cards.webp"
      ]}
    ],
  },
  {
    id: "we-will-not-be-closed", hero: "images/we-will-not-be-closed/cover.mp4",
    video: "videos/we-will-not-be-closed.mp4", poster: "videos/we-will-not-be-closed.jpg",
    category: "work",
    year: 2025,
    title: "We will not be closed",
    client: "Self-initiated",
    cover: "images/we-will-not-be-closed/cover-still.webp",
    blocks: [
      { text: "Immigrant-owned small businesses in neighborhoods like Chinatown, Koreatown, and Little Italy bring cultural richness and economic vitality to New York, forming an essential part of the city’s identity. Losing these communities to anti-immigration policies would mean losing a treasured piece of what makes New York unique." },
      { heading: "VOTE TO KEEP OUR DOORS OPEN",
        text: "We fight Trump’s anti-immigration agenda that threatens the future of our communities. #wewontbeclosed" },
      { grid: true, images: [
        "images/we-will-not-be-closed/post-1.webp",
        "images/we-will-not-be-closed/post-2.webp",
        "images/we-will-not-be-closed/post-3.webp",
        "images/we-will-not-be-closed/post-4.webp",
        "images/we-will-not-be-closed/post-5.webp",
        "images/we-will-not-be-closed/post-6.webp"
      ]},
      { space: true, images: [ "images/we-will-not-be-closed/instagram.webp", "images/we-will-not-be-closed/cover.mp4" ]},
      { space: true, images: [ "images/we-will-not-be-closed/poles.mp4" ]}
    ],
  },

  // ───────────────────── NOT WORK WORK ─────────────────────
  // 아직 내용이 비어 있어요. cover(대표 이미지)와 blocks(글, 이미지)를 채워 주세요.
  {
    id: "rock-star-vase", category: "notwork", year: 2025, title: "Rock Star Vase", client: "Ceramics",
    cover: "images/objects/vase-cover.webp", thumb: "images/objects/vase-hover.webp", thumbColor: "#ffffff", noHero: true,
    blocks: [ { object: { dir: "images/objects/vase", n: 11 } } ],
  },
  /* hidden for now
  {
    id: "cardboard-clock", category: "notwork", year: 2025, title: "Cardboard Clock", client: "Object",
    cover: "images/objects/clock-cover.webp", thumb: "images/objects/clock-cover.webp", noHero: true,
    blocks: [ { object: { type: "clock", face: "images/objects/clock/face.webp", back: "images/objects/clock/back.webp", w: 731, h: 1040, cx: 347, cy: 535, r: 245 } } ],
  },
  {
    id: "cap-lamp", category: "notwork", year: 2025, title: "Cap Lamp", client: "Lighting",
    cover: "images/objects/lamp-cover.webp", thumb: "images/objects/lamp-cover.webp", noHero: true,
    blocks: [ { object: { dir: "images/objects/lamp", n: 19, lit: "images/objects/lamp-lit", litN: 19 } } ],
  },
  */
  {
    id: "shot-on-iphone",
    category: "notwork",
    year: 2025,
    title: "Shot on iPhone",
    client: "Photography",
    thumb: "images/shot-on-iphone/thumb.webp", fit: "contain", thumbColor: "#ffffff",
    cover: "images/shot-on-iphone/empire-state.webp",
    blocks: [
      { images: [
        "images/shot-on-iphone/ferry.webp",
        "images/shot-on-iphone/nyc-sunset.webp",
        "images/shot-on-iphone/yellowstone.webp",
        "images/shot-on-iphone/devils-tower.webp",
        "images/shot-on-iphone/san-remo.webp",
        "images/shot-on-iphone/liberty.webp",
        "images/shot-on-iphone/tokyo-tower.webp",
        "images/shot-on-iphone/la-hallway.webp",
        "images/shot-on-iphone/antelope-canyon.webp",
        "images/shot-on-iphone/empire-state.webp",
        "images/shot-on-iphone/springs.webp",
        "images/shot-on-iphone/old-house.webp",
        "images/shot-on-iphone/gamcho-tang.webp",
        "images/shot-on-iphone/hill-street.webp",
        "images/shot-on-iphone/dolsan-gil.webp",
        "images/shot-on-iphone/phone-booth.webp",
        "images/shot-on-iphone/seoul-garage.webp"
      ]}
    ],
  },
  {
    id: "memories-with-these-guys",
    category: "notwork",
    year: 2025,
    title: "Memories With These Guys",
    client: "Film photography",
    thumb: "images/memories-with-these-guys/thumb.webp", fit: "contain", thumbColor: "#ffffff",
    cover: "images/memories-with-these-guys/sunset.webp",
    blocks: [
      { images: [
        "images/memories-with-these-guys/horses.webp",
        "images/memories-with-these-guys/palms.webp",
        "images/memories-with-these-guys/building-41.webp",
        "images/memories-with-these-guys/busan-harbor.webp",
        "images/memories-with-these-guys/strata.webp",
        "images/memories-with-these-guys/lava-sea.webp",
        "images/memories-with-these-guys/rock-tower.webp",
        "images/memories-with-these-guys/rock-pile.webp",
        "images/memories-with-these-guys/sunset.webp",
        "images/memories-with-these-guys/field.webp",
        "images/memories-with-these-guys/field-wall.webp",
        "images/memories-with-these-guys/stone-wall-grass.webp",
        "images/memories-with-these-guys/sea.webp",
        "images/memories-with-these-guys/boat.webp",
        "images/memories-with-these-guys/lava-rocks.webp",
        "images/memories-with-these-guys/mixer-truck.webp",
        "images/memories-with-these-guys/traffic-light.webp"
      ]}
    ],
  },
  {
    id: "memories-with-this-guy",
    category: "notwork",
    year: 2025,
    title: "Memories With This Guy",
    client: "Photography",
    thumb: "images/memories-with-this-guy/thumb.webp", fit: "contain", thumbColor: "#ffffff",
    cover: "images/memories-with-this-guy/light-trails.webp",
    blocks: [
      { images: [
        "images/memories-with-this-guy/sake-bottle.webp",
        "images/memories-with-this-guy/sink.webp",
        "images/memories-with-this-guy/red-stairs.webp",
        "images/memories-with-this-guy/birds-on-wires.webp",
        "images/memories-with-this-guy/steam.webp",
        "images/memories-with-this-guy/exit.webp",
        "images/memories-with-this-guy/standpipe.webp",
        "images/memories-with-this-guy/train-panels.webp",
        "images/memories-with-this-guy/arches.webp",
        "images/memories-with-this-guy/barbed-wire.webp",
        "images/memories-with-this-guy/no-trucks.webp",
        "images/memories-with-this-guy/cards.webp",
        "images/memories-with-this-guy/light-trails.webp",
        "images/memories-with-this-guy/palm-hole.webp",
        "images/memories-with-this-guy/stop-sign.webp",
        "images/memories-with-this-guy/blue-house.webp",
        "images/memories-with-this-guy/fishing-pier.webp",
        "images/memories-with-this-guy/fridge-sneakers.webp",
        "images/memories-with-this-guy/apple.webp"
      ]}
    ],
  },
  { id: "the-gunners-dream", dark: true,         category: "notwork", year: 2025, title: "The Gunner’s Dream",        client: "Film",        cover: "images/the-gunners-dream/thumb.webp", thumb: "images/the-gunners-dream/thumb.webp",  blocks: [ { images: [ "youtube:4d1HaiT8dxM" ]} ] },
  {
    id: "pink-floyd-reunion", dark: true, hero: "videos/pink-floyd-reunion.mp4", video: "videos/pink-floyd-reunion.mp4", poster: "videos/pink-floyd-reunion.jpg",
    category: "notwork",
    year: 2025,
    title: "Pink Floyd Reunion",
    client: "Album concept and rebrand",
    cover: "images/pink-floyd-reunion/sleeve.webp",
    blocks: [
      { heading: "Fragment of Us",
        text: "A speculative reunion album and world tour for Pink Floyd. The band drifted apart the way the world around it is drifting apart; the identity treats that fracture as the starting point. Stark black and white, unornamented type, and letterforms that break and reassemble." },
      { images: [ "images/pink-floyd-reunion/logo-before-after.webp" ]},
      { grid: true, images: [ "images/pink-floyd-reunion/logo.webp", "images/pink-floyd-reunion/album-title.webp", "images/pink-floyd-reunion/album-title-stacked.webp", "images/pink-floyd-reunion/concept.webp" ]},
      { heading: "Record", images: [ "images/pink-floyd-reunion/sleeve.webp", "images/pink-floyd-reunion/back-cover.webp", "images/pink-floyd-reunion/vinyl.webp" ]},
      { heading: "Reassembly ’26", text: "The tour carries the same idea: each city is a fragment finding its place.",
        images: [ "images/pink-floyd-reunion/tour-poster.webp", "images/pink-floyd-reunion/tour-tees.webp", "images/pink-floyd-reunion/word-tees.webp" ]},
      { grid: true, images: [ "images/pink-floyd-reunion/staff-pass.webp", "images/pink-floyd-reunion/wristband.webp", "images/pink-floyd-reunion/lighter.webp", "images/pink-floyd-reunion/matches.webp", "images/pink-floyd-reunion/scarf.webp", "images/pink-floyd-reunion/hammer.webp" ]},
      { heading: "Teaser",
        text: "Single words appear in different cities around the world with only a date and a QR code. Strangers connect to complete the sentence: From fragment, we rise again.",
        images: [ "images/pink-floyd-reunion/ooh-from.webp", "images/pink-floyd-reunion/ooh-fragment.webp", "images/pink-floyd-reunion/ooh-we-rise.webp", "images/pink-floyd-reunion/ooh-cities.webp", "images/pink-floyd-reunion/spotify.webp", "images/pink-floyd-reunion/instagram-ar.webp", "images/pink-floyd-reunion/social.webp", "images/pink-floyd-reunion/press.webp" ]}
    ],
  },
  {
    id: "franklin-gothic",
    category: "notwork",
    year: 2025,
    title: "Franklin Gothic Type Specimen",
    client: "Book design",
    cover: "images/franklin-gothic/page-12.webp",
    blocks: [
      { images: [ "images/franklin-gothic/lenticular-cards.webp" ]},
      { images: [ "films/franklin-cards.mp4" ]},
      { grid: true, images: [
        "images/franklin-gothic/page-01.webp",
        "images/franklin-gothic/page-02.webp",
        "images/franklin-gothic/page-03.webp",
        "images/franklin-gothic/page-04.webp",
        "images/franklin-gothic/page-05.webp",
        "images/franklin-gothic/page-06.webp",
        "images/franklin-gothic/page-07.webp",
        "images/franklin-gothic/page-08.webp",
        "images/franklin-gothic/page-09.webp",
        "images/franklin-gothic/page-10.webp",
        "images/franklin-gothic/page-11.webp",
        "images/franklin-gothic/page-12.webp",
        "images/franklin-gothic/page-13.webp",
        "images/franklin-gothic/page-14.webp",
        "images/franklin-gothic/page-15.webp"
      ]},
      { images: [ "films/franklin-book.mp4" ]},
      { images: [ "images/franklin-gothic/overview.webp" ]}
    ],
  },
  {
    id: "karel-martens",
    category: "notwork",
    year: 2025,
    title: "Karel Martens",
    client: "Book design",
    thumb: "images/karel-martens/thumb.webp", fit: "contain", thumbColor: "#ffffff",
    cover: "images/karel-martens/spread-1.webp",
    blocks: [
      { images: [ "images/karel-martens/spread-1.webp", "images/karel-martens/spread-2.webp", "images/karel-martens/spread-3.webp", "images/karel-martens/spread-4.webp", "images/karel-martens/spread-5.webp" ]}
    ],
  }
];

// ── Archive (스퀘어스페이스 Awards/Archives 페이지에서 복원) ──
PROJECTS.push(
  {"id": "the-trust-score", "category": "archive", "year": 2025, "title": "The Trust Score", "client": "Google Cloud", "cover": "images/archive/01-thumb.webp", "thumb": "images/archive/01-thumb.webp", "blocks": [{"text": "Google Cloud x eBay introduces The Trust Score, a revolutionary system to fight fraud that’s critical to eBay’s business. Using advanced AI, it analyzes image metadata like location, time, and edits to verify authenticity. This enhances customer trust, reduces fraud, and saves a significant portion of operational costs. With Google Cloud’s global technology, eBay can offer a safer, more reliable shopping experience while setting a new standard for online marketplaces."}, {"images": ["film:the-trust-score"]}], "noHero": true},
  {"id": "the-112-sticker", "category": "archive", "year": 2025, "title": "The 112 Sticker", "client": "Instagram", "cover": "images/archive/02-thumb.webp", "thumb": "images/archive/02-thumb.webp", "blocks": [{"text": "In London, people film crimes but rarely report them. To make reporting easier, the City of London Police partners with Instagram to launch “The 112 Sticker.” When you post a story with this sticker, it automatically sends location and time info to the police, turning your post into a crime report. It’s the simplest way to help catch criminals and keep the city safe."}, {"images": ["film:the-112-sticker"]}, {"text": "To engage more citizens to report more, we need to engage people right when they pull out their smartphones."}, {"text": "When you witness any criminal incidents and start filming, all you have to do is share your Instagram story with our newly designed sticker."}], "noHero": true},
  {"id": "game-changer", "category": "archive", "year": 2025, "title": "Game Changer", "client": "Google Cloud", "cover": "images/archive/03-thumb.webp", "thumb": "images/archive/03-thumb.webp", "blocks": [{"text": "Google Cloud Game Changer is an innovative platform that lowers the barriers to game development. Google partners with classic games like Mario, Galaga, Pac-Man, and Doom, making them open-source so that even beginner developers can create their own games with ease. With YouTube tutorials, code modification guides, and promotional opportunities, developers can showcase their games to global gamers and streamers. This platform helps developers get recognized and break into the industry. Just as Google has democratized technology, it’s now making game development accessible to everyone."}, {"images": ["film:game-changer"]}, {"text": "Becoming an independent game developer is unfathomably hard."}, {"text": "Some classic games are open-sourced, and Google makes the open source available on Google Cloud."}], "noHero": true},
  {"id": "beat-this", "category": "archive", "year": 2025, "title": "Beat This :)", "client": "Xbox", "cover": "images/archive/04-thumb.webp", "thumb": "images/archive/04-thumb.webp", "blocks": [{"text": "Xbox presents BEAT THIS, where the entire city becomes your gaming arena. Digital billboards stream real-time Xbox Game Pass leaderboards, spotlighting top scorers each week. With Ghost Mode, players race head-to-head against the best, and by scanning the billboard’s QR code, anyone can join the global competition anytime, anywhere. Gaming has left the screen. A new era of play begins with Xbox. Ready to prove your speed?"}, {"images": ["film:beat-this"]}, {"text": "Gamers break unbreakable speedrun records on their way to work, school, or a night out."}, {"text": "Turn wasted time into speedrun records. Put your name on the leaderboard."}, {"text": "Will you wait, or will you run?"}], "noHero": true},
  {"id": "graffiti-code", "category": "archive", "year": 2025, "title": "Graffiti Code", "client": "Duolingo", "cover": "images/archive/05-thumb.webp", "thumb": "images/archive/05-thumb.webp", "blocks": [{"text": "Graffiti is more than a form of expression. It’s art, culture, and language. Yet, there hasn’t been a holistic effort to document how to express each alphabet and educate people about the artists and history. That’s why Duolingo is creating a new mobile platform to learn more about different graffiti and learn a language through various forms of the alphabet."}, {"images": ["film:graffiti-code"]}, {"text": "For over 50 years, there has never been a holistic documentation of how different artists express each letter of the alphabet."}, {"text": "The #1 language app will create a first-of-its-kind graffiti alphabet database for all graffiti artists worldwide."}, {"text": "Graffiti Code is an app that allows you to scan any graffiti. It lets you know how each artist expresses a snippet of each letter."}], "noHero": true},
  {"id": "the-missing-whales", "category": "archive", "year": 2025, "title": "The Missing Whales", "client": "Orion", "cover": "images/archive/07-thumb.webp", "thumb": "images/archive/07-thumb.webp", "blocks": [{"text": "“Marine boy” (Goraebap) is an iconic snack in the Asian market, instantly recognized by its whale illustration and various marine-shaped pieces. However, as whales and marine biodiversity are increasingly threatened by climate change and ocean pollution, we removed the whale graphic from the packaging to symbolize their disappearance. By taking away the product’s most iconic visual element, the design creates a sense of absence and discomfort, prompting consumers to question why the whale is gone. A QR code on the pack then explains the crisis and guides people toward actions they can take to help protect whales and marine ecosystems."}, {"images": ["film:the-missing-whales"]}], "noHero": true},
  {"id": "the-red-tent", "category": "archive", "year": 2025, "title": "The Red Tent", "client": "Heinz", "cover": "images/archive/08-thumb.webp", "thumb": "images/archive/08-thumb.webp", "blocks": [{"text": "Festivals are growing in size every year, but many often serve bland, low-quality meals. That’s why Heinz is stepping in with its signature Red Tents at major festivals. We’ll upgrade people’s breakfasts with Heinz’s Hot Ketchup series and additional fresh ingredients. Plus, we’ll serve ketchup-infused cocktails perfectly paired with the music vibes. It’s time to transform their morning routine!"}, {"images": ["film:the-red-tent"]}, {"text": "Festivals are growing. But the food there? It's expensive, lacks nutrition, and flavor."}, {"text": "Heinz will create the red tent at the music festivals where Heinz serves breakfast menus with Heinz Spicy ketchup."}], "noHero": true},
  {"id": "learn-board", "category": "archive", "year": 2025, "title": "Learn Board", "client": "Duolingo", "cover": "images/archive/09-thumb.webp", "thumb": "images/archive/09-thumb.webp", "blocks": [{"text": "To win in modern games, communication is key, but new gamers often don't know the ‘gaming language.’ We're launching a campaign to make their 9 weekly hours of gaming more meaningful. Instead of ads, language learning boards on game maps will teach practical in-game words. Gamers can share screenshots of these boards on social media for a chance to win a trip to the real-world countries featured in the game. By turning battlegrounds into classrooms, we’re making their gaming time even more worthwhile."}, {"images": ["film:learn-board"]}], "noHero": true},
  {"id": "the-next-kitchen", "category": "archive", "year": 2025, "title": "The Next Kitchen", "client": "Philadelphia Cream Cheese", "cover": "images/archive/10-thumb.webp", "thumb": "images/archive/10-thumb.webp", "blocks": [{"text": "The Philadelphia Cream Cheese brand is helping restaurants operate more efficiently by launching ‘The Next Kitchen.’ This experimental kitchen develops innovative, time-saving products for businesses while also offering trendy recipes for consumers. For example, they could create a pre-made Irish coffee cream, saving staff valuable preparation time. They might also develop a ready-to-use Philadelphia roll filler, allowing a sushi chef to add it directly to a roll instead of making the filler from scratch."}, {"images": ["film:the-next-kitchen"]}, {"text": "In this economy, restaurant operators are cutting costs on everything, so Philadelphia often loses out to cheaper knockoff products."}, {"text": "Philadelphia Cream Cheese found that making Irish cream for cold brew is so labor-intensive for cafes that it's causing employees to quit."}, {"text": "Philadelphia Cream Cheese created a test kitchen dedicated to helping operators run their restaurants better. By partnering with chefs and influencers, we'll develop new cream cheese-based products specifically designed to reduce labor costs for restaurants."}], "noHero": true},
  {"id": "the-first-scar", "category": "archive", "year": 2025, "title": "The First Scar", "client": "Vaseline", "cover": "images/archive/11-thumb.webp", "thumb": "images/archive/11-thumb.webp", "blocks": [{"text": "Every time fighters get a cut from a punch or a kick, the coaching staff puts Vaseline on their faces. And yet, Vaseline never gets the credit for it. That’s why we’re creating one-of-a-kind betting with betmgm.com to reward the viewer who gets the first cut: a way to reinforce its healing benefit and create buzz globally."}, {"images": ["film:the-first-scar"]}, {"text": "Every time UFC players get a scar, coaching staff puts Vaseline on their faces. It's a missed opportunity if Vaseline does not take advantage of this."}, {"text": "By partnering with betting sites such as BetMGM, Vaseline will introduce a new betting category where bets can be placed on ‘who will get scarred first.’"}], "noHero": true},
  {"id": "share-life", "category": "archive", "year": 2025, "title": "Share Life", "client": "Life Magazine", "cover": "images/archive/12-thumb.webp", "thumb": "images/archive/12-thumb.webp", "blocks": [{"text": "Our idea is to leverage Life Magazine's unmatched archive by having users recreate its iconic photos in a Ghibli Studio style for the #ShareLife campaign. This user-generated art will then be used as contextual advertising and pop-up galleries, bridging the historic brand with today's social media trends."}, {"images": ["vimeo:1075106683"]}], "noHero": true},
  {"id": "open-am", "category": "archive", "year": 2025, "title": "Open A.M.", "client": "Heinz", "cover": "images/archive/13-thumb.webp", "thumb": "images/archive/13-thumb.webp", "blocks": [{"text": "According to research, approximately 76% of millennials buy breakfast food or drinks at restaurants once a week or more. However, popular restaurants like Chipotle, In-N-Out, and Sweet Green still don’t have breakfast menus, and that’s our point of attack. To promote Heinz’s new line of spicy ketchup, we’ll partner with these restaurants and launch entirely new breakfast menus, making Heinz Spicy Ketchup a bold part of their morning routine."}, {"images": ["film:open-am"]}], "noHero": true},
  {"id": "philadelphia-roll-project", "category": "archive", "year": 2025, "title": "Philadelphia Roll Project", "client": "Philadelphia Cream Cheese", "cover": "images/archive/14-thumb.webp", "thumb": "images/archive/14-thumb.webp", "blocks": [{"text": "Many sushi restaurants make Philadelphia Rolls, but they don't use Philadelphia's cream cheese. That's why we'll partner with Sylvester Stallone to create a campaign that engages the audience to ask a simple question: “Is my Philadelphia roll made out of Philadelphia cream cheese?”"}, {"images": ["film:philadelphia-roll-project"]}], "noHero": true},
);
