# InnoFusion asset inventory

Relative to the application directory. Original frame files remain in ../Assets. For the logical slot to physical filename mapping see src/rendering/frames.json. Sharp decoded the rasters and SVGs and checked actual alpha values. Source art and lettering masters in originals are kept out of the public build. Masters derived from the event title are limited by its native 866 × 288 Figma export.

The [Figma source](https://www.figma.com/design/D5l4l9YT5jMltOQ9QreaPs/InnoFusion-4.0?node-id=0-1) supplies title 6:187, track studies 15:342, watch, hourglass and trophy 16:931, paired chest poses 23:1368 and 23:1373, scroll art 35:1566, spellbook 38:1642, social marks, quill and night skyline 38:1648. Map, building, compass and fold are one illustration. Scripts/assets.mjs maps export names to web files. Confirm source permissions before public use, including the four-point marking on supplied footage. The Hall background is an original tool-generated gothic interior. Font licenses are included next to the web fonts. No official logo is generated. Social marks belong to their owners.

Inline assets include the original bat rig in Hero.tsx (SVG 200 × 90), pin and route in Chapters.tsx (SVG 100 × 48), CSS book geometry, dust, lighting and transitions. They ship inside markup/styles and have no standalone file size. Use node scripts/inventory.mjs to regenerate this list.

Path | Source and method | Pixels | Format | Transparent pixels | Bytes | Status
---|---|---|---|---|---:|---
public/assets/art/Discord.svg | Figma • Sharp WebP or exported SVG | 22 × 22 | svg | yes | 1232 | In use
public/assets/art/Facebook.svg | Figma • Sharp WebP or exported SVG | 22 × 22 | svg | yes | 747 | In use
public/assets/art/Instagram.svg | Figma • Sharp WebP or exported SVG | 22 × 22 | svg | yes | 1184 | In use
public/assets/art/LinkedIn.svg | Figma • Sharp WebP or exported SVG | 22 × 22 | svg | yes | 779 | In use
public/assets/art/TwitterX.svg | Figma • Sharp WebP or exported SVG | 22 × 22 | svg | yes | 416 | In use
public/assets/art/chest0.webp | Figma • Sharp WebP or exported SVG | 770 × 770 | webp | no | 47562 | In use
public/assets/art/chest0Closed.webp | Figma • Sharp WebP or exported SVG | 770 × 770 | webp | no | 67146 | In use
public/assets/art/chest1.webp | Figma • Sharp WebP or exported SVG | 770 × 770 | webp | no | 57406 | In use
public/assets/art/chest1Closed.webp | Figma • Sharp WebP or exported SVG | 770 × 770 | webp | no | 79562 | In use
public/assets/art/chest2.webp | Figma • Sharp WebP or exported SVG | 770 × 770 | webp | no | 40064 | In use
public/assets/art/chest2Closed.webp | Figma • Sharp WebP or exported SVG | 770 × 770 | webp | no | 59702 | In use
public/assets/art/footer.webp | Figma • Sharp WebP or exported SVG | 1584 × 672 | webp | no | 16120 | In use
public/assets/art/hall.webp | Image generation • Sharp WebP | 1672 × 941 | webp | no | 179200 | In use
public/assets/art/leather.webp | Original • Pillow render | 700 × 960 | webp | no | 78894 | In use
public/assets/art/library.webp | Figma • Sharp WebP or exported SVG | 1264 × 848 | webp | no | 47446 | Reference only
public/assets/art/map.webp | Figma • Sharp WebP or exported SVG | 1376 × 768 | webp | yes | 170052 | Illustrative, verify campus
public/assets/art/paper.webp | Original • Pillow render | 700 × 960 | webp | no | 48534 | In use
public/assets/art/quill.webp | Figma • Sharp WebP or exported SVG | 1035 × 526 | webp | yes | 92046 | In use
public/assets/art/roller.webp | Figma • Sharp WebP or exported SVG | 197 × 1255 | webp | yes | 41254 | In use
public/assets/art/sky.webp | Figma • Sharp WebP or exported SVG | 1679 × 937 | webp | no | 19650 | In use
public/assets/art/spellbook.webp | Figma • Sharp WebP or exported SVG | 770 × 770 | webp | yes | 70952 | In use
public/assets/art/time0.webp | Figma • Sharp WebP or exported SVG | 770 × 770 | webp | no | 47798 | In use
public/assets/art/time1.webp | Figma • Sharp WebP or exported SVG | 770 × 770 | webp | no | 17320 | In use
public/assets/art/time2.webp | Figma • Sharp WebP or exported SVG | 770 × 770 | webp | no | 26246 | In use
public/assets/art/track0.webp | Figma • Sharp WebP or exported SVG | 770 × 517 | webp | no | 19618 | In use
public/assets/art/track1.webp | Figma • Sharp WebP or exported SVG | 770 × 517 | webp | no | 31514 | In use
public/assets/art/track2.webp | Figma • Sharp WebP or exported SVG | 770 × 517 | webp | no | 19826 | In use
public/assets/art/track3.webp | Figma • Sharp WebP or exported SVG | 770 × 517 | webp | no | 24368 | In use
public/assets/art/track4.webp | Figma • Sharp WebP or exported SVG | 770 × 517 | webp | no | 17774 | In use
public/assets/art/track5.webp | Figma • Sharp WebP or exported SVG | 770 × 517 | webp | no | 31544 | In use
public/assets/branding/event.svg | Original • SVG reservation | 116 × 54 | svg | yes | 285 | Temporary
public/assets/branding/organizer.svg | Original • SVG reservation | 116 × 54 | svg | yes | 289 | Temporary
public/assets/branding/sponsor.svg | Original • SVG reservation | 116 × 54 | svg | yes | 287 | Temporary
public/assets/branding/university.svg | Original • SVG reservation | 116 × 54 | svg | yes | 290 | Temporary
public/assets/fonts/cormorantgaramond-license.txt | Google Fonts / Fontsource • OFL | — | txt | — | 4387 | In use
public/assets/fonts/cormorantgaramond.woff2 | Google Fonts / Fontsource • OFL | — | woff2 | — | 37640 | In use
public/assets/fonts/inter-license.txt | Google Fonts / Fontsource • OFL | — | txt | — | 4377 | In use
public/assets/fonts/inter.woff2 | Google Fonts / Fontsource • OFL | — | woff2 | — | 48368 | In use
public/assets/hero/001.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 38897 | In use
public/assets/hero/002.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 59941 | In use
public/assets/hero/003.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 59984 | In use
public/assets/hero/004.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 60001 | In use
public/assets/hero/005.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 38881 | In use
public/assets/hero/006.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 30127 | In use
public/assets/hero/007.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 26449 | In use
public/assets/hero/008.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 24594 | In use
public/assets/hero/009.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 23280 | In use
public/assets/hero/010.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 22508 | In use
public/assets/hero/011.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 22149 | In use
public/assets/hero/012.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 21694 | In use
public/assets/hero/013.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 21808 | In use
public/assets/hero/014.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 21759 | In use
public/assets/hero/016.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 21980 | In use
public/assets/hero/017.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 21990 | In use
public/assets/hero/018.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 22176 | In use
public/assets/hero/019.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 22214 | In use
public/assets/hero/021.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 22448 | In use
public/assets/hero/022.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 22478 | In use
public/assets/hero/023.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 22662 | In use
public/assets/hero/024.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 22706 | In use
public/assets/hero/026.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 22945 | In use
public/assets/hero/027.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 23036 | In use
public/assets/hero/028.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 23229 | In use
public/assets/hero/029.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 23056 | In use
public/assets/hero/031.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 23260 | In use
public/assets/hero/032.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 23370 | In use
public/assets/hero/033.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 23510 | In use
public/assets/hero/034.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 23575 | In use
public/assets/hero/036.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 23725 | In use
public/assets/hero/037.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 23881 | In use
public/assets/hero/038.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 24059 | In use
public/assets/hero/039.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 24080 | In use
public/assets/hero/041.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 24418 | In use
public/assets/hero/042.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 24554 | In use
public/assets/hero/043.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 24664 | In use
public/assets/hero/044.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 24739 | In use
public/assets/hero/046.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 24700 | In use
public/assets/hero/047.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 24689 | In use
public/assets/hero/048.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 24710 | In use
public/assets/hero/049.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 24819 | In use
public/assets/hero/051.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 25056 | In use
public/assets/hero/052.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 24931 | In use
public/assets/hero/053.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 25221 | In use
public/assets/hero/054.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 25395 | In use
public/assets/hero/056.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 25626 | In use
public/assets/hero/057.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 25688 | In use
public/assets/hero/058.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 25860 | In use
public/assets/hero/059.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 26093 | In use
public/assets/hero/061.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 26400 | In use
public/assets/hero/062.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 26450 | In use
public/assets/hero/063.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 26819 | In use
public/assets/hero/064.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 27014 | In use
public/assets/hero/066.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 27113 | In use
public/assets/hero/067.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 27019 | In use
public/assets/hero/068.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 27152 | In use
public/assets/hero/069.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 27240 | In use
public/assets/hero/071.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 27689 | In use
public/assets/hero/072.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 27840 | In use
public/assets/hero/073.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 28144 | In use
public/assets/hero/074.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 28188 | In use
public/assets/hero/076.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 28425 | In use
public/assets/hero/077.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 28547 | In use
public/assets/hero/078.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 28679 | In use
public/assets/hero/079.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 28661 | In use
public/assets/hero/081.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 29138 | In use
public/assets/hero/082.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 29254 | In use
public/assets/hero/083.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 29585 | In use
public/assets/hero/084.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 29608 | In use
public/assets/hero/086.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 29875 | In use
public/assets/hero/087.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 30027 | In use
public/assets/hero/088.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 30071 | In use
public/assets/hero/089.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 30215 | In use
public/assets/hero/091.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 30495 | In use
public/assets/hero/092.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 30670 | In use
public/assets/hero/093.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 30781 | In use
public/assets/hero/094.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 31005 | In use
public/assets/hero/096.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 31237 | In use
public/assets/hero/097.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 31392 | In use
public/assets/hero/098.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 31597 | In use
public/assets/hero/099.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 31748 | In use
public/assets/hero/101.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 32167 | In use
public/assets/hero/102.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 32269 | In use
public/assets/hero/103.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 32506 | In use
public/assets/hero/104.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 32733 | In use
public/assets/hero/106.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 32973 | In use
public/assets/hero/107.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 33077 | In use
public/assets/hero/108.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 33217 | In use
public/assets/hero/109.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 33429 | In use
public/assets/hero/111.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 33573 | In use
public/assets/hero/112.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 33509 | In use
public/assets/hero/113.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 33489 | In use
public/assets/hero/114.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 33677 | In use
public/assets/hero/116.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 33628 | In use
public/assets/hero/117.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 33753 | In use
public/assets/hero/118.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 33847 | In use
public/assets/hero/119.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 34003 | In use
public/assets/hero/121.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 34159 | In use
public/assets/hero/122.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 34181 | In use
public/assets/hero/123.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 34292 | In use
public/assets/hero/124.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 34363 | In use
public/assets/hero/126.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 34566 | In use
public/assets/hero/127.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 34569 | In use
public/assets/hero/128.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 34677 | In use
public/assets/hero/129.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 34701 | In use
public/assets/hero/131.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 34835 | In use
public/assets/hero/132.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 34842 | In use
public/assets/hero/133.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 34912 | In use
public/assets/hero/134.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 34976 | In use
public/assets/hero/136.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 35085 | In use
public/assets/hero/137.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 35123 | In use
public/assets/hero/138.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 35116 | In use
public/assets/hero/139.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 34845 | In use
public/assets/hero/141.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 34965 | In use
public/assets/hero/142.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 34908 | In use
public/assets/hero/143.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 35005 | In use
public/assets/hero/144.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 35040 | In use
public/assets/hero/146.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 35160 | In use
public/assets/hero/147.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 35175 | In use
public/assets/hero/148.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 35252 | In use
public/assets/hero/149.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 35311 | In use
public/assets/hero/151.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 35413 | In use
public/assets/hero/152.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 35406 | In use
public/assets/hero/153.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 35435 | In use
public/assets/hero/154.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 35520 | In use
public/assets/hero/156.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 35599 | In use
public/assets/hero/157.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 35596 | In use
public/assets/hero/158.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 35679 | In use
public/assets/hero/159.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 35683 | In use
public/assets/hero/161.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 35773 | In use
public/assets/hero/162.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 35787 | In use
public/assets/hero/163.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 35819 | In use
public/assets/hero/164.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 35853 | In use
public/assets/hero/166.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 35877 | In use
public/assets/hero/167.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 35915 | In use
public/assets/hero/168.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 35973 | In use
public/assets/hero/169.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 35969 | In use
public/assets/hero/171.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 36070 | In use
public/assets/hero/172.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 36076 | In use
public/assets/hero/173.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 36099 | In use
public/assets/hero/174.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 36121 | In use
public/assets/hero/176.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 36223 | In use
public/assets/hero/177.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 36218 | In use
public/assets/hero/178.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 36235 | In use
public/assets/hero/179.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 36243 | In use
public/assets/hero/181.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 36394 | In use
public/assets/hero/182.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 36389 | In use
public/assets/hero/183.jpg | User JPEG • byte copy | 1920 × 1080 | jpg | no | 36385 | In use
public/assets/hero/castle.webp | User JPEG • frame 183, scripted matte and fill | 1920 × 1080 | webp | yes | 70462 | In use
public/assets/hero/moon.webp | User JPEG • frame 183, scripted matte and fill | 1920 × 1080 | webp | yes | 20126 | In use
public/assets/hero/plate.webp | User JPEG • frame 183, scripted matte and fill | 1920 × 1080 | webp | no | 32294 | In use
public/assets/hero/small/001.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 9538 | In use
public/assets/hero/small/002.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 9664 | In use
public/assets/hero/small/003.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 9672 | In use
public/assets/hero/small/004.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 9642 | In use
public/assets/hero/small/005.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 9492 | In use
public/assets/hero/small/006.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 9666 | In use
public/assets/hero/small/007.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 9686 | In use
public/assets/hero/small/008.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 9548 | In use
public/assets/hero/small/009.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 9310 | In use
public/assets/hero/small/010.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 9214 | In use
public/assets/hero/small/011.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 9234 | In use
public/assets/hero/small/012.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 9052 | In use
public/assets/hero/small/013.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 9088 | In use
public/assets/hero/small/014.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 9044 | In use
public/assets/hero/small/016.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 9200 | In use
public/assets/hero/small/017.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 9286 | In use
public/assets/hero/small/018.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 9382 | In use
public/assets/hero/small/019.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 9486 | In use
public/assets/hero/small/021.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 9674 | In use
public/assets/hero/small/022.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 9702 | In use
public/assets/hero/small/023.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 9846 | In use
public/assets/hero/small/024.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 9692 | In use
public/assets/hero/small/026.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 10146 | In use
public/assets/hero/small/027.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 9942 | In use
public/assets/hero/small/028.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 10042 | In use
public/assets/hero/small/029.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 10302 | In use
public/assets/hero/small/031.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 10522 | In use
public/assets/hero/small/032.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 11248 | In use
public/assets/hero/small/033.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 11504 | In use
public/assets/hero/small/034.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 11784 | In use
public/assets/hero/small/036.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 12032 | In use
public/assets/hero/small/037.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 12448 | In use
public/assets/hero/small/038.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 12594 | In use
public/assets/hero/small/039.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 12984 | In use
public/assets/hero/small/041.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 13290 | In use
public/assets/hero/small/042.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 13608 | In use
public/assets/hero/small/043.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 13900 | In use
public/assets/hero/small/044.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 14312 | In use
public/assets/hero/small/046.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 14368 | In use
public/assets/hero/small/047.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 14512 | In use
public/assets/hero/small/048.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 14524 | In use
public/assets/hero/small/049.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 14994 | In use
public/assets/hero/small/051.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 15018 | In use
public/assets/hero/small/052.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 15306 | In use
public/assets/hero/small/053.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 15512 | In use
public/assets/hero/small/054.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 16178 | In use
public/assets/hero/small/056.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 16222 | In use
public/assets/hero/small/057.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 16454 | In use
public/assets/hero/small/058.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 16536 | In use
public/assets/hero/small/059.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 17218 | In use
public/assets/hero/small/061.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 17378 | In use
public/assets/hero/small/062.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 17716 | In use
public/assets/hero/small/063.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 18196 | In use
public/assets/hero/small/064.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 18588 | In use
public/assets/hero/small/066.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 18696 | In use
public/assets/hero/small/067.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 18570 | In use
public/assets/hero/small/068.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 18808 | In use
public/assets/hero/small/069.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 19328 | In use
public/assets/hero/small/071.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 19336 | In use
public/assets/hero/small/072.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 20146 | In use
public/assets/hero/small/073.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 20144 | In use
public/assets/hero/small/074.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 20242 | In use
public/assets/hero/small/076.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 20698 | In use
public/assets/hero/small/077.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 20670 | In use
public/assets/hero/small/078.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 21586 | In use
public/assets/hero/small/079.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 21204 | In use
public/assets/hero/small/081.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 21650 | In use
public/assets/hero/small/082.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 22632 | In use
public/assets/hero/small/083.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 22442 | In use
public/assets/hero/small/084.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 23102 | In use
public/assets/hero/small/086.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 22960 | In use
public/assets/hero/small/087.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 22988 | In use
public/assets/hero/small/088.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 23012 | In use
public/assets/hero/small/089.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 23360 | In use
public/assets/hero/small/091.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 23862 | In use
public/assets/hero/small/092.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 24772 | In use
public/assets/hero/small/093.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 24188 | In use
public/assets/hero/small/094.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 24814 | In use
public/assets/hero/small/096.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 25216 | In use
public/assets/hero/small/097.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 25292 | In use
public/assets/hero/small/098.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 25000 | In use
public/assets/hero/small/099.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 25608 | In use
public/assets/hero/small/101.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 25976 | In use
public/assets/hero/small/102.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 26052 | In use
public/assets/hero/small/103.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 26744 | In use
public/assets/hero/small/104.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 28018 | In use
public/assets/hero/small/106.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 27692 | In use
public/assets/hero/small/107.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 27504 | In use
public/assets/hero/small/108.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 28236 | In use
public/assets/hero/small/109.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 27544 | In use
public/assets/hero/small/111.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 27792 | In use
public/assets/hero/small/112.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 27630 | In use
public/assets/hero/small/113.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 27860 | In use
public/assets/hero/small/114.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 27978 | In use
public/assets/hero/small/116.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 28100 | In use
public/assets/hero/small/117.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 28328 | In use
public/assets/hero/small/118.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 28088 | In use
public/assets/hero/small/119.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 29448 | In use
public/assets/hero/small/121.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 28542 | In use
public/assets/hero/small/122.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 28722 | In use
public/assets/hero/small/123.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 28636 | In use
public/assets/hero/small/124.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 29004 | In use
public/assets/hero/small/126.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 29052 | In use
public/assets/hero/small/127.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 29124 | In use
public/assets/hero/small/128.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 29362 | In use
public/assets/hero/small/129.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 29226 | In use
public/assets/hero/small/131.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 29616 | In use
public/assets/hero/small/132.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 29700 | In use
public/assets/hero/small/133.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 29742 | In use
public/assets/hero/small/134.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 29782 | In use
public/assets/hero/small/136.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 29914 | In use
public/assets/hero/small/137.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 29912 | In use
public/assets/hero/small/138.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 29928 | In use
public/assets/hero/small/139.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 30896 | In use
public/assets/hero/small/141.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 30790 | In use
public/assets/hero/small/142.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 30912 | In use
public/assets/hero/small/143.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 30930 | In use
public/assets/hero/small/144.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 31064 | In use
public/assets/hero/small/146.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 31204 | In use
public/assets/hero/small/147.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 31138 | In use
public/assets/hero/small/148.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 31210 | In use
public/assets/hero/small/149.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 31284 | In use
public/assets/hero/small/151.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 31466 | In use
public/assets/hero/small/152.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 31726 | In use
public/assets/hero/small/153.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 31472 | In use
public/assets/hero/small/154.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 31614 | In use
public/assets/hero/small/156.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 31948 | In use
public/assets/hero/small/157.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 31828 | In use
public/assets/hero/small/158.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 31990 | In use
public/assets/hero/small/159.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 31908 | In use
public/assets/hero/small/161.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 31908 | In use
public/assets/hero/small/162.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 31976 | In use
public/assets/hero/small/163.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 32110 | In use
public/assets/hero/small/164.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 32138 | In use
public/assets/hero/small/166.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 32100 | In use
public/assets/hero/small/167.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 32192 | In use
public/assets/hero/small/168.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 32286 | In use
public/assets/hero/small/169.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 32300 | In use
public/assets/hero/small/171.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 32474 | In use
public/assets/hero/small/172.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 32210 | In use
public/assets/hero/small/173.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 32510 | In use
public/assets/hero/small/174.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 32468 | In use
public/assets/hero/small/176.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 32622 | In use
public/assets/hero/small/177.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 32548 | In use
public/assets/hero/small/178.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 32700 | In use
public/assets/hero/small/179.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 32658 | In use
public/assets/hero/small/181.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 32846 | In use
public/assets/hero/small/182.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 32960 | In use
public/assets/hero/small/183.webp | User JPEG • focal crop and WebP | 912 × 810 | webp | no | 32958 | In use
public/assets/hero/small/castle.webp | User JPEG • frame 183, scripted matte and fill | 912 × 810 | webp | yes | 75544 | In use
public/assets/hero/small/moon.webp | User JPEG • frame 183, scripted matte and fill | 912 × 810 | webp | yes | 15450 | In use
public/assets/hero/small/plate.webp | User JPEG • frame 183, scripted matte and fill | 912 × 810 | webp | no | 20588 | In use
public/assets/typography/archives.webp | Original • Pillow render | 1560 × 127 | webp | yes | 53884 | In use
public/assets/typography/faq.webp | Original • Pillow render | 1560 × 425 | webp | yes | 105460 | In use
public/assets/typography/hall.webp | Image generation • Sharp WebP | 1560 × 408 | webp | yes | 93706 | In use
public/assets/typography/innofusion.webp | Figma • Sharp WebP or exported SVG | 866 × 288 | webp | yes | 61842 | In use
public/assets/typography/map.webp | Original • Pillow render | 1560 × 389 | webp | yes | 110698 | Illustrative, verify campus
public/assets/typography/rewards.webp | Original • Pillow render | 1465 × 448 | webp | yes | 55904 | In use
public/assets/typography/timeline.webp | Original • Pillow render | 1560 × 406 | webp | yes | 75104 | In use
public/assets/typography/tracks.webp | Original • Pillow render | 1560 × 397 | webp | yes | 96776 | In use
originals/archives-master.png | Original • Cormorant Garamond rendering | 2741 × 224 | png | yes | 55188 | Design source
originals/cormorant.ttf | Google Fonts / Fontsource • OFL | — | ttf | — | 1195560 | Design source
originals/faq-master.png | Original • Cormorant Garamond rendering | 1646 × 448 | png | yes | 82524 | Design source
originals/hall-master.png | Original • Cormorant Garamond rendering | 1711 × 448 | png | yes | 66401 | Design source
originals/hall.png | Image generation • empty Hall | 1672 × 941 | png | no | 2186757 | Design source
originals/imgAgedParchmentRaggedEdgesAndCentralFold.png | Figma • individual export | 1376 × 768 | png | yes | 1325384 | Design source
originals/imgAncientSpellbookLeatherAndGold.png | Figma • individual export | 1024 × 1024 | png | yes | 676440 | Design source
originals/imgArtifactStudy.png | Figma • individual export | 1264 × 848 | png | no | 111576 | Design source
originals/imgArtifactStudy1.png | Figma • individual export | 1264 × 848 | png | no | 72636 | Design source
originals/imgArtifactStudy2.png | Figma • individual export | 1264 × 848 | png | no | 93370 | Design source
originals/imgArtifactStudy3.png | Figma • individual export | 1264 × 848 | png | no | 80710 | Design source
originals/imgArtifactStudy4.png | Figma • individual export | 1264 × 848 | png | no | 121283 | Design source
originals/imgArtifactStudy5.png | Figma • individual export | 1264 × 848 | png | no | 77821 | Design source
originals/imgCastleAndValleyOriginalComposition1.png | Figma • individual export | 1186 × 662 | png | no | 94016 | Design source
originals/imgCinematicArtifact.png | Figma • individual export | 1024 × 1024 | png | no | 118669 | Design source
originals/imgCinematicArtifact1.png | Figma • individual export | 1024 × 1024 | png | no | 60067 | Design source
originals/imgCinematicArtifact2.png | Figma • individual export | 1024 × 1024 | png | no | 79025 | Design source
originals/imgDiscordOutlineIcon.svg | Figma • individual export | 22 × 22 | svg | yes | 1232 | Design source
originals/imgEnchantedArtifact.png | Figma • individual export | 1024 × 1024 | png | no | 123319 | Design source
originals/imgEnchantedArtifact1.png | Figma • individual export | 1024 × 1024 | png | no | 143694 | Design source
originals/imgEnchantedArtifact1Closed.png | Figma • individual export | 1024 × 1024 | png | no | 188505 | Design source
originals/imgEnchantedArtifact2.png | Figma • individual export | 1024 × 1024 | png | no | 108826 | Design source
originals/imgEnchantedArtifact2Closed.png | Figma • individual export | 1024 × 1024 | png | no | 144346 | Design source
originals/imgEnchantedArtifactClosed.png | Figma • individual export | 1024 × 1024 | png | no | 163478 | Design source
originals/imgEnchantedBookMoonlitHall.png | Figma • individual export | 1264 × 848 | png | no | 79777 | Design source
originals/imgEventTitleGoldArtwork.png | Figma • individual export | 866 × 288 | png | yes | 160964 | Design source
originals/imgFacebookOutlineIcon.svg | Figma • individual export | 22 × 22 | svg | yes | 747 | Design source
originals/imgFloatingGoldenQuill.png | Figma • individual export | 1376 × 768 | png | yes | 471165 | Design source
originals/imgGreatHallNocturne.png | Figma • individual export | 1584 × 672 | png | no | 42831 | Design source
originals/imgInstagramOutlineIcon.svg | Figma • individual export | 22 × 22 | svg | yes | 1184 | Design source
originals/imgLeftWoodenRollerAndCurledPaper.png | Figma • individual export | 768 × 1376 | png | yes | 309278 | Design source
originals/imgLinkedInOutlineIcon.svg | Figma • individual export | 22 × 22 | svg | yes | 779 | Design source
originals/imgNightSkySuppliedReference.png | Figma • individual export | 1679 × 937 | png | no | 78936 | Design source
originals/imgTwitterXOutlineIcon.svg | Figma • individual export | 22 × 22 | svg | yes | 416 | Design source
originals/map-master.png | Original • Cormorant Garamond rendering | 1795 × 448 | png | yes | 87787 | Design source
originals/rewards-master.png | Original • Cormorant Garamond rendering | 1465 × 448 | png | yes | 84603 | Design source
originals/timeline-master.png | Original • Cormorant Garamond rendering | 1720 × 448 | png | yes | 60546 | Design source
originals/tracks-master.png | Original • Cormorant Garamond rendering | 1761 × 448 | png | yes | 84297 | Design source
src/app/icon.svg | Original • decorative sparkle | 48 × 48 | svg | yes | 198 | Temporary
