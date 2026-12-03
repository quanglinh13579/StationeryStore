(() => {
  window._mock = window._mock || {};

  window._mock.defaultHomeHeroSettings = {
    eyebrow: "✦ GÓC NHỎ NUÔI DƯỠNG Ý TƯỞNG",
    headingStart: "Nhỏ thôi.",
    headingEnd: "Ý tưởng lớn.",
    description:
      "Mỗi món đồ nhỏ xinh khơi nguồn cảm hứng học tập và sáng tạo mỗi ngày.",
    buttonText: "Khám phá tất cả sản phẩm",
    buttonHref: "#products",
    imageUrl:
      "https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Sách, bút và đồ dùng học tập",
    featuredProductId: "so-tay-pastel",
    badgeTop: "ƯU ĐÃI",
    badgeBottom: "ĐẾN 25%",
  };

  window._mock.defaultProducts = [
    {
      id: "so-tay-pastel",
      name: "Sổ tay Pastel A5",
      description:
        "Sổ tay kẻ ngang 160 trang, giấy dày 100gsm và gáy chắc chắn.",
      image:
        "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=700&q=85",
      price: 65000,
      originalPrice: 85000,
      stock: 24,
      category: ["notebook"],
      popular: true,
      latest: true,
      sale: true,
      rating: 4.8,
      reviewCount: 18,
      isActive: true,
    },
    {
      id: "but-muc-xanh",
      name: "Bút mực Xanh biển",
      description:
        "Bút mực nét 0.5mm viết êm, thích hợp ghi chú và luyện viết.",
      image:
        "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&w=700&q=85",
      price: 29000,
      originalPrice: null,
      stock: 40,
      category: ["pen"],
      popular: true,
      latest: true,
      sale: false,
      rating: 4.7,
      reviewCount: 12,
      isActive: true,
    },
    {
      id: "bo-but-chi-mau",
      name: "Bộ bút chì màu 24 cây",
      description:
        "Màu sắc rực rỡ, ngòi mềm và dễ hòa trộn cho tranh vẽ sáng tạo.",
      image:
        "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=700&q=85",
      price: 120000,
      originalPrice: 145000,
      stock: 15,
      category: ["color"],
      popular: true,
      latest: false,
      sale: true,
      rating: 4.9,
      reviewCount: 21,
      isActive: true,
    },
    {
      id: "tui-dung-but",
      name: "Túi đựng bút vải vintage",
      description: "Túi vải nhiều ngăn, khóa kéo chắc và họa tiết nhẹ nhàng.",
      image:
        "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=700&q=85",
      price: 78000,
      originalPrice: null,
      stock: 18,
      category: ["accessory"],
      popular: false,
      latest: true,
      sale: false,
      rating: 4.6,
      reviewCount: 9,
      isActive: true,
    },
    {
      id: "giay-note-nho",
      name: "Giấy ghi chú nhiều màu",
      description:
        "Set 6 cuốn giấy note dính, nhiều màu pastel dễ phân loại công việc.",
      image:
        "https://images.unsplash.com/photo-1586074299757-dc655f18518c?auto=format&fit=crop&w=700&q=85",
      price: 42000,
      originalPrice: 50000,
      stock: 32,
      category: ["stationery"],
      popular: true,
      latest: false,
      sale: true,
      rating: 4.5,
      reviewCount: 15,
      isActive: true,
    },
    {
      id: "hop-qua-sang-tao",
      name: "Hộp quà Sáng tạo",
      description:
        "Gồm sổ, bút gel, sticker và thiệp viết tay cho ngày đặc biệt.",
      image:
        "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=700&q=85",
      price: 185000,
      originalPrice: 220000,
      stock: 10,
      category: ["gift"],
      popular: true,
      latest: true,
      sale: true,
      rating: 5,
      reviewCount: 8,
      isActive: true,
    },
    {
      id: "so-lo-xo-kem",
      name: "Sổ lò xo Kem",
      description:
        "Sổ giấy kẻ ô vuông, bìa bồi cứng và túi đựng tài liệu bên trong.",
      image:
        "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=700&q=85",
      price: 72000,
      originalPrice: null,
      stock: 20,
      category: ["notebook"],
      popular: false,
      latest: true,
      sale: false,
      rating: 4.7,
      reviewCount: 11,
      isActive: true,
    },
    {
      id: "but-gel-den",
      name: "Bút gel Đen 0.5",
      description: "Mực đen rõ nét, thân bút chống trượt và cầm vừa tay.",
      image:
        "https://images.unsplash.com/photo-1568205619191-f4e3d88c6b8c?auto=format&fit=crop&w=700&q=85",
      price: 18000,
      originalPrice: 22000,
      stock: 50,
      category: ["pen"],
      popular: true,
      latest: false,
      sale: true,
      rating: 4.4,
      reviewCount: 26,
      isActive: true,
    },
    {
      id: "hop-mau-nuoc",
      name: "Hộp màu nước 12 màu",
      description: "Màu nước dễ tán, kèm cọ vẽ và bảng pha màu tiện lợi.",
      image:
        "https://images.unsplash.com/photo-1560421683-6856ea585c78?auto=format&fit=crop&w=700&q=85",
      price: 98000,
      originalPrice: 125000,
      stock: 14,
      category: ["color"],
      popular: false,
      latest: true,
      sale: true,
      rating: 4.8,
      reviewCount: 10,
      isActive: true,
    },
    {
      id: "keo-van-phong",
      name: "Kéo văn phòng pastel",
      description: "Lưỡi thép không gỉ, tay cầm pastel và nút khóa an toàn.",
      image:
        "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=700&q=85",
      price: 35000,
      originalPrice: null,
      stock: 28,
      category: ["accessory", "stationery"],
      popular: false,
      latest: false,
      sale: false,
      rating: 4.6,
      reviewCount: 7,
      isActive: true,
    },
  ];

  window._mock.defaultCategories = [
    {
      slug: "notebook",
      name: "Sổ & vở",
      description: "Sổ ghi chép và vở học tập",
      isActive: true,
    },
    {
      slug: "pen",
      name: "Bút viết",
      description: "Bút mực, bút gel và bút chì",
      isActive: true,
    },
    {
      slug: "color",
      name: "Màu & vẽ",
      description: "Dụng cụ màu và tranh vẽ",
      isActive: true,
    },
    {
      slug: "accessory",
      name: "Túi & phụ kiện",
      description: "Phụ kiện học tập tiện dụng",
      isActive: true,
    },
    {
      slug: "stationery",
      name: "Giấy ghi chú",
      description: "Giấy ghi chú và văn phòng phẩm",
      isActive: true,
    },
    {
      slug: "gift",
      name: "Bộ quà tặng",
      description: "Set quà tặng nhỏ ý nghĩa",
      isActive: true,
    },
  ];

  window._mock.defaultReviews = [
    {
      id: 1,
      productId: "so-tay-pastel",
      product: "Sổ tay Pastel A5",
      name: "Minh Anh",
      rating: 5,
      comment:
        "Giấy viết rất đẹp, không lem mực. Giao hàng nhanh và đóng gói cẩn thận.",
    },
    {
      id: 2,
      productId: "bo-but-chi-mau",
      product: "Bộ bút chì màu 24 cây",
      name: "Khánh Ly",
      rating: 5,
      comment: "Màu tươi, dễ tô và đều. Con mình rất thích.",
    },
    {
      id: 3,
      productId: "but-gel-den",
      product: "Bút gel Đen 0.5",
      name: "Thu Hà",
      rating: 4,
      comment: "Viết khá êm, giá hợp lý. Sẽ mua thêm.",
    },
    {
      id: 4,
      productId: "hop-qua-sang-tao",
      product: "Hộp quà Sáng tạo",
      name: "Ngọc Trâm",
      rating: 5,
      comment: "Set quà nhỏ xinh, thiệp dễ thương và đúng mô tả.",
    },
  ];
})();
