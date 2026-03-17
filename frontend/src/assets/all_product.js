const all_product = [

  // ===== WOMEN =====
  {
    id: 1,
    name: "Floral Kurti",
    category: "women",
    image: "https://www.asthanarang.com/cdn/shop/files/UntitledSession2772.jpg?v=1739772865&width=1080",
    new_price: 55,
    old_price: 85
  },
  {
    id: 2,
    name: "Silk Saree",
    category: "women",
    image: "https://ivalinmabia.com/cdn/shop/files/sita-red-semi-silk-saree-sarees-632.webp?v=1725369459&width=1500",
    new_price: 95,
    old_price: 145
  },
  {
    id: 3,
    name: "Evening Gown",
    category: "women",
    image: "https://cdn-appdata.seasonsindia.com/uploads/feature_images/331-86201.jpg",
    new_price: 140,
    old_price: 210
  },
  {
    id: 4,
    name: "Short Skirt",
    category: "women",
    image: "https://i.ebayimg.com/images/g/DSQAAOSwKaFl-E7s/s-l1200.jpg",
    new_price: 72,
    old_price: 110
  },
  {
    id: 5,
    name: "Party Dress",
    category: "women",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8",
    new_price: 130,
    old_price: 190
  },
  {
    id: 6,
    name: "Cotton Top",
    category: "women",
    image: "https://stylum.in/cdn/shop/files/TOPPINKCATTLE_3.jpg?v=1747972584&width=533",
    new_price: 48,
    old_price: 75
  },
  {
    id: 7,
    name: "Printed Leggings",
    category: "women",
    image: "https://4.imimg.com/data4/YJ/QQ/MY-15301381/ladies-printed-legging-500x500.jpg",
    new_price: 52,
    old_price: 85
  },
  {
    id: 8,
    name: "Designer Blouse",
    category: "women",
    image: "https://www.torani.in/cdn/shop/files/high-res-resize_0030_watermark-torani-fin_-copy-891.png?v=1759737869&width=1100",
    new_price: 80,
    old_price: 120
  },
  {
    id: 9,
    name: "Maxi Skirt",
    category: "women",
    image: "https://assets0.mirraw.com/images/13309251/image_zoom.jpeg?1749282019",
    new_price: 88,
    old_price: 135
  },
  {
    id: 10,
    name: "Winter Coat",
    category: "women",
    image: "https://assets.myntassets.com/dpr_1.5,q_30,w_400,c_limit,fl_progressive/assets/images/2024/SEPTEMBER/16/nnw1707I_d3c9275758de4ae1b947f2f25c4bd627.jpg",
    new_price: 120,
    old_price: 180
  },

  // ===== MEN =====
  {
    id: 11,
    name: "Slim Fit Jeans",
    category: "men",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d",
    new_price: 70,
    old_price: 110
  },
  {
    id: 12,
    name: "Graphic T-Shirt",
    category: "men",
    image: "https://rukminim2.flixcart.com/image/480/640/xif0q/t-shirt/k/p/j/xl-solid-men-polo-neck-tshirt-inkkr-original-imah9xcy9qqyey3d.jpeg?q=90",
    new_price: 45,
    old_price: 70
  },
  {
    id: 13,
    name: "Leather Jacket",
    category: "men",
    image: "https://devotedstore.com/cdn/shop/files/5_aabcc465-e25f-406b-8efa-da76f851cbfe.png?v=1764016066",
    new_price: 150,
    old_price: 240
  },
  {
    id: 14,
    name: "Casual Hoodie",
    category: "men",
    image: "https://wrogn.com/cdn/shop/files/WVSS9822S-B.webp?v=1755889229",
    new_price: 90,
    old_price: 140
  },
  {
    id: 15,
    name: "Formal Shirt",
    category: "men",
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf",
    new_price: 65,
    old_price: 100
  },
  {
    id: 16,
    name: "Denim Jacket",
    category: "men",
    image: "https://assets.myntassets.com/h_1440,q_75,w_1080/v1/assets/images/30659784/2024/12/3/6980bb36-31fb-431d-990a-289d15b5e9701733229891366-Roadster-Men-Jackets-6151733229890711-1.jpg",
    new_price: 115,
    old_price: 175
  },
  {
    id: 17,
    name: "Track Pants",
    category: "men",
    image: "https://m.media-amazon.com/images/I/61CwDiXOoGL._AC_UY1100_.jpg",
    new_price: 62,
    old_price: 95
  },
  {
    id: 18,
    name: "Sweater",
    category: "men",
    image: "https://images-static.nykaa.com/media/catalog/product/b/a/babcc29268310_1.jpg?tr=w-500",
    new_price: 88,
    old_price: 130
  },
  {
    id: 19,
    name: "Formal Shoes",
    category: "men",
    image: "https://rukminim2.flixcart.com/image/480/640/xif0q/shoe/b/f/o/10-p-2108-10-provogue-tan-original-imah47wy43xggd3v.jpeg?q=90",
    new_price: 125,
    old_price: 190
  },
  {
    id: 20,
    name: "Sports Shoes",
    category: "men",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    new_price: 95,
    old_price: 150
  },

  // ===== KIDS =====
  {
    id: 21,
    name: "Kids Hoodie",
    category: "kid",
    image: "https://assets.myntassets.com/dpr_1.5,q_30,w_400,c_limit,fl_progressive/assets/images/2025/JULY/2/bbKNJnKR_175e609d096f4c27bac7f1d6159180ff.jpg",
    new_price: 58,
    old_price: 90
  },
  {
    id: 22,
    name: "Kids Party Dress",
    category: "kid",
    image: "https://assets.myntassets.com/w_200,q_50,,dpr_3,fl_progressive,f_webp/assets/images/2025/DECEMBER/26/7TYSrelG_c43fce5c9fce43beaea3076dd6fd2192.jpg",
    new_price: 65,
    old_price: 100
  },
  {
    id: 23,
    name: "Kids Sneakers",
    category: "kid",
    image: "https://assets.myntassets.com/dpr_1.5,q_30,w_400,c_limit,fl_progressive/assets/images/2025/NOVEMBER/22/3CmtqnJa_966be5d6a9e441538a31541c2896bbaa.jpg",
    new_price: 52,
    old_price: 80
  },
  {
    id: 24,
    name: "Kids Denim Shirt",
    category: "kid",
    image: "https://m.media-amazon.com/images/I/51a5HcD4xVL._AC_UY1100_.jpg",
    new_price: 75,
    old_price: 115
  },
  {
    id: 25,
    name: "Kids Cargo Pants",
    category: "kid",
    image: "https://assets.myntassets.com/dpr_1.5,q_30,w_400,c_limit,fl_progressive/assets/images/2025/NOVEMBER/24/O7FxaTur_ff45d35884a34e73bbddcb11aab1e73a.jpg",
    new_price: 70,
    old_price: 105
  },
  {
    id: 26,
    name: "Kids Jacket",
    category: "kid",
    image: "https://images-cdn.ubuy.co.in/66a54d109e29ec3e1e729647-girls-winter-puffer-jacket-kids-hooded.jpg",
    new_price: 90,
    old_price: 140
  },
  {
    id: 27,
    name: "Kids T-Shirt",
    category: "kid",
    image: "https://m.media-amazon.com/images/I/41r4jiWbTxL._AC_UY1100_.jpg",
    new_price: 38,
    old_price: 60
  },
  {
    id: 28,
    name: "Kids Shorts",
    category: "kid",
    image: "https://images-cdn.ubuy.co.in/6698b1ac8c37f82321405dd2-xunhao-toddler-girls-kids-sport-cartoon.jpg",
    new_price: 42,
    old_price: 70
  },
  {
    id: 29,
    name: "Kids Raincoat",
    category: "kid",
    image: "https://m.media-amazon.com/images/I/81mdsQUmKaL._AC_UY1100_.jpg",
    new_price: 55,
    old_price: 85
  },
  {
    id: 30,
    name: "Kids Backpack",
    category: "kid",
    image: "https://storite.in/cdn/shop/files/1_85605dfb-0762-4d39-82b3-9cf916a375f6.jpg?v=1730872912&width=416",
    new_price: 72,
    old_price: 110
  },

  // ===== ACCESSORIES =====
  {
    id: 31,
    name: "Handbag",
    category: "women",
    image: "https://assets.ajio.com/medias/sys_master/root/20250424/XFKY/6809ee0455340d4b4ff714c0/-473Wx593H-701477578-lavender-MODEL.jpg",
    new_price: 110,
    old_price: 170
  },
  {
    id: 32,
    name: "Leather Belt",
    category: "men",
    image: "https://assets.myntassets.com/w_360,q_50,,dpr_2,fl_progressive,f_webp/assets/images/25304548/2023/10/2/a1a4e5a5-d614-4a5c-8ccd-851f2da293ad1696229519967Belts1.jpg",
    new_price: 35,
    old_price: 60
  },
  {
    id: 33,
    name: "Sunglasses",
    category: "men",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083",
    new_price: 40,
    old_price: 65
  },
  {
    id: 34,
    name: "Watch",
    category: "men",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    new_price: 150,
    old_price: 220
  },
  {
    id: 35,
    name: "Scarf",
    category: "women",
    image: "https://i5.walmartimages.com/seo/Scarfs-For-Women-Ladies-Scarf-Striped-Color-Plaid-Shawl-Elegant-Ladies-Style-Warm-Comfortable-Autumn-And-Winter-Scarves_80c1e0f1-7de0-40c2-8525-e600ba9b7722.3cc5fa36f733f94462c0e994b50cf44c.jpeg",
    new_price: 28,
    old_price: 45
  },
  {
    id: 36,
    name: "Kurti",
    category: "women",
    image: "https://kajols.com/cdn/shop/products/embroidered-rani-rayon-floor-length-kurti-256862-1000x1375.jpg?v=1685001609",
    new_price: 50.0,
    old_price: 80.5
  },
  {
    id: 37,
    name: "Floral Saree",
    category: "women",
    image: "https://nupurcollection.in/cdn/shop/files/BeigeOrganzaAbstractPrintedSareewithZariBorder_DecorativeTasselsandButtaWork-CycloneSilk93021Beige1.jpg?v=1725101267&width=1946",
    new_price: 75.0,
    old_price: 120.0
  },
  {
    id: 38,
    name: "Denim Jacket",
    category: "men",
    image: "https://media2.newlookassets.com/i/newlook/854563801M2/girls/girls-clothing/girls-jackets-and-coats/girls-black-denim-frayed-crop-jacket.jpg",
    new_price: 95.0,
    old_price: 150.0
  },
  {
    id: 39,
    name: "Casual Sneakers",
    category: "men",
    image: "https://m.media-amazon.com/images/I/61V61RxOQYL.jpg",
    new_price: 60.0,
    old_price: 90.0
  },
  {
    id: 40,
    name: "Leather Handbag",
    category: "women",
    image: "https://www.saugatonline.com/products_image/af310bf5245643b1f45b0b4a4aad99d5.jpg",
    new_price: 110.0,
    old_price: 160.0
  },
  {
    id: 41,
    name: "Smart Watch",
    category: "men",
    image: "https://m.media-amazon.com/images/I/61Kiq3ah+XL._AC_UF1000,1000_QL80_.jpg",
    new_price: 180.0,
    old_price: 250.0
  },
  {
    id: 42,
    name: "Cotton T-Shirt",
    category: "men",
    image: "https://media.istockphoto.com/id/1404611452/photo/stylish-brunette-asian-girl-wearing-black-t-shirt-and-sunglasses-posing-against-street-urban.jpg?s=612x612&w=0&k=20&c=Lqd3S4Ia7ge6WSV2xVfRieEH7y4sYPK_pZ9pZ8J7xXI=",
    new_price: 25.0,
    old_price: 40.0
  },
  {
    id: 43,
    name: "Running Shoes",
    category: "men",
    image: "https://www.campusshoes.com/cdn/shop/files/VESPER_VESPER_WHT-MILKY_BLU_07.webp?v=1758174807",
    new_price: 90.0,
    old_price: 140.0
  },
  {
    id: 44,
    name: "Evening Gown",
    category: "women",
    image: "https://s.alicdn.com/@sc04/kf/Ha6a20b354d6e47878738f61b0422ce7dV/New-Arrived-Ladies-Elegant-Farewell-Dresses-Evening-Prom-for-Women-Party-Dresses-Women-Evening-Elegant-Gown-Party.jpg",
    new_price: 130.0,
    old_price: 190.0
  },
  {
    id: 45,
    name: "Backpack",
    category: "kid",
    image: "https://m.media-amazon.com/images/I/81ukgpO2VeL._AC_UY350_.jpg",
    new_price: 55.0,
    old_price: 85.0
  },
  {
    id: 46,
    name: "Kurti",
    category: "women",
    image: "https://kajols.com/cdn/shop/products/embroidered-rani-rayon-floor-length-kurti-256862-1000x1375.jpg?v=1685001609",
    new_price: 50.0,
    old_price: 80.5
  },

  {
    id: 47,
    name: "Kurti",
    category: "women",
    image: "https://kajols.com/cdn/shop/products/embroidered-rani-rayon-floor-length-kurti-256862-1000x1375.jpg?v=1685001609",
    new_price: 50.0,
    old_price: 80.5
  },

  {
    id: 48,
    name: "Jeans",
    category: "men",
    image: "https://thumbs.dreamstime.com/b/jeans-isolated-16831671.jpg",
    new_price: 60.0,
    old_price: 90.5
  },

  {
    id: 49,
    name: "Saree",
    category: "women",
    image: "https://images.jdmagicbox.com/quickquotes/images_main/-1u49lvl0.jpg",
    new_price: 75.0,
    old_price: 120.0
  },

  {
    id: 50,
    name: "Jacket",
    category: "men",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea",
    new_price: 90.0,
    old_price: 140.0
  }
];

export default all_product;
