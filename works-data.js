/* =========================================================
   전체 작업 목록 — Archive(전체 보기)와 Graphic 화면이 이 목록을 써요.

   카테고리: Fashion · 3D · Product · Graphic
   - Fashion 작업은 fashion-data.js 의 목록을 그대로 가져와요.
   - 3D(object 목록) / Product(product 목록) / Graphic 작업은 아래에서 수정하세요.
   - product: Product 화면 가운데에 뜨는 건 누끼 이미지예요. cutouts: ['images/product/...png'] 에 배경 없는 PNG 를 적어요.
     cutouts 가 없으면 images 의 사진을 대신 써요.
   - hidden: true 를 적으면 그 작품은 사이트 어디에도 안 보여요(지우면 다시 보여요).
   - product 의 size: .7 처럼 적으면 Product 화면 가운데 사진이 그만큼 작게 떠요(1 = 기본).
   - product 의 kind 는 Product 화면 위쪽 분류 버튼이에요(Living · Stationery · Accessories). 새 이름을 적으면 버튼이 자동으로 생겨요.
   - type 은 작업 종류(예: 3D, Metal Craft, Product, Poster …)예요.
   - posters: Graphic 메인 화면에 뜨는 포스터(디자인 원본)만 적어요. 연출컷·상세컷은 images 에만 두세요.
     posters 가 비어 있는 작업은 Graphic 메인 화면에 나오지 않아요.
   - images 에 경로를 적으면 실제 이미지가 쓰이고,
     비워두면('') 회색 임시 이미지가 표시됩니다.
   ========================================================= */
// the 3D page's strip opens in this order (by model file name); every other model follows in its usual order
window.STRIP_ORDER_3D = ['vase', 'ear-cuff', 'alien-case-airpods-max', 'bone-case-airpods-pro', 'bone-case-lighter', 'bone-case-16pro'];

window.OTHER_WORKS = {
  // Living Design — "Reconstructing fear into techwear." (3D / resin, June 2025)
  object: [
    // Living Design (Sungshin Univ., June 2025) — "Reconstructing fear into techwear." Texts and images from the portfolio PDF.
    { title: 'Reconstructing Fear', type: '3D · Resin', year: '2025', in3D: false,   // not in the 3D page strip (the vase leads it)
      desc: 'A living-design project, "Reconstructing fear into techwear." The fear in the film Alien is not just a parasite but the fear of what we cannot know — like the future, unseen one step ahead. Instead of avoiding it, the alien’s design is taken apart and rebuilt into objects you carry every day, so the fear becomes something you can hold. Sketched, modelled to the millimetre in Rhino and ZBrush to fit real devices, printed in resin, filled and hand-sanded, then lit and photographed.',
      images: ['images/object/reconstructing-fear/01.jpg', 'images/object/reconstructing-fear/02.jpg'] },
    { title: 'Bone Case — Phone', type: '3D · Phone Case', year: '2025',
      render: 'images/object/renders/vase.jpg',   // Archive: the 3D model as it shows on the 3D page
      desc: 'The organic bone structure seen in the alien, turned into a phone case. The motif is hard bone, but because a phone lives in the hand, the form is finished in soft, organic curves. Phone model in 3D: “iPhone 16 Pro White Titanium” by EV_car2013 (Sketchfab), CC BY 4.0.',
      images: ['images/object/bone-case-phone/03-vase.jpg'],   // the vase alone, cut from 03 (the vase with the AirPods case, which stays on the AirPods page); the phone case sketch/model (01, 02) taken off
      // 3D: vase + flower + stamen from "화병 작업 stl" (Metal Living Design, 2025-1), simplified to a 5 MB .glb
      // 2nd slot: "귀여운 16pro" (iPhone 16 Pro bone case, big cute bones), simplified to 160k triangles, with a textured
      // iPhone 16 Pro inside (sketchfab.com/3d-models/iphone-16-pro-white-titanium-d4f1ae79c6344e97855b5bd3893b2b12, CC BY 4.0)
      turn: -90,   // the 3D view starts on the vase's side, its best view
      pour: { mouth: [12.8, 0.5, -4.2], r: 4.6 },   // the vase's mouth (model units): the 3D view can water it
      models: ['models/object/vase.glb', 'models/object/bone-case-16pro-back.glb'],
      sizes: [1.3, 1] },   // the vase is a big object in real life: shown bigger than the phone
    { title: 'Bone Case — Lighter', type: '3D · Lighter Case', year: '2025', size: .7,   // 3D shown at 70% so it reads about as big as the vase
      render: 'images/object/renders/bone-case-lighter-front.jpg',   // Archive: the 3D model as it shows on the 3D page
      desc: 'The same alien bone structure applied to a lighter case. To keep it light, the inside is hollowed out while the outer form stays intact. Sketch and model.',
      images: ['images/object/bone-case-lighter/01.jpg', 'images/object/bone-case-lighter/02.jpg'],
      // 3D: "라이터 케이스.obj" (ZBrush, June 2025), 150k triangles / 3.6 MB
      flame: [-3.0, 7.97, -4.2],   // the lighter's nozzle (model units): the 3D view can light it
      models: ['models/object/bone-case-lighter-front.glb'] },
    { title: 'Bone Case — Lighter (First Design)', type: '3D · Lighter Case', year: '2025', size: .7,
      render: 'images/object/renders/bone-case-lighter-first.jpg',   // Archive: the 3D model as it shows on the 3D page
      desc: 'An earlier take on the lighter case — the alien’s vertebrae climbing one side of the lighter.',
      images: [],
      // 3D: "_2550049_Lighter1_4.stl" (ZBrush), 11M triangles simplified to 150k, its pieces as they are in the file
      turn: 180,   // the 3D view starts on the lighter's front
      flame: [0.0514, 0.3358, 0.0384],   // the lighter's nozzle (model units): the 3D view can light it
      models: ['models/object/bone-case-lighter-first.glb'] },
    { title: 'Bone Case — AirPods', type: '3D · AirPods Case', year: '2025',
      render: 'images/object/renders/bone-case-airpods-pro-belts.jpg',   // Archive: the 3D model as it shows on the 3D page
      desc: 'The alien’s figure is close to human but subtly foreign — the uncanny valley. A human spine is taken apart and recombined so that the familiar and the unsettling sit together in one AirPods case. Sketch and model. AirPods Pro model in 3D: “Air Pods Pro” by bashoot (Sketchfab), CC BY 4.0.',
      images: ['images/object/bone-case-airpods/01.jpg', 'images/object/bone-case-airpods/02.jpg', 'images/object/bone-case-airpods/03-airpods.jpg'],   // 03: the AirPods case alone, cut from the spread it shared with the vase
      // AirPods Pro inside: "Air Pods Pro" by bashoot (sketchfab.com/3d-models/air-pods-pro-40b434f607e24f52925dc27877751f1a, CC BY 4.0) — lid closed onto the case, earbuds seated
      // 3D: "에어팟 프로 상.obj" + "에어팟 프로 하.obj" (ZBrush, lid and body of the AirPods Pro case, shared coordinates), 180k triangles, closed onto one AirPods Pro charging case (60.6 × 45.2 × 21.7 mm, lid and body as one), standing upright
      models: ['models/object/bone-case-airpods-pro-belts.glb'], lid: { hinge: [0, 28.15, -22.4], deg: 100 } },
    { title: 'Alien Case — AirPods Max', type: '3D · Headphone Case', year: '2025',
      render: 'images/object/renders/alien-case-airpods-max-worn.jpg',   // Archive: the 3D model as it shows on the 3D page
      desc: 'An AirPods Max case built on the alien’s spine, holding function and form together. The body’s structure is exaggerated so it looks like a creature living on the device — a familiar yet strange form that blurs the line between the body and the object and gives a lifeless thing an organic life. Resin, finished by hand.',
      images: ['01', '02', '03'].map(n => `images/object/alien-airpods-max/${n}.jpg`),
      // 3D: "airpod max 최종버전.obj" (ZBrush, the finished case), 180k triangles, on the AirPods Max
      turn: 90,   // the 3D view starts on its side: the arch of the band with both cups, instead of straight at one cup
      caseDir: [0, 1, 0],   // the case slips on from below: on "Case only" the headphones lift out upward, the case staying below
      models: ['models/object/alien-case-airpods-max-worn.glb'], size: 1.3 },   // big headphones: shown bigger
    { title: 'Ear Cuff', type: '3D · Ear Cuff', year: '2025',
      render: 'images/object/renders/ear-cuff.jpg',   // Archive: the 3D model as it shows on the 3D page
      desc: 'An ear cuff sculpted in ZBrush — the same organic bone language, wrapped around the curve of the ear.',
      images: [],
      // 3D: "이어커프 디자인.stl" (ZBrush), 20M triangles simplified to 200k
      turn: 90,   // the 3D view starts on the outside of the ear, the cuff on its rim
      models: ['models/object/ear-cuff.glb'],
      // the cuff: the bone links of the spine on the rim of the ear are the moving part — eight links on pins, their
      // centres all in one plane (x ≈ 4.5, the side of the ear). Everything else is solid silver and stays: the pieces at the
      // top, the bead line that sits on the ear, the hook behind it and the big piece at the lobe. Each spine link: [the
      // joint where it meets the link above, its own centre] in model units; "Move it" makes each link stir a little on its
      // joint, softly, on one axis (hinge: across that plane) and one way only, a slow ripple running down the spine
      bones: {
        stay: [
          // the top pieces the spine hangs from
          [4.32, 34.75, -1.35], [6.83, 34.97, -6.65], [11.61, 30.80, -0.48],
          // the bead line that sits on the ear
          [12.10, 29.14, -0.02], [12.22, 26.93, 0.24], [12.51, 26.18, 2.11], [13.00, 24.72, 2.71], [13.12, 23.41, 3.06], [12.99, 21.51, 3.29],
          [13.08, 19.89, 3.46], [13.19, 17.94, 3.61], [13.07, 16.28, 3.60], [13.24, 15.10, 3.28], [13.18, 14.15, 2.61], [12.86, 12.79, 2.64],
          [12.33, 11.09, 2.70], [11.06, 8.93, 2.39], [9.87, 7.11, 1.94], [9.47, 5.71, 1.54], [9.30, 4.63, 0.85],
          // the hook behind the ear
          [0.98, 33.74, -11.65], [0.14, 29.95, -12.65], [-0.62, 26.25, -12.23], [-0.55, 23.37, -11.56], [0.07, 22.23, -11.04],
          [0.92, 20.67, -10.03], [1.94, 19.53, -8.73], [2.94, 18.27, -7.01], [3.56, 17.87, -5.94], [4.65, 18.27, -3.78],
          [5.89, 19.92, -2.14], [6.59, 21.24, -1.29], [6.74, 22.15, -0.40], [6.65, 23.10, 0.30],
          ],
        // the tail: the big curved piece at the lobe the spine ends in — on "Move it" it lifts about 30° on its joint at the
        // top (where it meets the last spine link) and lowers back, slowly, again and again
        tail: { joint: [3.52, 0.17, 2.33], centre: [4.52, -9.55, 4.62], deg: -30 },
        hinge: [1, 0, 0],   // the axis every spine joint turns on (a positive turn bends it in toward the ear)
        chains: [
          [[[4.63, 35.94, 1.05], [4.62, 35.20, 2.92]], [[4.30, 34.57, 3.63], [4.94, 31.93, 4.47]], [[4.46, 31.33, 6.88], [4.53, 29.42, 7.30]],
           [[3.22, 28.14, 7.11], [4.63, 24.81, 8.87]], [[4.62, 23.40, 10.62], [4.69, 21.35, 10.71]], [[4.22, 20.15, 10.40], [4.62, 16.30, 10.57]],
           [[4.10, 12.63, 6.44], [4.23, 7.84, 8.62]], [[7.49, 5.63, 5.30], [4.00, 1.98, 5.58]]],
        ] } },
    { title: 'Ornament Tree', type: '3D · Ornament', year: '2025',
      render: 'images/object/renders/ornament-tree-whitegold.jpg',   // Archive: the 3D model as it shows on the 3D page
      desc: 'A flat-pack Christmas tree in deep red, slotted together from wavy panels on a black flower-shaped base — hung with hand-beaded hearts, crosses and baubles in crystal, pearl and gold. The domed cap with a ring that finishes each ornament is modelled in 3D, its surface carved with scrolling ornament.',
      images: ['02', '01'].map(n => `images/product/ornament-tree/${n}.jpg`),
      // 3D: "tree final product for video.obj" (Rhino, the whole tree), full 220k triangles, smooth with sharp edges kept, painted like the real tree (deep red panels, black base); the hearts redesigned as nine ornaments (ruby bauble, emerald crystal, pearl egg, sapphire drop, gold star, amethyst dome, teal top, onyx planet, rose-gold heart);
      // 2nd slot: "돔 고리 디자인.obj" (the ring-topped dome cap at the end of the ornaments), 53M triangles simplified; the ring (sliced, broken in the source) rebuilt as a smooth ring of the same size, with a small smooth collar where each foot meets the cap; turned so the ring faces front
      models: ['models/object/ornament-tree-whitegold.glb', 'models/object/ornament-dome-ball.glb'],
      // on "Take apart": each black leg panel stays joined to the two red panels in its plane (one panel in the real piece)
      // take apart: six half-panels (each red half with the half of the black leg under it) slide out from the centre line where they slot together; the round shelves stay put
      kitJoin: [['00', '06'], ['01', '21'], ['02', '07'], ['03', '22'], ['04', '23'], ['05', '08']], kitStay: ['09', '10', '11'] },
    { title: 'Curve Chair', type: 'Furniture · Chair', year: '2022',
      render: 'images/object/renders/tube-chair.jpg',   // Archive: the 3D model as it shows on the 3D page
      desc: 'One bent iron tube draws the whole chair — a stepped backrest, a curl at the arm and a triangle at the foot — around a glossy black seat. Opaque acrylic and iron, 71 × 53 × 74 cm.',
      images: ['images/object/tube-chair/02.jpg'],
      view: [30, 20],   // the 3D view opens turned and looking down a little, so it reads as a chair at once   // one picture is enough: the chair whole, shown big
      // 3D: built from the drawing (side, front and top views, mm): one 22 mm tube — the stepped backrest, the arms, the S curl at
      // the front, the long diagonal to the back foot, the floor rails, the front legs and the seat rails — a bar across the floor
      // at the front and the glossy black acrylic seat (520 deep). 570 deep, 560 wide at the arms, 720 high, seat at 460.
      // Last in the 3D strip, after the dome
      turn: 40,   // the 3D view starts at three-quarters, like the photo, so the S curl and the long diagonal read
      models: ['models/object/tube-chair.glb'] },
    { title: 'Empty Container', type: 'Furniture · Side Table', year: '2022',
      render: 'images/object/renders/side-table.jpg',   // Archive: the 3D model as it shows on the 3D page
      desc: 'Two offset black tops held by a single bent tube — a leaning leg, a looping base and a short post stepping down between the tiers. Opaque acrylic and iron, made with iron banding, 30 × 24 × 30 cm.',
      images: ['01', '02', '03'].map(n => `images/object/side-table/${n}.jpg`),
      // 3D: rebuilt from the product photos (the bent black tube and the two black tops); last in the 3D strip, after the chair
      models: ['models/object/side-table.glb'] },
    { title: 'Fw2 Logo', type: '3D · Logo', year: '2024',
      desc: 'The FromW2 blackletter monogram — F, w and 2 stacked into one mark — rendered as a cut metal sign: dark brushed faces on polished silver edges.',
      images: ['images/object/fw2-logo/01.jpg'] },
  ],
  // Product — 2D cut-out photos (no 3D). Empty for now; add works like:
  // { title: "…", type: "…", year: "2025", desc: "…", images: ["images/product/…/01.jpg"], cutouts: ["images/product/…/cutout.png"] },
  product: [
    // Living — fabric posters first, then the blanket, paperweights and bead curtains, in colour order
    { title: 'Rose Juicy Fabric', kind: 'Living', type: 'Fabric · FromW2', year: '2024',
      desc: 'Big blush-pink roses on deep navy, printed on a large fabric and used as a tablecloth, throw and wall hanging.',
      images: ['images/product/rose-juicy-fabric/main.jpg', ...Array.from({ length: 5 }, (_, i) => `images/product/rose-juicy-fabric/${String(i + 1).padStart(2, '0')}.jpg`)],
      cutouts: ['images/product/rose-juicy-fabric/cover.jpg'] },
    { title: 'Pale Rose Fabric', kind: 'Living', type: 'Fabric · FromW2', year: '2024',
      desc: 'Pale roses in a misty grey-green garden, printed on a large fabric that drapes over sofas, chairs and desks.',
      images: ['images/product/pale-rose-fabric/main.jpg', ...Array.from({ length: 12 }, (_, i) => `images/product/pale-rose-fabric/${String(i + 1).padStart(2, '0')}.jpg`)],
      cutouts: ['images/product/pale-rose-fabric/cover.jpg'] },
    { title: 'Goldfish Fabric Poster', kind: 'Living', type: 'Fabric Poster · FromW2', year: '2024',
      desc: 'Fancy goldfish drifting past green water plants and rising bubbles, printed on a hanging fabric poster in two sizes — a large portrait and a small landscape.',
      images: ['images/product/goldfish-fabric/main.jpg', 'images/product/goldfish-fabric/small.jpg'],
      cutouts: ['images/product/goldfish-fabric/cover.jpg'] },
    { title: 'Aerial Aquarium Fabric', kind: 'Living', type: 'Fabric · FromW2', year: '2024',
      desc: '공중어항 — the phone-booth aquarium turned into a large fabric: fish drifting through glass, hung on windows and thrown over sofas.',
      images: ['images/product/aerial-aquarium-fabric/main.jpg', ...Array.from({ length: 10 }, (_, i) => `images/product/aerial-aquarium-fabric/${String(i + 1).padStart(2, '0')}.jpg`)],
      cutouts: ['images/product/aerial-aquarium-fabric/cover.jpg'] },
    { title: 'Daybreak & Sparkling Fabric Posters', kind: 'Living', type: 'Fabric Poster · FromW2', year: '2024',
      desc: 'Two fabric posters — Sparkling, sunlight glittering on dark water, and Daybreak, a pale lily glowing on black — hung around the home.',
      images: ['images/product/fabric-posters/main.jpg', ...Array.from({ length: 5 }, (_, i) => `images/product/fabric-posters/${String(i + 1).padStart(2, '0')}.jpg`)],
      cutouts: ['images/product/fabric-posters/cover.jpg'] },
    { title: 'Jellyfish Fabric Poster', kind: 'Living', type: 'Fabric Poster · FromW2', year: '2024',
      desc: 'Moon jellyfish glowing white and lilac in dark water, printed on a hanging fabric poster.',
      images: ['images/product/jellyfish-fabric/main.jpg'],
      cutouts: ['images/product/jellyfish-fabric/cover.jpg'] },
    { title: 'Rose Garden Blanket', kind: 'Living', type: 'Blanket · Packaging', year: '2025',
      desc: 'Pink roses blooming out of black, printed on a soft blanket and boxed in a white window case with a rose-printed sleeve.',
      // 01 = blanket cut-out (cover); then the boxed set and the print artwork
      images: ['01', '02', '03', '04', '05'].map(n => `images/product/rose-garden-blanket/${n}.jpg`),
      cutouts: ['images/product/rose-garden-blanket/cover.jpg'] },
    { title: 'Aquarium Paperweight', kind: 'Living', size: .5, type: 'Epoxy Paperweight · FromW2', year: '2024',
      desc: '어항 문진 — a dome paperweight holding a tiny aquarium of goldfish, rocks and water plants: "clean, clear".',
      images: ['01', '02', '03', '04', '05', '06', '07', '08'].map(n => `images/product/aquarium-paperweight/${n}.jpg`),
      cutouts: ['images/product/aquarium-paperweight/cover.jpg'] },
    { title: 'Wave Paperweight', kind: 'Living', size: .62, type: 'Acrylic Paperweight · FromW2', year: '2024',
      desc: '파도 문진 — a breaking wave sealed inside a clear acrylic block, set on books, magazines and desks.',
      images: Array.from({ length: 19 }, (_, i) => `images/product/wave-paperweight/${String(i + 1).padStart(2, '0')}.jpg`),
      cutouts: ['images/product/wave-paperweight/cover.jpg'] },
    { title: 'Pudding Bead Curtain — Blue', kind: 'Living', type: 'Bead Curtain · DIY Kit', year: '2025',
      desc: '푸딩 비즈발 — the blue pudding edition: a mint jelly bead curtain, its pixel bead pattern and a FromW2 make-it-yourself kit guide.',
      // 01–02 = cut-outs; 03–09 = styled / making shots; 10–11 = kit guide and bead pattern
      images: ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11'].map(n => `images/product/pudding-beads-blue/${n}.jpg`),
      cutouts: ['images/product/pudding-beads-blue/cover.jpg'] },
    { title: 'Melon Soda Bead Curtain', kind: 'Living', type: 'Bead Curtain · FromW2', year: '2024',
      desc: '메론소다 비즈발 — a green melon soda float with a cherry on top, beaded on sky blue and hung from a metal bar.',
      images: ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11'].map(n => `images/product/pudding-beads-melon/${n}.jpg`),
      cutouts: ['images/product/pudding-beads-melon/cover.jpg'] },
    { title: 'Pudding Bead Curtain — Yellow', kind: 'Living', type: 'Bead Curtain · FromW2', year: '2025',
      desc: '푸딩 비즈발 — a hanging bead curtain of a cherry-topped pudding with プリン spelled underneath, strung bead by bead on a metal bar.',
      // 01–02 = cut-outs (medium, mini); then styled shots
      images: ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12', '13', '14'].map(n => `images/product/pudding-beads-yellow/${n}.jpg`),
      cutouts: ['images/product/pudding-beads-yellow/cover.jpg'] },
    // Stationery — stickers and masking tapes, in colour order
    { title: 'Oriental Stickers', kind: 'Stationery', hidden: true,   // no white-background cut-out yet
      type: 'Sticker · FromW2', year: '2024',
      desc: '오리엔탈 스티커 — neon signs in hot pink and teal with Chinese characters, made as stickers for a black phone case with a bead strap.',
      images: Array.from({ length: 3 }, (_, i) => `images/product/oriental-stickers/${String(i + 1).padStart(2, '0')}.jpg`),
      cutouts: ['images/product/oriental-stickers/cover.jpg'] },
    { title: 'Chungking Express Stickers', kind: 'Stationery', type: 'Sticker · FromW2', year: '2024',
      desc: '중경삼림 스티커 — koi, lotus, a goldfish bowl and a tiny glowing screen, after the film Chungking Express, stuck on clocks, tables and an old green phone.',
      images: Array.from({ length: 13 }, (_, i) => `images/product/chungking-stickers/${String(i + 1).padStart(2, '0')}.jpg`),
      cutouts: ['images/product/chungking-stickers/cover.jpg'] },
    { title: 'Red Koi Stickers', kind: 'Stationery', type: 'Sticker · FromW2', year: '2025',
      desc: '레드 잉어 스티커 — red-and-white koi with sheer, flowing fins, cut as clear stickers that swim over whatever they are stuck on, shown here over the phone booth aquarium.',
      // 01 = on the phone booth background (cover); 02 = the sheet on its own
      images: ['01', '02'].map(n => `images/product/koi-stickers/${n}.jpg`),
      cutouts: ['images/product/koi-stickers/cover.jpg'] },
    { title: 'About Love, Happiness & Sadness', kind: 'Stationery', type: 'Masking Tape · FromW2', year: '2024',
      desc: '사랑에 관하여 · 행복에 관하여 · 슬픔에 관하여 — three masking tapes that spell out the words for one feeling each: red on white for love, red on black for happiness, white on blue for sadness.',
      // 01–16 love, 17–32 happiness, 33–46 sadness; 04 (the unrolled love tape) goes first as the cover shot
      images: ['04', ...Array.from({ length: 46 }, (_, i) => String(i + 1).padStart(2, '0')).filter(n => n !== '04')].map(n => `images/product/emotion-masking-tape/${n}.jpg`),
      cutouts: ['images/product/emotion-masking-tape/cover.jpg'] },
    { title: 'Betta Stickers', kind: 'Stationery', type: 'Sticker · FromW2', year: '2024',
      desc: '베타 스티커 — betta fish fins as translucent stickers in pastel, red, black and white, scattered over fridges, guitars and tables.',
      images: Array.from({ length: 25 }, (_, i) => `images/product/betta-stickers/${String(i + 1).padStart(2, '0')}.jpg`),
      cutouts: ['images/product/betta-stickers/cover.jpg'] },
    { title: 'Call Me Stickers', kind: 'Stationery', type: 'Sticker · FromW2', year: '2024',
      desc: '콜미 스티커 — old flip phones, pagers and cassettes in faded blue and purple, made into stickers and a clear phone case.',
      images: Array.from({ length: 3 }, (_, i) => `images/product/call-me-stickers/${String(i + 1).padStart(2, '0')}.jpg`),
      cutouts: ['images/product/call-me-stickers/cover.jpg'] },
    { title: 'Sea Creature Stickers', kind: 'Stationery', hidden: true,   // no white-background cut-out yet
      type: 'Sticker · FromW2', year: '2024',
      desc: '해양생물 — whales, sharks, rays and jellyfish in glowing blues on a clear sticker sheet.',
      images: Array.from({ length: 1 }, (_, i) => `images/product/sea-creature-stickers/${String(i + 1).padStart(2, '0')}.jpg`),
      cutouts: ['images/product/sea-creature-stickers/cover.jpg'] },
    { title: 'Jellyfish & Fish Masking Tape', kind: 'Stationery', type: 'Masking Tape · FromW2', year: '2024',
      desc: '해파리 마스킹 — glowing jellyfish drifting along a black tape, and a white tape of tropical fish and starfish.',
      images: Array.from({ length: 17 }, (_, i) => `images/product/sea-masking-tape/${String(i + 1).padStart(2, '0')}.jpg`),
      cutouts: ['images/product/sea-masking-tape/cover.jpg'] },
    { title: 'Cyberpunk Stickers', kind: 'Stationery', type: 'Sticker · FromW2', year: '2025',
      desc: '사이버 펑크 스티커 — chrome chains, a liquid-metal android, a chained head, a glass orb and a CD, made as glossy clear stickers and stuck on phone cases and an old payphone.',
      // 01 = sheet with backdrop (cover); 02 = clear sheet; 03 = on a phone case; 04–06 = on the payphone
      images: ['01', '02', '03', '04', '05', '06'].map(n => `images/product/cyberpunk-stickers/${n}.jpg`),
      cutouts: ['images/product/cyberpunk-stickers/cover.jpg'] },
    { title: 'Ink & Jade Koi Stickers', kind: 'Stationery', type: 'Sticker · FromW2', year: '2024',
      desc: '잉어 스티커 — koi in ink black, grey and jade, cut as clear stickers that swim across laptops, headphones, phone cases and lamps.',
      images: Array.from({ length: 39 }, (_, i) => `images/product/koi-stickers-ink/${String(i + 1).padStart(2, '0')}.jpg`),
      cutouts: ['images/product/koi-stickers-ink/04.jpg'] },   // the sheet over the phone booth aquarium (from its detail page)
    { title: 'White & Black Goldfish Stickers', kind: 'Stationery', type: 'Sticker · FromW2', year: '2024',
      desc: '화이트·블랙 피시 스티커 — fancy goldfish in pure white and deep black, as clear sticker strips scattered over laptops and phone cases.',
      images: Array.from({ length: 33 }, (_, i) => `images/product/goldfish-stickers/${String(i + 1).padStart(2, '0')}.jpg`),
      cutouts: ['images/product/goldfish-stickers/cover.jpg'] },
    { title: 'Rose Stickers', kind: 'Stationery', hidden: true,   // no white-background cut-out yet
      type: 'Sticker · FromW2', year: '2024',
      desc: '장미 스티커 — monochrome roses and bows, stuck on a white iPhone and a grey iPad.',
      images: Array.from({ length: 4 }, (_, i) => `images/product/rose-stickers/${String(i + 1).padStart(2, '0')}.jpg`),
      cutouts: ['images/product/rose-stickers/cover.jpg'] },
    { title: 'Odd Stickers', kind: 'Stationery', type: 'Sticker · FromW2', year: '2024',
      desc: '오드 스티커 — a phone, a heart, a revolver, dice and a red-nailed hand: an odd mix of objects in black, silver and blue.',
      images: Array.from({ length: 3 }, (_, i) => `images/product/odd-stickers/${String(i + 1).padStart(2, '0')}.jpg`),
      cutouts: ['images/product/odd-stickers/cover.jpg'] },
    // Accessories — lighters, cases, pouches and the umbrella, in colour order
    { title: 'Pieonam Lighter', kind: 'Accessories', size: .7, type: 'Lighter · FromW2', year: '2024',
      desc: '피어남 라이터 — blooming flowers in white on pastel lighters: grey, lilac, mint, lemon and peach.',
      images: Array.from({ length: 6 }, (_, i) => `images/product/pieonam-lighter/${String(i + 1).padStart(2, '0')}.jpg`),
      cutouts: ['images/product/pieonam-lighter/cover.jpg'] },
    { title: 'About Love Lighter', kind: 'Accessories', hidden: true,   // no white-background cut-out yet
      size: .7, type: 'Lighter · FromW2', year: '2024',
      desc: '사랑에 관하여 라이터 — the words of the About Love tape, printed on soft pink lighters.',
      images: Array.from({ length: 1 }, (_, i) => `images/product/about-love-lighter/${String(i + 1).padStart(2, '0')}.jpg`),
      cutouts: ['images/product/about-love-lighter/cover.jpg'] },
    { title: 'Ballet Shoe Cases', kind: 'Accessories', type: 'iPad & Phone Case · FromW2', year: '2024',
      desc: '발레슈 케이스 — satin pointe shoes and loose ribbons printed on a soft pink iPad folio tied with a real ribbon, and on clear phone cases in pink, black and silver.',
      images: Array.from({ length: 9 }, (_, i) => `images/product/ballet-ipad-case/${String(i + 1).padStart(2, '0')}.jpg`),
      cutouts: ['images/product/ballet-ipad-case/cover.jpg'] },
    { title: 'Rose iPad Case', kind: 'Accessories', hidden: true,   // no white-background cut-out yet
      type: 'iPad Case · FromW2', year: '2024',
      desc: 'Rose Juicy and Pale Rose prints carried onto iPad cases, used at the desk and on the go.',
      images: Array.from({ length: 8 }, (_, i) => `images/product/rose-ipad-case/${String(i + 1).padStart(2, '0')}.jpg`),
      cutouts: ['images/product/rose-ipad-case/cover.jpg'] },
    { title: 'Pale Rose Umbrella', kind: 'Accessories', type: 'Umbrella · Tote Bag · FromW2', year: '2024',
      desc: 'Pale roses on a dark garden, printed across an automatic folding umbrella with a matching sleeve and a black tote that carries it.',
      images: Array.from({ length: 17 }, (_, i) => `images/product/pale-rose-umbrella/${String(i + 1).padStart(2, '0')}.jpg`),
      cutouts: ['images/product/pale-rose-umbrella/cover.jpg'] },
    { title: 'Nakhwa Pouch', kind: 'Accessories', type: 'Pouch · FromW2', year: '2024',
      desc: '낙화 파우치 — falling white blossoms embroidered on a black padded pouch, with 落花 stitched in the corner.',
      images: Array.from({ length: 4 }, (_, i) => `images/product/nakhwa-pouch/${String(i + 1).padStart(2, '0')}.jpg`),
      cutouts: ['images/product/nakhwa-pouch/cover.jpg'] },
    { title: 'Knot Cushion Pouch', kind: 'Accessories', type: 'Pouch · FromW2', year: '2024',
      desc: '낫쿠션 파우치 — a black satin cushion pouch with ruffled edges and small bows, given with a ribbon charm.',
      images: Array.from({ length: 18 }, (_, i) => `images/product/knot-cushion-pouch/${String(i + 1).padStart(2, '0')}.jpg`),
      cutouts: ['images/product/knot-cushion-pouch/cover.jpg'] },
    { title: 'Wave iPad Case', kind: 'Accessories', type: 'iPad Case · FromW2', year: '2024',
      desc: '파도 시리즈 — black-and-white breaking waves on a folio iPad case, with a soft black lining and a pencil holder.',
      images: Array.from({ length: 19 }, (_, i) => `images/product/wave-ipad-case/${String(i + 1).padStart(2, '0')}.jpg`),
      cutouts: ['images/product/wave-ipad-case/cover.jpg'] },
    { title: 'Mir Lighter', kind: 'Accessories', size: .55, type: 'Lighter · FromW2', year: '2024',
      desc: '미르 라이터 — a silver dragon coiling over a black turbo lighter.',
      images: Array.from({ length: 12 }, (_, i) => `images/product/mir-lighter/${String(i + 1).padStart(2, '0')}.jpg`),
      cutouts: ['images/product/mir-lighter/cover.jpg'] },
    { title: 'Tattoo Lighter', kind: 'Accessories', size: .6, type: 'Lighter · FromW2', year: '2024',
      desc: '타투 라이터 — tribal butterfly tattoos in silver on black turbo lighters.',
      images: Array.from({ length: 10 }, (_, i) => `images/product/tattoo-lighter/${String(i + 1).padStart(2, '0')}.jpg`),
      cutouts: ['images/product/tattoo-lighter/cover.jpg'] },
    { title: 'Black Wave Umbrella', kind: 'Accessories', type: 'Umbrella · Tote Bag · FromW2', year: '2024',
      desc: '블랙 파도 — a white wave breaking on black, printed across an automatic folding umbrella and its tote, taken out to the sea.',
      images: Array.from({ length: 9 }, (_, i) => `images/product/black-wave-umbrella/${String(i + 1).padStart(2, '0')}.jpg`),
      cutouts: ['images/product/black-wave-umbrella/cover.jpg'] },
    { title: 'Basalt Umbrella', kind: 'Accessories', type: 'Umbrella · Tote Bag', year: '2025',
      desc: '현무암 우산 — waves crashing on black basalt rock, printed across an automatic folding umbrella, with a matching sleeve and a tote bag that carries it.',
      // 01 = front shot (cover, and the cut-out in the middle of the Product page); then open → details → folded → set
      images: Array.from({ length: 19 }, (_, i) => `images/product/basalt-umbrella/${String(i + 1).padStart(2, '0')}.jpg`),
      cutouts: ['images/product/basalt-umbrella/cover.jpg'] },
    /* ornaments & jewellery — hidden for now
    { title: 'Ornament Tree', kind: 'Living', type: 'Display · Ornaments', year: '2025',
      desc: 'A flat-pack Christmas tree in deep red, slotted together from wavy panels on a black flower-shaped base — hung with hand-beaded hearts, crosses and baubles in crystal, pearl and gold.',
      // 01 = the whole tree (cover); 02 = close-up of the ornaments
      images: ['02', '01'].map(n => `images/product/ornament-tree/${n}.jpg`),
      cutouts: ['images/product/ornament-tree/cover.jpg'] },
    { title: 'Spine Bracelet', kind: 'Accessories', type: 'Metal · Bracelet', year: '2025',
      desc: 'A gold bracelet cast as a coiled spine — the same bone language as the Alien cases, closed into a ring around the wrist.',
      images: ['images/product/spine-bracelet/01.jpg'],
      cutouts: ['images/product/spine-bracelet/cover.jpg'] },
    (hidden for now — remove the comment marks to show them again) */
  ],
  graphic: [
    { title: 'Love Is True Pop-up', type: 'Pop-up Poster', year: '2026',
      desc: 'Poster for the Love Is True disco pop-up in Itaewon, Seoul — a pink CD, scattered stars and chrome script over a flash-lit snapshot, with "love · is · true" tagged across the photo like labels.',
      images: ['images/graphic/love-is-true/01.jpg'],
      posters: ['images/graphic/love-is-true/01.jpg'] },
    // FromW2 — goods & graphics
    { title: '2025 Wall Calendar', type: 'Poster Calendar', year: '2025',
      desc: 'A 2025 poster calendar in two editions, Columbine and Iris — flowers floating on black, styled into everyday spaces.',
      images: ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10'].map(n => `images/graphic/wall-calendar/${n}.jpg`),
      // posters = the calendars cropped to the print itself (no white margin / caption) so they fill their card
      // + 06 (landscape: the calendar laid on a café table) so the strip mixes wide cards in with the tall ones
      posters: ['images/graphic/wall-calendar/poster-09.jpg', 'images/graphic/wall-calendar/06.jpg'] },
    { title: 'Phone Booth Aquarium', type: 'Poster · Phone Case', year: '2025',
      desc: '"From W2 sells fantasy" — goldfish drifting through an old phone booth, made into a poster, phone cases and AirPods cases.',
      images: ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12', '13', '14'].map(n => `images/graphic/phone-booth/${n}.jpg`),
      posters: ['images/graphic/phone-booth/poster-01.jpg'] },   // one card (its wide shot stays in the detail page) — keeps wide and tall cards even, so no two wide cards ever meet
    { title: 'Columbine', type: 'Phone Case', year: '2025',
      desc: 'A blue columbine on glossy black, carried over from the calendar onto phone cases.',
      images: ['01', '02', '03', '04', '05'].map(n => `images/graphic/columbine/${n}.jpg`) },
    { title: '2025 Desk Calendar', type: 'Desk Calendar', year: '2025',
      desc: 'A twelve-month desk calendar with bold red month numerals on soft cream paper.',
      // 06 = the December page cropped from the 12-month sheet (05) — the cover
      images: ['04', '01', '02', '03', '05'].map(n => `images/graphic/desk-calendar/${n}.jpg`),
      posters: ['images/graphic/desk-calendar/04.jpg'] },
    { title: '2025 Annual Planner', type: 'Wall Planner', year: '2025',
      desc: '年間計劃 — a one-sheet year planner for FromW2: twelve months in sky blue, weekends in pink, holidays starred, with room for the year\'s goals.',
      images: ['images/graphic/annual-planner/01.jpg'],
      posters: ['images/graphic/annual-planner/01.jpg'] },
    { title: 'CIRCULATION', type: 'Exhibition Poster', year: '2022',
      desc: 'Poster and catalogue cover for CIRCULATION (순환), the 30th graduation exhibition of SSWU Fashion Industry — light refracting over fabric, with the title rolling across the sheet like a loop that keeps returning. Gaon Gallery, June 16–19, 2022. Also shown: two earlier poster drafts — the title coiling through the dark, and a light, airy version ringed by an orbit.',
      // 01 = exhibition poster (cover); 02 = the catalogue cover; 03, 04 = poster drafts 2 and 3
      images: ['images/graphic/circulation/01.jpg', 'images/graphic/circulation/02.jpg', 'images/graphic/circulation/03.jpg', 'images/graphic/circulation/04.jpg'],
      posters: ['images/graphic/circulation/01.jpg'] },
    { title: 'Piece of Cake', type: 'Exhibition Poster', year: '2025',
      desc: 'Graduation exhibition poster, feed and sticker design — 24 works gathering into one cake.',
      // 01 = poster (original file); 04–05 = feed graphics; 02–03 = the Instagram feed grids (cut from screenshots, white made transparent)
      images: ['01.jpg', '04.jpg', '05.jpg', '02.png', '03.png'].map(f => `images/graphic/piece-of-cake/${f}`),
      posters: ['images/graphic/piece-of-cake/poster-wide2.jpg'] },   // one wide card: the poster between the two feed graphics; clicking opens all 5
    // phone case posters (Love glass bumper, flower epoxy, retro epoxy, Ftendo) — one work; the Graphic main page
    // shows one card (Love Beta); clicking it opens all of them — retro epoxy "Wish", flower epoxy, Ftendo — in the detail page
    { title: 'Phone Case Posters', type: 'Poster · Phone Case · FromW2', year: '2024',
      desc: 'FromW2 posters for its phone cases — the Love glass bumpers (a betta, goldfish and a green tank sealed into the case), flower epoxy cases (orchid, cherry blossom, narcissus, lily), retro epoxy cases shaped like an old flip phone, and the Ftendo Jelhard case for the Z Flip.',
      images: [
        ...['01', '02', '03'].map(n => `images/graphic/love-bumper/${n}.jpg`),
        ...['01', '02', '03', '04'].map(n => `images/graphic/retro-epoxy-case/${n}.jpg`),
        ...['01', '02', '03', '04'].map(n => `images/graphic/flower-epoxy-case/${n}.jpg`),
        ...['01', '02', '03', '04'].map(n => `images/graphic/ftendo-case/${n}.jpg`),
      ],
      posters: ['images/graphic/love-bumper/01.jpg'] },
    { title: 'October Wallpapers — Dessert', type: 'Phone Wallpaper', year: '2024',
      desc: '10월 배경화면 — jellies, pudding and soda floats on soft pastel backgrounds, made as free phone wallpapers.',
      images: ['01', '02', '03', '04', '05'].map(n => `images/graphic/wallpaper-dessert/${n}.jpg`),
      posters: ['images/graphic/wallpaper-dessert/poster-wide2.jpg'] },   // one wide card: 01–03 overlapping at staggered heights; clicking opens all 5
    { title: 'October Wallpapers — Sea', type: 'Phone Wallpaper', year: '2024',
      desc: '10월 배경화면 — free phone wallpapers of jellyfish, goldfish, waves and sky reflected on still water. "Be the sea for me."',
      images: Array.from({ length: 12 }, (_, i) => `images/graphic/wallpaper-sea/${String(i + 1).padStart(2, '0')}.jpg`),
      posters: ['images/graphic/wallpaper-sea/poster-wide2.jpg'] },   // one wide card: 01, 03, 04, 11 overlapping at staggered heights; clicking opens all 12
    { title: 'Mutant Collection', type: 'Poster · FromW2', year: '2021',
      desc: '突然變異 — a FromW2 poster for the Mutant Collection, January 2021: an inverted blue rose and pale butterflies with a short manifesto — "Don\'t be afraid to be different from others."',
      images: ['images/graphic/mutant-collection/01.jpg'],
      posters: ['images/graphic/mutant-collection/01.jpg'] },
    // FromW2 — the techwear brand run by the designer (portfolio pages: brand, celebrities, collaboration, followers, Instagram, sales)
    { title: 'FromW2', type: 'Brand · Operation', year: '2020',
      desc: 'FromW2 is the techwear brand I run — from the blackletter Fw2 monogram and product design to shoots and selling. The brand has been worn by K-pop artists and celebrities, collaborated with It\'s Skin, built its following on Instagram and sells through ABLY, ZIGZAG and 29CM.',
      images: ['01', '02', '03', '04', '05', '06', '07'].map(n => `images/graphic/fromw2/${n}.jpg`) },
  ],
};
// works marked hidden: true are left out everywhere (Product page, detail pages, Archive) until the mark is removed
for (const k of Object.keys(window.OTHER_WORKS)) window.OTHER_WORKS[k] = window.OTHER_WORKS[k].filter(w => !w.hidden);

window.WorksData = (() => {
  const CATEGORY_NAMES = { fashion: 'Fashion', object: '3D', product: 'Product', graphic: 'Graphic' };
  const pad = n => String(n).padStart(2, '0');

  // where each work opens
  const detailUrl = (cat, n) => {
    if (cat === 'fashion') return `fashion-detail.html?project=${pad(n)}`;
    if (cat === 'object') return `portfolio_with_detail_pages/project-detail.html?project=${pad(n)}`;
    if (cat === 'product') return `portfolio_with_detail_pages/project-detail.html?project=${pad(n)}&category=product`;
    return `project-detail.html?project=${pad(n)}&category=${cat}`;
  };

  // grey stand-in images with a simple form per category
  const ARS = [[4, 5], [1, 1], [3, 4], [4, 5], [3, 2]];
  function placeholder(cat, p, i, type) {
    const [aw, ah] = cat === 'graphic' ? [[3, 4], [1, 1.414], [4, 5]][(p + i) % 3] : ARS[(p + i) % ARS.length];
    const h = 400, w = Math.round(h * aw / ah);
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d');
    const tone = 214 + (p * 9 + i * 7) % 30;
    g.fillStyle = `rgb(${tone},${tone},${tone})`; g.fillRect(0, 0, w, h);
    if (cat === 'graphic') {                      // a poster-like layout
      g.fillStyle = '#050505';
      g.font = `${Math.round(h * .11)}px Arial, Helvetica, sans-serif`;
      g.fillText(String.fromCharCode(65 + p), w * .08, h * .2);
      g.fillRect(w * .08, h * .62, w * .84, 2);
      g.font = `${Math.round(h * .025)}px Arial, Helvetica, sans-serif`;
      g.fillText(type || 'Graphic', w * .08, h * .68);
      g.fillStyle = 'rgba(0,0,0,.12)';
      g.fillRect(w * .5, h * .25, w * .42, h * .3);
      return { url: c.toDataURL('image/jpeg', .82), ar: aw / ah };
    }
    const cx = w * (.42 + (i % 3) * .08), cy = h * .5, r = Math.min(w, h) * (.18 + (p % 3) * .04);
    g.fillStyle = 'rgba(0,0,0,.08)';
    g.beginPath(); g.ellipse(cx + r * .2, cy + r * 1.08, r * 1.1, r * .2, 0, 0, Math.PI * 2); g.fill();
    const sh = g.createRadialGradient(cx - r * .35, cy - r * .4, r * .08, cx, cy, r * 1.15);
    sh.addColorStop(0, '#fafafa'); sh.addColorStop(.55, '#bababa'); sh.addColorStop(1, '#616161');
    g.fillStyle = sh; g.beginPath();
    if (type === 'Metal Craft') { g.arc(cx, cy, r, 0, Math.PI * 2); g.arc(cx, cy, r * .55, 0, Math.PI * 2, true); }
    else if (type === 'Product') { g.roundRect ? g.roundRect(cx - r, cy - r, r * 2, r * 2, r * .3) : g.rect(cx - r, cy - r, r * 2, r * 2); }
    else g.arc(cx, cy, r, 0, Math.PI * 2);
    g.fill('evenodd');
    return { url: c.toDataURL('image/jpeg', .82), ar: aw / ah };
  }
  function loadImage(src, fallback) {
    return new Promise(res => {
      if (!src) return res(fallback());
      const im = new Image();
      im.onload = () => res({ url: im.src, ar: im.naturalWidth / im.naturalHeight || .8 });
      im.onerror = () => res(fallback());
      im.src = src;
    });
  }

  // Archive only needs a small copy of the first two photos of each work: images/thumbs/… (480px)
  // mirrors images/… — if a thumb is missing, the full photo is used instead.
  const thumbOf = src => src && src.startsWith('images/') ? 'images/thumbs/' + src.slice(7).replace(/\.png$/i, '.jpg') : '';
  const loadThumb = (src, fallback) => loadImage(thumbOf(src), () => null).then(r => r || loadImage(src, fallback));

  /* every work as { category, categoryName, title, year, info, url, images:[{url,ar}] } (at most 2 images each) */
  async function loadAll() {
    const rows = [];
    if (window.FASHION_WORKS) {
      // images that share a group become one project row
      const groups = new Map();
      window.FASHION_WORKS.forEach((w, k) => {
        const key = w.group || w.title;
        if (!groups.has(key)) groups.set(key, {
          row: { category: 'fashion', categoryName: 'Fashion', title: key, year: w.year, info: w.info,
                 url: detailUrl('fashion', +w.project || k + 1), images: [], all: [] },
          srcs: [],
        });
        groups.get(key).srcs.push({ src: w.src, k });
        if (w.src) groups.get(key).row.all.push(w.src);
      });
      groups.forEach(g => rows.push(Promise.all(g.srcs.slice(0, 2).map(({ src, k }) =>
        loadThumb(src, () => placeholder('fashion', k, 0, 'Fashion')))).then(images => Object.assign(g.row, { images }))));
    }
    for (const cat of Object.keys(window.OTHER_WORKS)) {
      window.OTHER_WORKS[cat].forEach((w, p) => {
        // Archive pictures: a product shows its cut-out shot only, a 3D work the render of its 3D model (as on the 3D page)
        const pics = cat === 'product' && w.cutouts && w.cutouts[0] ? [w.cutouts[0]]
          : cat === 'object' && w.render ? [w.render] : w.images.slice(0, 2);
        rows.push(Promise.all(pics.map((src, i) => loadThumb(src, () => placeholder(cat, p, i, w.type))))
          .then(images => ({
            category: cat, categoryName: CATEGORY_NAMES[cat], title: w.title, year: w.year, info: w.type || '',
            url: detailUrl(cat, p + 1), images, all: w.images.filter(Boolean),   // all = every photo (Archive rows)
          })));
      });
    }
    return Promise.all(rows);   // all at once, not one after another
  }

  return { CATEGORY_NAMES, loadAll, loadImage, thumbOf };
})();
