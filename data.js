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
    id: "skip-the-fantasy",
    video: "videos/skip-the-fantasy.mp4", poster: "videos/skip-the-fantasy.jpg",
    category: "work",
    year: 2025,
    title: "Skip the Fantasy",
    client: "Hinge",
    cover: "images/skip-the-fantasy/ooh-car-crash.webp",
    blocks: [
      { text: "Couples who meet on dating apps often skip the “how we met” story, or feel it has to play like a movie. But how you met matters less than the fact that you did." },
      { images: [ "images/skip-the-fantasy/ooh-car-crash.webp" ]},
      { images: [ "youtube:wa0NONjAYmU", "youtube:LJPk4jyFBkI" ]},
      { images: [ "images/skip-the-fantasy/ooh-train.webp", "images/skip-the-fantasy/ooh-runners.webp" ]},
      { heading: "Travel activity — The romantic destination you’ve been searching for",
        text: "Paris is sold as the most romantic place on earth, but real life rarely plays like the movie. If you didn’t find love there, you can find it on Hinge." },
      { images: [ "images/skip-the-fantasy/ooh-new-york.webp", "images/skip-the-fantasy/ooh-london.webp", "images/skip-the-fantasy/ooh-paris.webp" ]},
      { heading: "Activation — Hijacking travel activity platforms",
        text: "Hinge, listed as a bookable romantic activity on travel booking sites." },
      { images: [ "images/skip-the-fantasy/expedia.webp" ]},
      { heading: "Activation — Adult fairy tale",
        text: "Fairy tales don’t happen in real life. So Hinge wrote a Reality Check Romance Book for grown-ups." },
      { images: [ "images/skip-the-fantasy/fairy-tale-books.webp" ]},
      { grid: true, images: [
      ]}
    ],
  },
  {
    id: "you-are-one-of-us",
    video: "videos/you-are-one-of-us.mp4", poster: "videos/you-are-one-of-us.jpg",
    category: "work",
    year: 2025,
    title: "You Are One of Us",
    client: "New York Yankees",
    thumb: "images/you-are-one-of-us/thumb.webp",
    cover: "images/you-are-one-of-us/nepo-subway.webp",
    blocks: [
      { text: "New York is a city of differences. But when people wear the same cap and cheer for the same team, they become one. The campaign takes the labels we put on each other and turns them into something shared." },
      { grid: true, images: [
        "images/you-are-one-of-us/nepo-baby.webp",
        "images/you-are-one-of-us/drag-queen.webp",
        "images/you-are-one-of-us/couch-potato.webp",
        "images/you-are-one-of-us/fin-bro.webp",
        "images/you-are-one-of-us/karen.webp",
        "images/you-are-one-of-us/metal-head.webp",
        "images/you-are-one-of-us/ipad-kid.webp",
        "images/you-are-one-of-us/red-neck.webp",
        "images/you-are-one-of-us/tech-bro.webp"
      ]},
      { images: [
        "images/you-are-one-of-us/wildposting.webp",
        "images/you-are-one-of-us/nepo-subway.webp",
        "images/you-are-one-of-us/ooh-fin-bro.webp"
      ]},
      { heading: "Pin your identity",
        text: "A series of pins that lets people express who they are, while still being part of the same team." },
      { images: [
        "images/you-are-one-of-us/pins.webp",
        "images/you-are-one-of-us/pin-afro.webp",
        "images/you-are-one-of-us/pin-korean.webp",
        "images/you-are-one-of-us/pin-black.webp"
      ]},
      { heading: "The roster",
        text: "Baseball card–style portraits of New York–based influencers from different backgrounds, brought together into a single collective image." },
      { images: [ "images/you-are-one-of-us/mural.webp" ]},
      { heading: "Under the brim",
        text: "" }, // ← 원래 사이트에서 The roster와 같은 글이 들어가 있었어요. 새 설명을 써 넣으세요.
      { images: [
        "images/you-are-one-of-us/caps-grid-1.webp",
        "images/you-are-one-of-us/caps-grid-2.webp"
      ]}
    ],
  },
  {
    id: "brooklyn-is-not-for-sale",
    video: "videos/brooklyn-is-not-for-sale.mp4", poster: "videos/brooklyn-is-not-for-sale.jpg",
    category: "work",
    year: 2025,
    title: "Brooklyn is not for sale",
    client: "Brooklyn Brewery",
    cover: "images/brooklyn-is-not-for-sale/the-cafe.webp",
    blocks: [
      { text: "Brooklyn’s growth brought luxury residences, boutiques, and chain stores. But some things never change: the block parties, the corner bodega, the neighbors out on their stoops. That part isn’t for sale." },
      { images: [ "images/brooklyn-is-not-for-sale/poster-1.webp", "images/brooklyn-is-not-for-sale/poster-3.webp", "images/brooklyn-is-not-for-sale/poster-2.webp", "images/brooklyn-is-not-for-sale/poster-4.webp" ]},
      { heading: "Local shops",
        text: "As gentrification closes neighborhood shops, posters on construction walls remember them." },
      { images: [ "images/brooklyn-is-not-for-sale/nail-spa.webp", "images/brooklyn-is-not-for-sale/deli-wall.webp", "images/brooklyn-is-not-for-sale/the-cafe.webp" ]},
      { heading: "Unsellable stories",
        text: "The historic shops being pushed out, featured on Brooklyn Brewery cans." },
      { images: [ "images/brooklyn-is-not-for-sale/cans.webp", "images/brooklyn-is-not-for-sale/deli-can.webp", "images/brooklyn-is-not-for-sale/cheers.webp" ]},
      { heading: "Recycled beer boxes",
        text: "Brooklyn Brewery boxes, turned into tables and chairs for block parties." },
      { images: [ "images/brooklyn-is-not-for-sale/crate-table.webp", "images/brooklyn-is-not-for-sale/block-party-1.webp", "images/brooklyn-is-not-for-sale/block-party-2.webp", "images/brooklyn-is-not-for-sale/block-party-3.webp" ]}
    ],
  },
  {
    id: "ask-humans",
    video: "videos/ask-humans.mp4", poster: "videos/ask-humans.jpg",
    category: "work",
    year: 2025,
    title: "Ask Humans",
    client: "Reddit",
    cover: "images/ask-humans/ooh-chile.webp",
    blocks: [
      { text: "AI answers can sound polished and still miss the point. Reddit is a living archive of lived experience: real answers, tested in real life." },
      { images: [ "images/ask-humans/ask-humans.webp", "images/ask-humans/ooh-chile.webp", "images/ask-humans/ooh-scammed.webp", "images/ask-humans/ooh-subway.webp", "images/ask-humans/ooh-legit.webp", "images/ask-humans/ooh-insomnia.webp" ]},
      { heading: "Caffè /Promted",
        text: "A café built around AI’s worst culinary ideas." },
      { grid: true, images: [ "images/ask-humans/menu-1.webp", "images/ask-humans/menu-2.webp", "images/ask-humans/menu-3.webp", "images/ask-humans/menu-4.webp" ]},
      { images: [ "images/ask-humans/caffe-robot-1.webp", "images/ask-humans/caffe-robot-2.webp" ]},
      { heading: "The AI dating bible",
        text: "A pickup-line collection written by a thoroughly unqualified “love expert.”" },
      { images: [ "images/ask-humans/love-book-cover.webp", "images/ask-humans/dating-bible-book.webp" ]},
      { heading: "Ask Humans bottle",
        text: "Every ChatGPT question uses water. The empty bottle is a reminder to pause, and ask a human first." },
      { images: [ "images/ask-humans/bottles.webp", "images/ask-humans/bottle-1.webp", "images/ask-humans/bottle-2.webp", "images/ask-humans/bottle-3.webp" ]}
    ],
  },
  {
    id: "starbucks-now",
    video: "videos/starbucks-now.mp4", poster: "videos/starbucks-now.jpg",
    category: "work",
    year: 2025,
    title: "Starbucks Now",
    client: "Starbucks",
    thumb: "images/starbucks-now/thumb.webp",
    cover: "images/starbucks-now/cover.webp",
    color: "#00704A",
    blocks: [
      { text: "Starbucks customers order heavily customized drinks, so Today’s Menu doesn’t reflect what people actually drink. Now is a menu built on real-time order data, making custom drinks easier to order and easier to share." },
      { images: [ "images/starbucks-now/custom-cups.webp" ]},
      { heading: "Out of home",
        text: "A real-time leaderboard of the most popular custom drinks in each region." },
      { images: [ "images/starbucks-now/leaderboard-subway.mp4", "images/starbucks-now/leaderboard-bus.mp4" ]},
      { images: [ "images/starbucks-now/notification.webp", "images/starbucks-now/tiktok.webp", "images/starbucks-now/now-logo.mp4" ]}
    ],
  },
  {
    id: "bic",
    video: "videos/bic.mp4", poster: "videos/bic.jpg",
    category: "work",
    year: 2025,
    title: "BIC",
    client: "BIC",
    thumb: "images/bic/thumb.webp",
    cover: "images/bic/very-first-google-wide.webp",
    blocks: [
      { text: "Every great idea starts with a pen stroke. From garage startups to boardrooms, many of tech’s biggest breakthroughs were first sketched with a BIC." },
      { images: [ "images/bic/very-first-google-wide.webp" ]},
      { heading: "An innovation that created innovations",
        text: "A limited edition honoring the pens behind history’s biggest ideas. Its worn, vintage finish echoes the sketches and notes where they began." },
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
    id: "tardy-but-loved",
    video: "videos/tardy-but-loved.mp4", poster: "videos/tardy-but-loved.jpg",
    category: "work",
    year: 2025,
    title: "Tardy but Loved",
    client: "Self-initiated",
    thumb: "images/tardy-but-loved/thumb.webp",
    cover: "images/tardy-but-loved/poster.webp",
    blocks: [
      { text: "New York’s orange subway seats are being retired. Late, worn out, sometimes smelly, but always there. Commute companions, nap spots, stages for human drama. This is their last ride. Thanks, orange seats!" },
      { images: [
        "images/tardy-but-loved/letter.webp",
        "images/tardy-but-loved/poster.webp"
      ]},
      { heading: "@TardybutLoved", text: "" },
      { images: [
        "images/tardy-but-loved/seats-grid.webp",
        "images/tardy-but-loved/in-the-wild.webp"
      ]},
      { grid: true, images: [
        "images/tardy-but-loved/seat-letter.mp4",
        "images/tardy-but-loved/subway-door.mp4"
      ]},
      { images: [ "images/tardy-but-loved/instagram-stories.webp" ]}
    ],
  },
  {
    id: "blue-shield",
    video: "videos/blue-shield.mp4", poster: "videos/blue-shield.jpg",
    category: "work",
    year: 2025,
    title: "Blue Shield",
    client: "Vaseline",
    cover: "images/blue-shield/tattoo-skin.webp",
    blocks: [
      { text: "The U.S. tattoo industry keeps growing, but hygiene standards haven’t kept pace. Around 2 million infections are reported every year. Vaseline, trusted for tattoo aftercare, sets a new standard for clean studios and safe customers." },
      { images: [ "images/blue-shield/tattoo-skin.webp" ]},
      { images: [ "vimeo:1054670689" ]},
      { heading: "Blue Shield stars",
        text: "Michelin Stars, but for cleanliness. The more stars a studio earns, the cleaner it is." },
      { grid: true, images: [
        "images/blue-shield/star-1.webp",
        "images/blue-shield/star-2.webp",
        "images/blue-shield/star-3.webp"
      ]},
      { images: [
        "images/blue-shield/window-stickers.webp",
        "images/blue-shield/map.webp"
      ]},
      { heading: "Vaseline artist edition",
        text: "Collaborations with renowned tattoo artists on collectible packaging." },
      { grid: true, images: [
        "images/blue-shield/bangbang.webp", "images/blue-shield/dr-woo.webp",
        "images/blue-shield/mr-k.webp"
      ]},
      { heading: "Hygiene care kit",
        text: "The aftercare essentials for safe, sanitary healing." },
      { images: [ "images/blue-shield/care-kit.webp" ]}
    ],
  },
  {
    id: "heinzack-the-morning",
    video: "videos/heinzack-the-morning.mp4", poster: "videos/heinzack-the-morning.jpg",
    category: "work",
    year: 2025,
    title: "Heinzack the Morning",
    client: "Heinz",
    cover: "videos/heinzack-the-morning.jpg",
    blocks: [
      { text: "In 2013, McDonald’s ended its 40-year partnership with Heinz after Heinz hired a former Burger King CEO. Heinz answers with its spicy ketchup line: a food truck parked by the McDonald’s drive-thru, upgrading breakfasts for free." },
      { images: [ "vimeo:1030473122" ]},
      { heading: "Heinzack the morning",
        text: "Taking over the drive-thru to upgrade the McMorning with Heinz spicy ketchup and fresh ingredients." },
      { grid: true, images: [
        "images/heinzack-the-morning/drive-thru-map.mp4",
        "images/heinzack-the-morning/mcmuffin.mp4"
      ]},
      { text: "Customer-preference packages, delivered during board meetings." },
      { images: [ "images/heinzack-the-morning/package.mp4" ]}
    ],
  },
  {
    id: "imagine-if-they-chose",
    video: "videos/imagine-if-they-chose.mp4", poster: "videos/imagine-if-they-chose.jpg",
    category: "work",
    year: 2025,
    title: "Imagine if they chose",
    client: "Impossible Foods",
    thumb: "images/imagine-if-they-chose/thumb.webp",
    cover: "images/imagine-if-they-chose/billboard-he.webp",
    blocks: [
      { text: "Red meat is seen as the ultimate protein, but it comes with inflammation. Plant-based meat delivers comparable protein with less inflammation, so athletes can perform longer, and last longer." },
      { grid: true, images: [
        "images/imagine-if-they-chose/jordan.webp",
        "images/imagine-if-they-chose/nadal.webp",
        "images/imagine-if-they-chose/arnold.webp", "images/imagine-if-they-chose/billboard-serena.webp",
        "images/imagine-if-they-chose/alex-morgan.webp"
      ]},
      { heading: "Out of home",
        text: "Retired legends, brought back to show what plant-based could have done for them." },
      { images: [
        "images/imagine-if-they-chose/billboard-he.webp",
        "images/imagine-if-they-chose/billboard-she.webp",
        "images/imagine-if-they-chose/patty-shake-plate.webp"
      ]},
      { heading: "Collaborations",
        text: "Burger-patty-flavored shakes and patty-shaped weight plates with the biggest name in protein. And a partnership with FC24 that brings retired legends back into the game." },
      { images: [
        "images/imagine-if-they-chose/fc24-logo.webp",
        "images/imagine-if-they-chose/fc24.mp4",
        "images/imagine-if-they-chose/fc24-cards.webp"
      ]}
    ],
  },
  {
    id: "we-will-not-be-closed",
    video: "videos/we-will-not-be-closed.mp4", poster: "videos/we-will-not-be-closed.jpg",
    category: "work",
    year: 2025,
    title: "We will not be closed",
    client: "Self-initiated",
    cover: "images/we-will-not-be-closed/cover-still.webp",
    blocks: [
      { text: "Immigrant-owned small businesses in neighborhoods like Chinatown, Koreatown, and Little Italy bring cultural richness and economic vitality to New York, forming an essential part of the city’s identity. Losing these communities to anti-immigration policies would mean losing a treasured piece of what makes New York unique." },
      { heading: "Vote to keep our doors open",
        text: "#wewontbeclosed  @wewontbeclosed" },
      { grid: true, images: [
        "images/we-will-not-be-closed/post-1.webp",
        "images/we-will-not-be-closed/post-2.webp",
        "images/we-will-not-be-closed/post-3.webp",
        "images/we-will-not-be-closed/post-4.webp",
        "images/we-will-not-be-closed/post-5.webp",
        "images/we-will-not-be-closed/post-6.webp"
      ]},
      { images: [ "images/we-will-not-be-closed/instagram.webp", "images/we-will-not-be-closed/cover.mp4" ]}
    ],
  },

  // ───────────────────── NOT WORK WORK ─────────────────────
  // 아직 내용이 비어 있어요. cover(대표 이미지)와 blocks(글, 이미지)를 채워 주세요.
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
  { id: "the-gunners-dream",         category: "notwork", year: 2025, title: "The Gunner’s Dream",        client: "Film",        cover: "images/the-gunners-dream/thumb.webp", thumb: "images/the-gunners-dream/thumb.webp",  blocks: [ { images: [ "youtube:4d1HaiT8dxM" ]} ] },
  {
    id: "pink-floyd-reunion",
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
