// 이미지 원본 크기 [너비, 높이] — 잘리지 않게 비율 계산에 사용
const DIMS = {
"images/ask-humans/ask-humans.webp": [
2400,
844
],
"images/ask-humans/bottle-1.webp": [
1152,
896
],
"images/ask-humans/bottle-2.webp": [
1152,
896
],
"images/ask-humans/bottle-3.webp": [
1152,
896
],
"images/ask-humans/bottles.webp": [
1920,
891
],
"images/ask-humans/caffe-robot-1.webp": [
1902,
1069
],
"images/ask-humans/caffe-robot-2.webp": [
1898,
1068
],
"images/ask-humans/dating-bible-book.webp": [
1926,
1379
],
"images/ask-humans/love-book-cover.webp": [
1185,
1777
],
"images/ask-humans/menu-1.webp": [
1920,
1080
],
"images/ask-humans/menu-2.webp": [
1500,
844
],
"images/ask-humans/menu-3.webp": [
1500,
844
],
"images/ask-humans/menu-4.webp": [
1500,
844
],
"images/ask-humans/ooh-chile.webp": [
1500,
2249
],
"images/ask-humans/ooh-insomnia.webp": [
1500,
1500
],
"images/ask-humans/ooh-legit.webp": [
1500,
1500
],
"images/ask-humans/ooh-scammed.webp": [
2400,
2575
],
"images/ask-humans/ooh-subway.webp": [
2400,
2400
],
"images/bic/banner.webp": [
2048,
413
],
"images/bic/bus-shelter.webp": [
810,
1080
],
"images/bic/ooh-google.webp": [
1000,
1498
],
"images/bic/pen-boxes.webp": [
1920,
1080
],
"images/bic/thumb.webp": [
2400,
1350
],
"images/bic/very-first-amazon.webp": [
1500,
2121
],
"images/bic/very-first-google-wide.webp": [
2400,
1138
],
"images/bic/very-first-google.webp": [
1500,
2122
],
"images/bic/very-first-netflix.webp": [
1500,
2121
],
"images/bic/very-first-tesla.webp": [
2400,
3395
],
"images/blue-shield/bangbang.webp": [
750,
768
],
"images/blue-shield/care-kit.webp": [
2300,
1080
],
"images/blue-shield/dr-woo.webp": [
750,
768
],
"images/blue-shield/map.webp": [
2400,
1350
],
"images/blue-shield/mr-k.webp": [
750,
768
],
"images/blue-shield/star-1.webp": [
750,
750
],
"images/blue-shield/star-2.webp": [
750,
750
],
"images/blue-shield/star-3.webp": [
750,
750
],
"images/blue-shield/tattoo-skin.webp": [
2400,
768
],
"images/blue-shield/window-stickers.webp": [
2400,
1227
],
"images/brooklyn-is-not-for-sale/block-party-1.webp": [
2400,
1343
],
"images/brooklyn-is-not-for-sale/block-party-2.webp": [
1500,
839
],
"images/brooklyn-is-not-for-sale/block-party-3.webp": [
1500,
839
],
"images/brooklyn-is-not-for-sale/cans.webp": [
2400,
1343
],
"images/brooklyn-is-not-for-sale/cheers.webp": [
2400,
1343
],
"images/brooklyn-is-not-for-sale/crate-table.webp": [
1500,
839
],
"images/brooklyn-is-not-for-sale/deli-can.webp": [
2400,
1343
],
"images/brooklyn-is-not-for-sale/deli-wall.webp": [
1920,
1080
],
"images/brooklyn-is-not-for-sale/nail-spa.webp": [
1920,
1080
],
"images/brooklyn-is-not-for-sale/poster-1.webp": [
2400,
1343
],
"images/brooklyn-is-not-for-sale/poster-2.webp": [
2400,
1343
],
"images/brooklyn-is-not-for-sale/poster-3.webp": [
2400,
1343
],
"images/brooklyn-is-not-for-sale/poster-4.webp": [
2400,
1343
],
"images/brooklyn-is-not-for-sale/the-cafe.webp": [
1500,
1579
],
"images/franklin-gothic/lenticular-cards.webp": [
2400,
1349
],
"images/franklin-gothic/overview.webp": [
2400,
1349
],
"images/franklin-gothic/page-01.webp": [
2400,
2400
],
"images/franklin-gothic/page-02.webp": [
2400,
2400
],
"images/franklin-gothic/page-03.webp": [
2400,
2400
],
"images/franklin-gothic/page-04.webp": [
2400,
2400
],
"images/franklin-gothic/page-05.webp": [
2400,
2400
],
"images/franklin-gothic/page-06.webp": [
2400,
2400
],
"images/franklin-gothic/page-07.webp": [
2400,
2400
],
"images/franklin-gothic/page-08.webp": [
2400,
2400
],
"images/franklin-gothic/page-09.webp": [
2400,
2400
],
"images/franklin-gothic/page-10.webp": [
2400,
2400
],
"images/franklin-gothic/page-11.webp": [
2400,
2400
],
"images/franklin-gothic/page-12.webp": [
2400,
2400
],
"images/franklin-gothic/page-13.webp": [
2400,
2400
],
"images/franklin-gothic/page-14.webp": [
2400,
2400
],
"images/franklin-gothic/page-15.webp": [
2395,
2400
],
"images/imagine-if-they-chose/alex-morgan.webp": [
2400,
1350
],
"images/imagine-if-they-chose/arnold.webp": [
2400,
1350
],
"images/imagine-if-they-chose/billboard-he.webp": [
1600,
1067
],
"images/imagine-if-they-chose/billboard-serena.webp": [
2400,
1350
],
"images/imagine-if-they-chose/billboard-she.webp": [
1067,
1600
],
"images/imagine-if-they-chose/fc24-cards.webp": [
1500,
844
],
"images/imagine-if-they-chose/fc24-logo.webp": [
960,
540
],
"images/imagine-if-they-chose/jordan.webp": [
2400,
1350
],
"images/imagine-if-they-chose/nadal.webp": [
2400,
1350
],
"images/imagine-if-they-chose/patty-shake-plate.webp": [
1920,
1080
],
"images/imagine-if-they-chose/thumb.webp": [
2400,
1350
],
"images/karel-martens/spread-1.webp": [
2400,
1600
],
"images/karel-martens/spread-2.webp": [
2400,
1600
],
"images/karel-martens/spread-3.webp": [
2400,
1600
],
"images/karel-martens/spread-4.webp": [
2400,
1600
],
"images/karel-martens/spread-5.webp": [
2400,
1600
],
"images/karel-martens/thumb.webp": [
2400,
2400
],
"images/memories-with-these-guys/boat.webp": [
1500,
995
],
"images/memories-with-these-guys/building-41.webp": [
1500,
2262
],
"images/memories-with-these-guys/busan-harbor.webp": [
1500,
995
],
"images/memories-with-these-guys/field-wall.webp": [
1500,
995
],
"images/memories-with-these-guys/field.webp": [
1500,
995
],
"images/memories-with-these-guys/horses.webp": [
1500,
2262
],
"images/memories-with-these-guys/lava-rocks.webp": [
1500,
995
],
"images/memories-with-these-guys/lava-sea.webp": [
1500,
995
],
"images/memories-with-these-guys/mixer-truck.webp": [
1500,
995
],
"images/memories-with-these-guys/palms.webp": [
2400,
1592
],
"images/memories-with-these-guys/rock-pile.webp": [
1592,
2400
],
"images/memories-with-these-guys/rock-tower.webp": [
1500,
2262
],
"images/memories-with-these-guys/sea.webp": [
1500,
1059
],
"images/memories-with-these-guys/stone-wall-grass.webp": [
1500,
995
],
"images/memories-with-these-guys/strata.webp": [
1500,
2262
],
"images/memories-with-these-guys/sunset.webp": [
1500,
995
],
"images/memories-with-these-guys/thumb.webp": [
2400,
2400
],
"images/memories-with-these-guys/traffic-light.webp": [
1500,
995
],
"images/memories-with-this-guy/apple.webp": [
2400,
1800
],
"images/memories-with-this-guy/arches.webp": [
2400,
1597
],
"images/memories-with-this-guy/barbed-wire.webp": [
2400,
1600
],
"images/memories-with-this-guy/birds-on-wires.webp": [
1086,
724
],
"images/memories-with-this-guy/blue-house.webp": [
2331,
2330
],
"images/memories-with-this-guy/cards.webp": [
2400,
1600
],
"images/memories-with-this-guy/exit.webp": [
2400,
1350
],
"images/memories-with-this-guy/fishing-pier.webp": [
1500,
2250
],
"images/memories-with-this-guy/fridge-sneakers.webp": [
1500,
2123
],
"images/memories-with-this-guy/light-trails.webp": [
2400,
1600
],
"images/memories-with-this-guy/no-trucks.webp": [
2400,
1600
],
"images/memories-with-this-guy/palm-hole.webp": [
2400,
1600
],
"images/memories-with-this-guy/red-stairs.webp": [
2400,
1599
],
"images/memories-with-this-guy/sake-bottle.webp": [
2400,
1600
],
"images/memories-with-this-guy/sink.webp": [
2400,
1350
],
"images/memories-with-this-guy/standpipe.webp": [
2400,
1600
],
"images/memories-with-this-guy/steam.webp": [
2400,
1600
],
"images/memories-with-this-guy/stop-sign.webp": [
2400,
1600
],
"images/memories-with-this-guy/thumb.webp": [
2400,
2400
],
"images/memories-with-this-guy/train-panels.webp": [
1754,
1239
],
"images/pink-floyd-reunion/album-title-stacked.webp": [
2400,
1350
],
"images/pink-floyd-reunion/album-title.webp": [
2400,
1350
],
"images/pink-floyd-reunion/back-cover.webp": [
2400,
1350
],
"images/pink-floyd-reunion/concept.webp": [
2400,
1350
],
"images/pink-floyd-reunion/hammer.webp": [
2400,
1350
],
"images/pink-floyd-reunion/instagram-ar.webp": [
2400,
1350
],
"images/pink-floyd-reunion/lighter.webp": [
2400,
1350
],
"images/pink-floyd-reunion/logo-before-after.webp": [
2400,
1350
],
"images/pink-floyd-reunion/logo.webp": [
2400,
1350
],
"images/pink-floyd-reunion/matches.webp": [
2400,
1350
],
"images/pink-floyd-reunion/ooh-cities.webp": [
2400,
1350
],
"images/pink-floyd-reunion/ooh-fragment.webp": [
2400,
1350
],
"images/pink-floyd-reunion/ooh-from.webp": [
2400,
1350
],
"images/pink-floyd-reunion/ooh-we-rise.webp": [
2400,
1350
],
"images/pink-floyd-reunion/press.webp": [
2400,
1350
],
"images/pink-floyd-reunion/scarf.webp": [
2400,
1350
],
"images/pink-floyd-reunion/sleeve.webp": [
2400,
1350
],
"images/pink-floyd-reunion/social.webp": [
2400,
1350
],
"images/pink-floyd-reunion/spotify.webp": [
2400,
1350
],
"images/pink-floyd-reunion/staff-pass.webp": [
2400,
1350
],
"images/pink-floyd-reunion/tour-poster.webp": [
2400,
1350
],
"images/pink-floyd-reunion/tour-tees.webp": [
2400,
1350
],
"images/pink-floyd-reunion/vinyl.webp": [
2400,
1350
],
"images/pink-floyd-reunion/word-tees.webp": [
2400,
707
],
"images/pink-floyd-reunion/wristband.webp": [
1500,
844
],
"images/shot-on-iphone/antelope-canyon.webp": [
1800,
2400
],
"images/shot-on-iphone/devils-tower.webp": [
2400,
1800
],
"images/shot-on-iphone/dolsan-gil.webp": [
1500,
1509
],
"images/shot-on-iphone/empire-state.webp": [
1458,
2400
],
"images/shot-on-iphone/ferry.webp": [
2400,
1800
],
"images/shot-on-iphone/gamcho-tang.webp": [
2330,
2330
],
"images/shot-on-iphone/hill-street.webp": [
2330,
2330
],
"images/shot-on-iphone/la-hallway.webp": [
1800,
2400
],
"images/shot-on-iphone/liberty.webp": [
2400,
1800
],
"images/shot-on-iphone/nyc-sunset.webp": [
1800,
2400
],
"images/shot-on-iphone/old-house.webp": [
2215,
1661
],
"images/shot-on-iphone/phone-booth.webp": [
1394,
993
],
"images/shot-on-iphone/san-remo.webp": [
1800,
2400
],
"images/shot-on-iphone/seoul-garage.webp": [
1388,
987
],
"images/shot-on-iphone/springs.webp": [
1801,
2400
],
"images/shot-on-iphone/thumb.webp": [
2400,
2400
],
"images/shot-on-iphone/tokyo-tower.webp": [
1500,
2000
],
"images/shot-on-iphone/yellowstone.webp": [
1800,
2400
],
"images/skip-the-fantasy/expedia.webp": [
2048,
1536
],
"images/skip-the-fantasy/fairy-tale-books.webp": [
2400,
1350
],
"images/skip-the-fantasy/ooh-car-crash.webp": [
2400,
1345
],
"images/skip-the-fantasy/ooh-london.webp": [
2400,
1599
],
"images/skip-the-fantasy/ooh-new-york.webp": [
2400,
1599
],
"images/skip-the-fantasy/ooh-paris.webp": [
2400,
1600
],
"images/skip-the-fantasy/ooh-runners.webp": [
1792,
2688
],
"images/skip-the-fantasy/ooh-train.webp": [
2400,
1345
],
"images/starbucks-now/cover.webp": [
1382,
774
],
"images/starbucks-now/custom-cups.webp": [
2400,
1053
],
"images/starbucks-now/notification.webp": [
2400,
1943
],
"images/starbucks-now/thumb.webp": [
1920,
1080
],
"images/starbucks-now/tiktok.webp": [
2400,
2113
],
"images/tardy-but-loved/in-the-wild.webp": [
2400,
1081
],
"images/tardy-but-loved/instagram-stories.webp": [
2400,
2356
],
"images/tardy-but-loved/letter.webp": [
1500,
1941
],
"images/tardy-but-loved/poster.webp": [
1500,
2122
],
"images/tardy-but-loved/seats-grid.webp": [
2400,
3226
],
"images/tardy-but-loved/thumb.webp": [
1920,
1080
],
"images/the-gunners-dream/thumb.webp": [
1500,
1500
],
"images/we-will-not-be-closed/cover-still.webp": [
1920,
1484
],
"images/we-will-not-be-closed/instagram.webp": [
1500,
1959
],
"images/we-will-not-be-closed/post-1.webp": [
1500,
1500
],
"images/we-will-not-be-closed/post-2.webp": [
1500,
1500
],
"images/we-will-not-be-closed/post-3.webp": [
1500,
1500
],
"images/we-will-not-be-closed/post-4.webp": [
1500,
1500
],
"images/we-will-not-be-closed/post-5.webp": [
1500,
1500
],
"images/we-will-not-be-closed/post-6.webp": [
1500,
1500
],
"images/you-are-one-of-us/caps-grid-1.webp": [
2400,
1815
],
"images/you-are-one-of-us/caps-grid-2.webp": [
2400,
2697
],
"images/you-are-one-of-us/couch-potato.webp": [
2400,
1339
],
"images/you-are-one-of-us/drag-queen.webp": [
2400,
1339
],
"images/you-are-one-of-us/fin-bro.webp": [
2400,
1339
],
"images/you-are-one-of-us/ipad-kid.webp": [
1696,
2528
],
"images/you-are-one-of-us/karen.webp": [
1376,
768
],
"images/you-are-one-of-us/metal-head.webp": [
1792,
2400
],
"images/you-are-one-of-us/mural.webp": [
2400,
2400
],
"images/you-are-one-of-us/nepo-baby.webp": [
2400,
1339
],
"images/you-are-one-of-us/nepo-subway.webp": [
2400,
1382
],
"images/you-are-one-of-us/ooh-fin-bro.webp": [
2400,
1350
],
"images/you-are-one-of-us/pin-afro.webp": [
1696,
2528
],
"images/you-are-one-of-us/pin-black.webp": [
2400,
1610
],
"images/you-are-one-of-us/pin-korean.webp": [
1696,
2528
],
"images/you-are-one-of-us/pins.webp": [
2400,
1350
],
"images/you-are-one-of-us/red-neck.webp": [
1696,
2528
],
"images/you-are-one-of-us/tech-bro.webp": [
1696,
2528
],
"images/you-are-one-of-us/thumb.webp": [
2400,
1350
],
"images/you-are-one-of-us/wildposting.webp": [
2400,
1382
],
"images/heinzack-the-morning/drive-thru-map.mp4": [
1016,
562
],
"images/heinzack-the-morning/mcmuffin.mp4": [
656,
362
],
"images/heinzack-the-morning/package.mp4": [
1054,
1054
],
"images/imagine-if-they-chose/fc24.mp4": [
800,
450
],
"images/starbucks-now/leaderboard-bus.mp4": [
1104,
618
],
"images/starbucks-now/leaderboard-subway.mp4": [
1382,
774
],
"images/starbucks-now/now-logo.mp4": [
1600,
900
],
"images/tardy-but-loved/seat-letter.mp4": [
800,
1068
],
"images/tardy-but-loved/subway-door.mp4": [
800,
1422
],
"images/we-will-not-be-closed/cover.mp4": [
1600,
1236
]
,"images/you-are-one-of-us/card-spread.mp4":[1920,1250]
,"films/franklin-cards.mp4":[1920,1080],"films/franklin-book.mp4":[1920,1080],"images/brooklyn-is-not-for-sale/hero.mp4":[1920,1068]
,"images/we-will-not-be-closed/poles.mp4":[1200,1500]
};