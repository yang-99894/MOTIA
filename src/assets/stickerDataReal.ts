import type { StickerCategoryId, StickerItem } from './stickerDataAlpha'

const realUrl = (file: string) => `${import.meta.env.BASE_URL}assets/stickers/real/${file}`

const r = (
  id: string,
  file: string,
  name: string,
  category: StickerCategoryId,
  featured = false
): StickerItem => ({
  id,
  name,
  category,
  featured,
  src: realUrl(file),
})

/**
 * 实拍精抠物件 & 真实肌理手作贴纸库 (.webp 高清透明通道)
 */
export const REAL_PHOTO_STICKERS: StickerItem[] = [
  // =========================================================================
  // 1. 极简生活 (Minimal Life — Real Studio Cutouts)
  // =========================================================================
  r('real-ml-pink-cap', 'ml-pink-cap.webp', '粉雾棉质棒球帽', 'minimal-life', true),
  r('real-ml-scrunchie', 'ml-scrunchie.webp', '真丝褶皱发圈', 'minimal-life', true),
  r('real-ml-airpods', 'ml-airpods.webp', '无线耳机充电盒', 'minimal-life', true),
  r('real-ml-headphones', 'ml-headphones.webp', '银灰头戴式耳机', 'minimal-life', true),
  r('real-ml-heart-locket', 'ml-heart-locket.webp', '银色闪钻爱心项链', 'minimal-life', true),
  r('real-ml-pearl-earrings', 'ml-pearl-earrings.webp', '复古金扭结珍珠耳环', 'minimal-life', true),
  r('real-ml-iced-coffee', 'ml-iced-coffee.webp', '冰拿铁玻璃杯', 'minimal-life', true),
  r('real-ml-tumbler', 'ml-tumbler.webp', '极简随行咖啡杯', 'minimal-life'),
  r('real-ml-suitcase', 'ml-suitcase.webp', '复古皮箱与相机', 'minimal-life', true),
  r('real-ml-charcoal-cap', 'ml-charcoal-cap.webp', '水洗灰复古棒球帽', 'minimal-life'),
  r('real-ml-sunglasses', 'ml-sunglasses.webp', '极简黑框墨镜', 'minimal-life'),

  // =========================================================================
  // 1b. 拼贴物品 (Torn photo scraps + CC0 museum pieces from Cleveland Museum of Art)
  // =========================================================================
  r('real-ci-scrap-palm', 'ci-scrap-palm.webp', '日落棕榈手撕照片', 'collage-items', true),
  r('real-ci-scrap-camper', 'ci-scrap-camper.webp', '复古露营车手撕照片', 'collage-items', true),
  r('real-ci-scrap-cottage', 'ci-scrap-cottage.webp', '海岛小屋手撕照片', 'collage-items', true),
  r('real-ci-scrap-seagull', 'ci-scrap-seagull.webp', '海鸥蓝天斜撕纸片', 'collage-items', true),
  r('real-ci-botanical-lily', 'va-botanical-rose.webp', '馆藏·古典植物图谱百合', 'collage-items', true),
  r('real-ci-porcelain-vase', 'va-porcelain-vase.webp', '馆藏·欧洲古董瓷瓶', 'collage-items'),
  r('real-ci-blue-box', 'va-butterfly.webp', '馆藏·青花瓷首饰盒', 'collage-items'),
  r('real-ci-gold-painting-ref', 'au-gold-painting.webp', '巴洛克金框油画', 'collage-items'),
  r('real-ci-letter-ref', 'au-wax-letter.webp', '麻绳火漆复古信封', 'collage-items'),
  r('real-ci-stamp-ref', 'rm-stamp-50c.webp', '复古齿孔邮票', 'collage-items'),

  // =========================================================================
  // 2. 浪漫 (Romance — Real Creased Paper Scraps, Stamps, Chenille & Cutouts)
  // =========================================================================
  r('real-rm-paper-rose', 'rm-paper-rose.webp', '玫瑰粉手撕褶皱纸', 'romance', true),
  r('real-rm-paper-blush', 'rm-paper-blush.webp', '蜜桃粉揉皱手帐纸', 'romance', true),
  r('real-rm-paper-crimson', 'rm-paper-crimson.webp', '复古暗红手撕纸片', 'romance', true),
  r('real-rm-stamp-conquers', 'rm-stamp-conquers.webp', 'Love Conquers All 邮票', 'romance', true),
  r('real-rm-heart-balloon', 'rm-heart-balloon.webp', '锡箔红爱心气球', 'romance', true),
  r('real-rm-chenille-heart', 'rm-chenille-heart.webp', '毛巾绣红爱心布贴', 'romance', true),
  r('real-rm-stamp-50c', 'rm-stamp-50c.webp', '50¢ 玫瑰纪念邮票', 'romance', true),
  r('real-rm-scrabble-love', 'rm-scrabble-love.webp', 'LOVE 实木拼字块', 'romance', true),
  r('real-rm-paper-kraft-love', 'rm-paper-kraft-love.webp', 'Love 牛皮手撕纸条', 'romance'),
  r('real-rm-cassette', 'rm-cassette.webp', 'TDK 复古情歌磁带', 'romance', true),
  r('real-rm-red-rose', 'rm-red-rose.webp', '丝绒红玫瑰花束', 'romance'),

  // =========================================================================
  // 3. 甜美 (Sweet — Real Porcelain, Perfume, Florals, Wax Seal & Patisserie)
  // =========================================================================
  r('real-sw-teacup', 'sw-teacup.webp', '极简白瓷茶杯', 'sweet', true),
  r('real-sw-pink-roses', 'sw-pink-roses.webp', '复古粉橘玫瑰花束', 'sweet', true),
  r('real-sw-perfume', 'sw-perfume.webp', '蜜桃粉玻璃香水瓶', 'sweet', true),
  r('real-sw-watch', 'sw-watch.webp', '复古镶钻腕表', 'sweet'),
  r('real-sw-cake', 'sw-cake.webp', '奶油裱花纸杯蛋糕', 'sweet'),
  r('real-sw-wax-seal', 'sw-wax-seal-pink.webp', '樱花粉爱心火漆印', 'sweet', true),
  r('real-sw-scrunchie-ref', 'ml-scrunchie.webp', '香槟粉真丝发圈', 'sweet'),
  r('real-sw-macaron-ref', 'fd-macaron.webp', '法式奶油马卡龙', 'sweet'),
  r('real-sw-earrings-ref', 'ml-pearl-earrings.webp', '巴洛克珍珠耳饰', 'sweet'),
  r('real-sw-vintage-key', 'sw-vintage-key.webp', '古典银钥匙', 'sweet'),

  // =========================================================================
  // 4. 薄荷绿 (Mint — Real Ice Cream, Sparkle Donut & 3D Ceramic Stars)
  // =========================================================================
  r('real-mt-icecream', 'mt-icecream.webp', '薄荷甜筒冰淇淋', 'mint', true),
  r('real-mt-puffy-star', 'mt-puffy-star.webp', '3D 奶油薄荷胖星星', 'mint', true),
  r('real-mt-donut', 'mt-donut.webp', '薄荷星闪甜甜圈', 'mint', true),
  r('real-mt-star-button', 'mt-star-button.webp', '立体四孔海盐星扣', 'mint', true),
  r('real-mt-heart-button', 'mt-heart-button.webp', '薄荷陶瓷爱心扣', 'mint'),

  // =========================================================================
  // 5. 秋日 (Autumn — Real Maple Leaf, Pumpkin, Vintage Books, Candle & Pastry)
  // =========================================================================
  r('real-au-maple', 'au-maple.webp', '秋日红枫叶标本', 'autumn', true),
  r('real-au-pumpkin', 'au-pumpkin.webp', '秋日奶油小南瓜', 'autumn', true),
  r('real-au-orange-slice', 'au-orange-slice.webp', '阳光鲜切香橙片', 'autumn', true),
  r('real-au-books', 'au-books.webp', '复古布面旧书堆', 'autumn', true),
  r('real-au-candle', 'au-candle.webp', '白茶香薰玻璃蜡烛', 'autumn'),
  r('real-au-pinecone', 'au-pinecone.webp', '森林天然松果', 'autumn'),
  r('real-au-cinnamon-roll', 'au-cinnamon-roll.webp', '金黄酥皮面包', 'autumn'),
  r('real-au-wood-slice', 'au-wood-slice.webp', '年轮原木切片', 'autumn', true),
  r('real-au-chocolate-bar', 'au-chocolate-bar.webp', '浓醇黑巧克力块', 'autumn', true),
  r('real-au-cinnamon-sticks', 'au-cinnamon-sticks.webp', '肉桂棒', 'autumn'),
  r('real-au-gold-painting', 'au-gold-painting.webp', '巴洛克金框秋日油画', 'autumn', true),
  r('real-au-wax-letter', 'au-wax-letter.webp', '麻绳火漆牛皮信封', 'autumn', true),
  r('real-au-chestnut', 'au-acorn.webp', '秋日板栗', 'autumn'),
  r('real-au-yellow-leaf', 'au-yellow-leaf.webp', '金秋黄叶', 'autumn'),

  // =========================================================================
  // 6. 鲜花 (Flowers — Real Botanical Stems, Blooms & Ceramic Vase)
  // =========================================================================
  r('real-fl-tulip', 'fl-tulip.webp', '粉色波斯菊鲜花', 'flowers', true),
  r('real-fl-pink-rose', 'fl-pink-rose.webp', '浅粉单枝鲜花', 'flowers', true),
  r('real-fl-sunflower', 'fl-sunflower.webp', '明黄百合鲜切花', 'flowers'),
  r('real-fl-eucalyptus', 'fl-eucalyptus.webp', '尤加利绿叶枝', 'flowers', true),
  r('real-fl-vase', 'fl-vase.webp', '窑变蓝陶瓷细颈瓶', 'flowers'),
  r('real-fl-round-vase', 'fl-round-vase.webp', '奶油圆肚陶瓶', 'flowers', true),
  r('real-fl-botanical-ref', 'va-botanical-rose.webp', '古典植物图谱百合', 'flowers'),
  r('real-fl-bouquet-ref', 'sw-pink-roses.webp', '古典油画感花束', 'flowers'),
  r('real-fl-red-rose-ref', 'rm-red-rose.webp', '深红玫瑰花束', 'flowers'),

  // =========================================================================
  // 7. 食物 (Food — Real Croissant, Strawberry, Macarons, Cookie & Latte)
  // =========================================================================
  r('real-fd-croissant', 'fd-croissant.webp', '法式金黄黄油可颂', 'food', true),
  r('real-fd-strawberry', 'fd-strawberry.webp', '鲜摘水润红草莓', 'food', true),
  r('real-fd-macaron', 'fd-macaron.webp', '法式甜点马卡龙', 'food', true),
  r('real-fd-cookie', 'fd-cookie.webp', '白瓷盘巧克力曲奇', 'food'),
  r('real-fd-coffee-ref', 'ml-iced-coffee.webp', '冰博克拿铁', 'food'),
  r('real-fd-icecream-ref', 'mt-icecream.webp', '薄荷脆筒冰淇淋', 'food'),
  r('real-fd-cake-ref', 'sw-cake.webp', '焦糖奶油纸杯蛋糕', 'food'),

  // =========================================================================
  // 8. 宝石 (Gems — Real Rose Quartz, Sapphires & Multi-Strand Pearls)
  // =========================================================================
  r('real-gm-crystal', 'gm-crystal.webp', '天然冰种粉晶原石', 'gems', true),
  r('real-gm-diamond', 'gm-diamond.webp', '皇家蓝刻面宝石', 'gems', true),
  r('real-gm-pearl-necklace', 'gm-pearl-necklace.webp', '多层古董珍珠项链', 'gems', true),
  r('real-gm-pearl-cream', 'gm-pearl-cream.webp', '奶白珍珠', 'gems', true),
  r('real-gm-pearl-champagne', 'gm-pearl-champagne.webp', '香槟金珍珠', 'gems'),
  r('real-gm-pearl-lavender', 'gm-pearl-lavender.webp', '香芋紫珍珠', 'gems'),
  r('real-gm-pearl-tahitian', 'gm-pearl-tahitian.webp', '大溪地黑珍珠', 'gems'),
  r('real-gm-heart-ref', 'ml-heart-locket.webp', '碎钻银心吊坠', 'gems'),
  r('real-gm-earrings-ref', 'ml-pearl-earrings.webp', '鎏金珍珠耳坠', 'gems'),

  // =========================================================================
  // 9. 圣诞 & Y2K & 旅游 & 手帐 (Real Seasonal, Retro Tech & Ephemera)
  // =========================================================================
  r('real-xm-ornament', 'xm-ornament.webp', '圣诞星闪红玻璃球', 'euro-xmas', true),
  r('real-xm-gingerbread', 'xm-gingerbread.webp', '节日巧克力姜饼碟', 'euro-xmas'),
  r('real-xm-brass-star', 'xm-brass-star.webp', '复古麏金黄铜星', 'euro-xmas', true),
  r('real-xm-candycane', 'xm-candycane.webp', '红白圣诞拐杖糖', 'euro-xmas', true),
  r('real-xm-wreath', 'xm-wreath.webp', '冬青浆果圣诞花环', 'euro-xmas', true),
  r('real-xm-snowglobe', 'xm-snowglobe.webp', '飘雪圣诞水晶球', 'euro-xmas', true),
  r('real-xm-mittens', 'xm-mittens.webp', '北欧针织手套', 'cozy-xmas', true),
  r('real-xm-pinecone-ref', 'au-pinecone.webp', '冬日雪松果', 'euro-xmas'),
  r('real-xm-teddy', 'xm-teddy.webp', '绿丝带毛绒泰迪熊', 'cozy-xmas', true),
  r('real-xm-candle-ref', 'au-candle.webp', '冬夜温暖香薰蜡烛', 'cozy-xmas'),

  r('real-yk-camera', 'yk-camera.webp', '复古银黑胶片相机', 'y2k', true),
  r('real-yk-gameboy', 'yk-flip-phone.webp', '千禧银色 GameBoy 掌机', 'y2k', true),
  r('real-yk-vinyl', 'yk-vinyl.webp', '黑胶唱片实拍', 'y2k', true),
  r('real-yk-cassette-ref', 'rm-cassette.webp', '复古磁带实拍', 'y2k'),
  r('real-yk-cd-disc', 'yk-cd-disc.webp', '镐射 CD 光盘', 'y2k', true),
  r('real-yk-bubble-3d', 'yk-bubble-3d.webp', '3D 奶白对话气泡', 'y2k', true),
  r('real-yk-question-3d', 'yk-question-3d.webp', '3D 光泽蓝问号', 'y2k'),
  r('real-yk-headphones-ref', 'ml-headphones.webp', '千禧金属头戴耳机', 'y2k'),

  r('real-tr-suitcase-ref', 'ml-suitcase.webp', '复古旅行手提箱', 'travel', true),
  r('real-tr-camera-ref', 'yk-camera.webp', '旅拍随身相机', 'travel'),

  r('real-jrn-books-ref', 'au-books.webp', '手帐古典藏书', 'journal'),
  r('real-jrn-kraft-ref', 'rm-paper-kraft-love.webp', '手撕牛皮纸签', 'journal'),
  r('real-jrn-stamp-ref', 'rm-stamp-conquers.webp', '复古花卉藏书票', 'journal'),
]
