(() => {
  const m = window._mock;
  const {
    ApiError,
    cleanPath,
    queryParams,
    paginate,
    requireAuth,
    currentUser,
    getProducts,
    getCategories,
    getReviews,
    getOrders,
    getCart,
    getFavorites,
    getHomeHeroSettings,
    saveProducts,
    saveCategories,
    saveCart,
    saveFavorites,
    saveReviews,
    saveOrders,
    saveHomeHeroSettings,
  } = m;

  function requireAdmin() {
    requireAuth();
    const user = currentUser();
    if (!user || user.role !== "admin")
      throw new ApiError(403, "Tài khoản này không có quyền Admin.");
  }

  function normalizeHomeHeroSettings(input) {
    const textFields = [
      ["eyebrow", 100],
      ["headingStart", 80],
      ["headingEnd", 80],
      ["description", 300],
      ["buttonText", 60],
      ["buttonHref", 2048],
      ["imageUrl", 2048],
      ["imageAlt", 160],
      ["featuredProductId", 160],
      ["badgeTop", 40],
      ["badgeBottom", 40],
    ];
    const settings = {};
    for (const [field, maxLength] of textFields) {
      const value = typeof input[field] === "string" ? input[field].trim() : "";
      if (!value || value.length > maxLength)
        throw new ApiError(400, `Vui lòng kiểm tra trường "${field}".`);
      settings[field] = value;
    }

    const imageIsSafe =
      /^https?:\/\//i.test(settings.imageUrl) ||
      (/^\/(?!\/)/.test(settings.imageUrl) &&
        !settings.imageUrl.includes("\\"));
    const hrefIsSafe =
      /^https?:\/\//i.test(settings.buttonHref) ||
      /^#[-\w]+$/.test(settings.buttonHref) ||
      (/^\/(?!\/)/.test(settings.buttonHref) &&
        !settings.buttonHref.includes("\\"));
    if (!imageIsSafe)
      throw new ApiError(
        400,
        "Đường dẫn ảnh phải là URL http(s) hoặc đường dẫn nội bộ.",
      );
    if (!hrefIsSafe)
      throw new ApiError(
        400,
        "Liên kết nút phải là URL http(s), liên kết neo hoặc đường dẫn nội bộ.",
      );

    const featuredProduct = getProducts().find(
      (product) =>
        product.id === settings.featuredProductId && product.isActive !== false,
    );
    if (!featuredProduct)
      throw new ApiError(400, "Vui lòng chọn một sản phẩm đang hiển thị.");

    return settings;
  }

  async function request(path, options = {}) {
    await new Promise((resolve) => setTimeout(resolve, 20));
    const route = cleanPath(path);
    const params = queryParams(path);
    const body = options.body ? JSON.parse(options.body) : {};

    // ═══════════════════════════════════════
    // AUTH
    // ═══════════════════════════════════════
    if (route === "/auth/login") {
      const email = body.email || "khach@example.com";
      const name = email.startsWith("admin") ? "Quản trị viên" : "Nguyễn Khách";
      const role = email.startsWith("admin") ? "admin" : "customer";
      const user = { id: role === "admin" ? 1 : 2, name, email, role };
      const token = `demo-${role}-${Date.now()}`;
      sessionStorage.setItem("stationery-auth-token", token);
      sessionStorage.setItem("authUser", JSON.stringify(user));
      return { token, user, message: "Đăng nhập thành công." };
    }
    if (route === "/auth/register") {
      const user = {
        id: 2,
        name: body.name || "Người dùng mới",
        email: body.email || "",
        phone: body.phone || "",
        role: "customer",
      };
      const token = `demo-customer-${Date.now()}`;
      sessionStorage.setItem("stationery-auth-token", token);
      sessionStorage.setItem("authUser", JSON.stringify(user));
      return { token, user, message: "Tạo tài khoản thành công." };
    }
    if (route === "/auth/me") {
      requireAuth();
      return { user: currentUser() };
    }

    // ═══════════════════════════════════════
    // PRODUCTS & CATEGORIES (public)
    // ═══════════════════════════════════════
    if (route === "/products") {
      let products = getProducts().filter(
        (product) => product.isActive !== false,
      );
      const search = (params.get("search") || "").toLocaleLowerCase("vi");
      if (search)
        products = products.filter((product) =>
          product.name.toLocaleLowerCase("vi").includes(search),
        );
      const paged = paginate(products, params, 100);
      return {
        products: paged.items,
        total: paged.total,
        page: paged.page,
        nextPage: paged.nextPage,
      };
    }
    if (/^\/products\/[^/]+$/.test(route)) {
      const id = decodeURIComponent(route.split("/").pop());
      const product = getProducts().find(
        (item) => item.id === id && item.isActive !== false,
      );
      if (!product) throw new ApiError(404, "Không tìm thấy sản phẩm.");
      return { product };
    }
    if (route === "/categories") {
      const categories = getCategories()
        .filter((category) => category.isActive !== false)
        .map((category) => ({
          ...category,
          productsCount: getProducts().filter(
            (product) =>
              product.isActive !== false &&
              product.category.includes(category.slug),
          ).length,
        }));
      return { categories };
    }
    if (route === "/homepage/hero") {
      return { settings: getHomeHeroSettings() };
    }

    // ═══════════════════════════════════════
    // FAVORITES
    // ═══════════════════════════════════════
    if (route === "/favorites") {
      requireAuth();
      if (options.method === "POST") {
        const ids = getFavorites();
        if (!ids.includes(body.productId)) ids.push(body.productId);
        saveFavorites(ids);
      }
      if (options.method === "DELETE") return { products: [] };
      return {
        products: getFavorites()
          .map((id) => getProducts().find((product) => product.id === id))
          .filter(Boolean),
      };
    }
    if (/^\/favorites\/[^/]+$/.test(route) && options.method === "DELETE") {
      requireAuth();
      const id = decodeURIComponent(route.split("/").pop());
      saveFavorites(getFavorites().filter((item) => item !== id));
      return {
        products: getFavorites()
          .map((favoriteId) =>
            getProducts().find((product) => product.id === favoriteId),
          )
          .filter(Boolean),
      };
    }

    // ═══════════════════════════════════════
    // CART
    // ═══════════════════════════════════════
    if (route === "/cart" && options.method === "DELETE") {
      requireAuth();
      saveCart([]);
      return { items: [] };
    }
    if (route === "/cart") {
      requireAuth();
      return { items: getCart() };
    }
    if (route === "/cart/items" && options.method === "POST") {
      requireAuth();
      const product = getProducts().find((item) => item.id === body.productId);
      if (!product) throw new ApiError(404, "Không tìm thấy sản phẩm.");
      const items = getCart();
      const existing = items.find(
        (item) =>
          item.id === product.id &&
          (item.variant || "") === (body.variant || ""),
      );
      if (existing)
        existing.quantity = Math.min(
          product.stock,
          existing.quantity + (body.quantity || 1),
        );
      else
        items.push({
          id: product.id,
          name: product.name,
          image: product.image,
          price: product.price,
          originalPrice: product.originalPrice,
          stock: product.stock,
          quantity: body.quantity || 1,
          variant: body.variant || "",
        });
      saveCart(items);
      return { items };
    }
    if (/^\/cart\/items\/[^/]+$/.test(route) && options.method === "PATCH") {
      requireAuth();
      const id = decodeURIComponent(route.split("/").pop());
      const items = getCart();
      const item = items.find(
        (entry) =>
          entry.id === id && (entry.variant || "") === (body.variant || ""),
      );
      if (item) item.quantity = Math.max(1, Number(body.quantity) || 1);
      saveCart(items);
      return { items };
    }
    if (/^\/cart\/items\/[^/]+$/.test(route) && options.method === "DELETE") {
      requireAuth();
      const id = decodeURIComponent(route.split("/").pop());
      const variant = params.get("variant") || "";
      saveCart(
        getCart().filter(
          (item) => !(item.id === id && (item.variant || "") === variant),
        ),
      );
      return { items: getCart() };
    }

    // ═══════════════════════════════════════
    // REVIEWS
    // ═══════════════════════════════════════
    if (route === "/reviews") {
      if (options.method === "POST") {
        requireAuth();
        const product = getProducts().find(
          (item) => item.id === body.productId,
        );
        if (!product) throw new ApiError(404, "Không tìm thấy sản phẩm.");
        const reviews = getReviews();
        const review = {
          id: Date.now(),
          productId: product.id,
          product: product.name,
          name: currentUser()?.name || "Khách hàng",
          rating: Number(body.rating),
          comment: body.comment,
        };
        reviews.unshift(review);
        saveReviews(reviews);
        product.reviewCount = Number(product.reviewCount || 0) + 1;
        const products = getProducts();
        const index = products.findIndex((item) => item.id === product.id);
        if (index >= 0) {
          products[index] = product;
          saveProducts(products);
        }
        return { review, product };
      }
      let reviews = getReviews();
      if (params.get("productId"))
        reviews = reviews.filter(
          (review) => review.productId === params.get("productId"),
        );
      const paged = paginate(reviews, params, 3);
      return {
        reviews: paged.items,
        total: paged.total,
        page: paged.page,
        nextPage: paged.nextPage,
      };
    }

    // ═══════════════════════════════════════
    // ORDERS
    // ═══════════════════════════════════════
    if (route === "/orders" && options.method === "POST") {
      requireAuth();
      const orders = getOrders();
      const id = orders.length
        ? Math.max(...orders.map((order) => Number(order.id))) + 1
        : 1001;
      const items = (body.items || []).map((item) => {
        const product = getProducts().find(
          (entry) => entry.id === item.productId,
        );
        const price = product?.price || 0;
        return {
          id: item.productId,
          name: product?.name || "Sản phẩm",
          image: product?.image || "",
          variant: item.variant || "",
          quantity: Number(item.quantity),
          price,
          lineTotal: price * Number(item.quantity),
        };
      });
      const subtotal = items.reduce((total, item) => total + item.lineTotal, 0);
      const discount =
        body.couponCode === "NETNHO10" ? Math.round(subtotal * 0.1) : 0;
      const total =
        subtotal - discount + (subtotal - discount >= 350000 ? 0 : 30000);
      const now = new Date().toISOString();
      const paymentMethod = body.paymentMethod || "cod";
      const order = {
        id,
        orderNumber: `NN${String(id).padStart(6, "0")}`,
        recipientName: body.customer?.name || currentUser()?.name,
        phone: body.customer?.phone || "",
        address: body.customer?.address || "",
        items,
        subtotal,
        discount,
        shippingFee: subtotal - discount >= 350000 ? 0 : 30000,
        total,
        status: "pending",
        paymentMethod,
        paymentStatus: paymentMethod === "momo" ? "pending" : "unpaid",
        createdAt: now,
        statusHistory: [{ status: "pending", changedAt: now }],
        estimatedDeliveryAt: null,
      };
      orders.unshift(order);
      saveOrders(orders);
      saveCart([]);
      return { order };
    }
    if (route === "/orders") {
      requireAuth();
      return { orders: getOrders() };
    }
    if (/^\/orders\/\d+$/.test(route)) {
      requireAuth();
      const id = Number(route.split("/").pop());
      const order = getOrders().find((item) => item.id === id);
      if (!order) throw new ApiError(404, "Không tìm thấy đơn hàng.");
      return { order };
    }

    // ═══════════════════════════════════════
    // ADMIN
    // ═══════════════════════════════════════
    if (route === "/admin/check") {
      requireAuth();
      const user = currentUser();
      if (!user || user.role !== "admin")
        throw new ApiError(403, "Tài khoản này không có quyền Admin.");
      return { user };
    }
    if (route === "/admin/homepage/hero") {
      requireAdmin();
      if (options.method === "PUT") {
        const settings = normalizeHomeHeroSettings(body);
        saveHomeHeroSettings(settings);
        return { message: "Đã cập nhật nội dung trang chủ.", settings };
      }
      return { settings: getHomeHeroSettings() };
    }
    if (route === "/admin/dashboard") {
      requireAuth();
      const orders = getOrders();
      return {
        dashboard: {
          totalProducts: getProducts().filter(
            (product) => product.isActive !== false,
          ).length,
          totalOrders: orders.length,
          totalRevenue: orders.reduce(
            (sum, order) => sum + Number(order.total || 0),
            0,
          ),
        },
      };
    }

    // Admin — Categories
    if (route === "/admin/categories" && options.method === "POST") {
      requireAuth();
      const categories = getCategories();
      const category = {
        slug: body.slug,
        name: body.name,
        description: body.description,
        isActive: true,
      };
      categories.push(category);
      saveCategories(categories);
      return { message: "Đã thêm danh mục.", category };
    }
    if (route === "/admin/categories") {
      requireAuth();
      const categories = getCategories().map((category) => ({
        ...category,
        productsCount: getProducts().filter((product) =>
          product.category.includes(category.slug),
        ).length,
      }));
      return { categories };
    }
    if (
      /^\/admin\/categories\/[^/]+$/.test(route) &&
      options.method === "DELETE"
    ) {
      requireAuth();
      const slug = decodeURIComponent(route.split("/").pop());
      const categories = getCategories();
      const category = categories.find((item) => item.slug === slug);
      if (category) category.isActive = false;
      saveCategories(categories);
      return { message: "Đã ẩn danh mục." };
    }
    if (
      /^\/admin\/categories\/[^/]+$/.test(route) &&
      options.method === "PUT"
    ) {
      requireAuth();
      const slug = decodeURIComponent(route.split("/").pop());
      const categories = getCategories();
      const category = categories.find((item) => item.slug === slug);
      if (category)
        Object.assign(category, {
          name: body.name,
          description: body.description,
        });
      saveCategories(categories);
      return { message: "Đã cập nhật danh mục.", category };
    }

    // Admin — Products
    if (route === "/admin/products" && options.method === "POST") {
      requireAuth();
      const products = getProducts();
      const product = {
        id: body.slug,
        name: body.name,
        description: body.description,
        image: body.image,
        price: Number(body.price),
        originalPrice: body.originalPrice,
        stock: Number(body.stock),
        category: body.categories || [],
        popular: Boolean(body.popular),
        latest: Boolean(body.latest),
        sale: Boolean(body.originalPrice),
        rating: 5,
        reviewCount: 0,
        isActive: true,
      };
      products.unshift(product);
      saveProducts(products);
      return { message: "Đã thêm sản phẩm.", product };
    }
    if (route === "/admin/products" && options.method !== "POST") {
      requireAuth();
      let products = getProducts();
      const search = (params.get("search") || "").toLocaleLowerCase("vi");
      if (search)
        products = products.filter((product) =>
          product.name.toLocaleLowerCase("vi").includes(search),
        );
      if (params.get("status") === "active")
        products = products.filter((product) => product.isActive !== false);
      if (params.get("status") === "inactive")
        products = products.filter((product) => product.isActive === false);
      const paged = paginate(products, params);
      return {
        products: paged.items,
        total: paged.total,
        page: paged.page,
        nextPage: paged.nextPage,
      };
    }
    if (/^\/admin\/products\/[^/]+$/.test(route) && options.method === "PUT") {
      requireAuth();
      const id = decodeURIComponent(route.split("/").pop());
      const products = getProducts();
      const product = products.find((item) => item.id === id);
      if (product)
        Object.assign(product, {
          name: body.name,
          description: body.description,
          image: body.image,
          price: Number(body.price),
          originalPrice: body.originalPrice,
          stock: Number(body.stock),
          category: body.categories || [],
          popular: Boolean(body.popular),
          latest: Boolean(body.latest),
          sale: Boolean(body.originalPrice),
        });
      saveProducts(products);
      return { message: "Đã cập nhật sản phẩm.", product };
    }
    if (
      /^\/admin\/products\/[^/]+$/.test(route) &&
      options.method === "DELETE"
    ) {
      requireAuth();
      const id = decodeURIComponent(route.split("/").pop());
      const products = getProducts();
      const product = products.find((item) => item.id === id);
      if (product) product.isActive = false;
      saveProducts(products);
      return { message: "Đã ẩn sản phẩm." };
    }
    if (
      /^\/admin\/products\/[^/]+$/.test(route) &&
      options.method === "PATCH"
    ) {
      requireAuth();
      const id = decodeURIComponent(route.split("/").pop());
      const products = getProducts();
      const product = products.find((item) => item.id === id);
      if (!product) throw new ApiError(404, "Không tìm thấy sản phẩm.");
      if (body.isActive !== undefined)
        product.isActive = Boolean(body.isActive);
      saveProducts(products);
      return { message: "Đã cập nhật sản phẩm.", product };
    }

    // Admin — Orders
    if (
      /^\/admin\/orders\/[^/]+\/status$/.test(route) &&
      options.method === "PATCH"
    ) {
      requireAuth();
      const id = Number(route.split("/")[3]);
      const orders = getOrders();
      const order = orders.find((item) => item.id === id);
      if (order) {
        order.status = body.status;
        if (body.status === "completed") order.paymentStatus = "paid";
        order.statusHistory = order.statusHistory || [];
        order.statusHistory.push({
          status: body.status,
          changedAt: new Date().toISOString(),
        });
      }
      saveOrders(orders);
      return { message: "Đã cập nhật trạng thái.", order };
    }
    if (route === "/admin/orders") {
      requireAuth();
      const paged = paginate(getOrders(), params);
      return {
        orders: paged.items,
        total: paged.total,
        page: paged.page,
        nextPage: paged.nextPage,
      };
    }

    // Admin — Customers
    if (route === "/admin/customers") {
      requireAuth();
      const customers = [
        {
          id: 2,
          name: "Nguyễn Khách",
          email: "khach@example.com",
          phone: "0901234567",
          isActive: true,
          ordersCount: getOrders().length,
          totalSpent: getOrders().reduce(
            (sum, order) => sum + Number(order.total || 0),
            0,
          ),
          createdAt: "2026-01-10T08:00:00.000Z",
        },
      ];
      const paged = paginate(customers, params);
      return {
        customers: paged.items,
        total: paged.total,
        page: paged.page,
        nextPage: paged.nextPage,
      };
    }

    throw new ApiError(404, "Không tìm thấy dữ liệu giao diện.");
  }

  m.request = request;
})();
