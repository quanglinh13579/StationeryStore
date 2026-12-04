(() => {
  const placeholder = document.querySelector("#site-header");
  if (!placeholder) return;

  const isCartPage = window.location.pathname.includes("/pages/cart/");
  const isProductPage = window.location.pathname.includes("/pages/product/");
  const isCheckoutPage = window.location.pathname.includes("/pages/checkout/");
  const isOrdersPage = window.location.pathname.includes("/pages/orders/");
  const isPaymentResultPage = window.location.pathname.includes(
    "/pages/payment-result/",
  );
  const isNestedPage =
    isCartPage ||
    isProductPage ||
    isCheckoutPage ||
    isOrdersPage ||
    isPaymentResultPage;
  if (isCartPage) document.body.classList.add("cart-page-layout");
  const base = isNestedPage ? "../.." : ".";
  const searchId = isCartPage ? "cart-search" : "product-search";
  const cartLink = isCartPage ? "cart.html" : `${base}/pages/cart/cart.html`;
  const favoritesLink = isNestedPage
    ? `${base}/index.html?favorites=1#products`
    : "#products";

  placeholder.innerHTML = `
    <div class="top-strip">
      <div class="container strip-inner">
        <span>Học cùng nét nhỏ - kiến thức nhỏ, tương lai lớn!</span>
        <div>
          <span>Miễn phí vận chuyển cho đơn từ 350.000đ</span>
        </div>
      </div>
    </div>
    <header class="header">
      <div class="container header-main">
        <a class="brand" href="${base}/index.html" aria-label="Nét nhỏ">
          <img class="brand-mark" src="${base}/assets/icons/favicon.svg" alt="" aria-hidden="true" /><span>nét nhỏ.</span>
        </a>
        <form class="search" id="${searchId}" role="search" aria-label="Tìm kiếm sản phẩm">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5"></circle>
            <path d="m16 16 4 4"></path>
          </svg>
          <input
            type="search"
            placeholder="Tìm kiếm sản phẩm..."
            role="combobox"
            aria-autocomplete="list"
            aria-controls="search-suggestions-list"
            aria-expanded="false"
          />
          <div class="search-suggestions" id="search-suggestions" hidden>
            <p class="search-suggestions-status" id="search-suggestions-status" aria-live="polite"></p>
            <div class="search-suggestions-list" id="search-suggestions-list" role="listbox"></div>
            <a class="search-suggestions-more" id="search-suggestions-more"></a>
          </div>
        </form>
        <div class="header-actions">
          <a id="login-action" href="${base}/pages/auth/login.html">
            <svg class="action-icon" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="8" r="4"></circle>
              <path d="M5 21a7 7 0 0 1 14 0"></path>
            </svg>
            <span>Đăng nhập</span>
          </a>
          <button
            class="auth-logout"
            id="logout-action"
            type="button"
            aria-label="Đăng xuất"
            hidden
          >
            <svg class="action-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M10 17l5-5-5-5"></path>
              <path d="M15 12H3"></path>
              <path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7"></path>
            </svg>
            <span>Đăng xuất</span>
          </button>
          <a
            id="admin-action"
            href="${base}/pages/admin/index.html"
            aria-label="Quản lý Admin"
            title="Quản lý Admin"
            hidden
          >
            <svg class="action-icon" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="3"></circle>
              <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.6 2.8-.2-.1a1.7 1.7 0 0 0-1.9.3l-.1.1h-3.2l-.1-.2a1.7 1.7 0 0 0-1.5-1 1.7 1.7 0 0 0-1.5 1l-.1.2H6.4l-.1-.2a1.7 1.7 0 0 0-1.9-.3l-.2.1-1.6-2.8.1-.1A1.7 1.7 0 0 0 3 15l-.1-.2v-3.2l.2-.1a1.7 1.7 0 0 0 1-1.5 1.7 1.7 0 0 0-1-1.5l-.2-.1 1.6-2.8.2.1a1.7 1.7 0 0 0 1.9-.3l.1-.1h3.2l.1.2a1.7 1.7 0 0 0 1.5 1 1.7 1.7 0 0 0 1.5-1l.1-.2h3.2l.1.2a1.7 1.7 0 0 0 1.9.3l.2-.1 1.6 2.8-.1.1a1.7 1.7 0 0 0-.3 1.9l.1.2v3.2l-.2.1a1.7 1.7 0 0 0-1 1.5z"></path>
            </svg>
            <span>Quản lý Admin</span>
          </a>
          <a
            id="orders-action"
            href="${base}/pages/orders/index.html"
            aria-label="Đơn hàng của tôi"
            hidden
          >
            <svg class="action-icon" viewBox="0 0 24 24" aria-hidden="true">
              <rect x="5" y="3" width="14" height="18" rx="2"></rect>
              <path d="M9 8h6M9 12h6M9 16h6"></path>
            </svg>
            <span>Đơn hàng</span>
          </a>
          <a id="favorites-toggle" href="${favoritesLink}" aria-label="Chỉ xem sản phẩm yêu thích" aria-pressed="false">
            <svg class="action-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8z"></path>
            </svg>
            <span>Yêu thích</span>
            <b id="favorite-count">0</b>
          </a>
          <a href="${cartLink}" aria-label="Giỏ hàng">
            <svg class="action-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 3h2l2.4 12.4a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L22 8H6"></path>
              <circle cx="10" cy="21" r="1"></circle>
              <circle cx="18" cy="21" r="1"></circle>
            </svg>
            <span>Giỏ hàng</span>
            <b id="cart-count">0</b>
          </a>
        </div>
      </div>
      <nav class="container nav">
        <a href="${base}/index.html#products" data-filter="all">Tất cả sản phẩm</a>
        <a href="${base}/index.html#products" data-filter="notebook">Sổ &amp; vở</a>
        <a href="${base}/index.html#products" data-filter="pen">Bút &amp; viết</a>
        <a href="${base}/index.html#products" data-filter="stationery">Văn phòng phẩm</a>
        <a href="${base}/index.html#products" data-filter="accessory">Thời trang</a>
        <a href="${base}/index.html#categories">Đồ chơi học tập</a>
        <a class="nav-highlight" href="${base}/index.html#products" data-filter="sale">Ưu đãi hôm nay</a>
      </nav>
    </header>
  `;

  const loginAction = placeholder.querySelector("#login-action");
  const logoutAction = placeholder.querySelector("#logout-action");
  const adminAction = placeholder.querySelector("#admin-action");
  const ordersAction = placeholder.querySelector("#orders-action");
  function updateAuthActions() {
    const authenticated = window.stationeryApi.isAuthenticated();
    loginAction.hidden = authenticated;
    logoutAction.hidden = !authenticated;
    ordersAction.hidden = !authenticated;
    let isAdmin = false;
    if (authenticated) {
      try {
        const user = JSON.parse(sessionStorage.getItem("authUser") || "null");
        isAdmin = Boolean(user && user.role === "admin");
      } catch {
        isAdmin = false;
      }
    }
    adminAction.hidden = !isAdmin;
  }
  updateAuthActions();
  logoutAction.addEventListener("click", () => {
    window.stationeryApi.logout();
    window.location.reload();
  });

  const favoriteCount = placeholder.querySelector("#favorite-count");
  const updateFavoriteCount = () => {
    favoriteCount.textContent = String(
      window.stationeryFavorites.getAll().length,
    );
  };
  updateFavoriteCount();
  window.stationeryFavorites.subscribe(updateFavoriteCount);
  if (window.stationeryApi.isAuthenticated()) {
    window.stationeryFavorites.load().catch((error) => {
      console.error("Không thể tải danh sách yêu thích:", error);
    });
  }

  const cartCount = placeholder.querySelector("#cart-count");
  const updateCartCount = () => {
    cartCount.textContent = String(window.stationeryCart.getCount());
  };
  updateCartCount();
  window.stationeryCart.subscribe(updateCartCount);
  if (window.stationeryApi.isAuthenticated()) {
    window.stationeryCart.refresh().catch((error) => {
      console.error("Không thể tải số lượng giỏ hàng:", error);
    });
  }

  const search = placeholder.querySelector(`#${searchId}`);
  const searchInput = search.querySelector("input");
  const suggestions = search.querySelector("#search-suggestions");
  const suggestionsStatus = search.querySelector("#search-suggestions-status");
  const suggestionsList = search.querySelector("#search-suggestions-list");
  const suggestionsMore = search.querySelector("#search-suggestions-more");
  const categoryNames = {
    notebook: "Sổ & vở",
    pen: "Bút & viết",
    color: "Màu & vẽ",
    accessory: "Túi & phụ kiện",
    stationery: "Văn phòng phẩm",
    desk: "Đồ dùng bàn học",
    gift: "Bộ quà tặng",
  };
  let searchProducts = [];

  function normalizeSearchText(value) {
    return value
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[đĐ]/g, "d")
      .toLocaleLowerCase("vi");
  }

  function closeSuggestions() {
    suggestions.hidden = true;
    searchInput.setAttribute("aria-expanded", "false");
  }

  function renderSuggestions() {
    const query = searchInput.value.trim();
    if (!query) {
      closeSuggestions();
      return;
    }

    if (searchProducts.length === 0) {
      suggestionsStatus.textContent = "Đang tải gợi ý sản phẩm...";
      suggestionsList.replaceChildren();
      suggestionsMore.hidden = true;
      suggestions.hidden = false;
      searchInput.setAttribute("aria-expanded", "true");
      return;
    }

    const normalizedQuery = normalizeSearchText(query);
    const matches = searchProducts.filter((product) => {
      const searchableText = [
        product.name,
        ...product.category.map((category) => categoryNames[category] || ""),
      ].join(" ");
      return normalizeSearchText(searchableText).includes(normalizedQuery);
    });

    suggestionsList.replaceChildren(
      ...matches.slice(0, 6).map((product) => {
        const link = document.createElement("a");
        link.className = "search-suggestion";
        link.href = `${base}/pages/product/product.html?id=${encodeURIComponent(product.id)}`;
        link.setAttribute("role", "option");

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = "";
        image.loading = "lazy";

        const details = document.createElement("span");
        details.className = "search-suggestion-details";
        const name = document.createElement("strong");
        name.textContent = product.name;
        const category = document.createElement("small");
        category.textContent = product.category
          .map((item) => categoryNames[item])
          .filter(Boolean)
          .join(" · ");
        details.append(name, category);

        const price = document.createElement("strong");
        price.className = "search-suggestion-price";
        price.textContent = `${product.price.toLocaleString("vi-VN")}đ`;
        link.append(image, details, price);
        return link;
      }),
    );
    suggestionsStatus.textContent = matches.length
      ? `Gợi ý sản phẩm (${matches.length})`
      : `Không tìm thấy sản phẩm cho “${query}”.`;
    suggestionsMore.hidden = matches.length === 0;
    suggestionsMore.href = `${base}/index.html?search=${encodeURIComponent(query)}#products`;
    suggestionsMore.textContent = `Xem tất cả kết quả cho “${query}”`;
    suggestions.hidden = false;
    searchInput.setAttribute("aria-expanded", "true");
  }

  searchInput.addEventListener("input", renderSuggestions);
  searchInput.addEventListener("focus", renderSuggestions);
  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeSuggestions();
    } else if (event.key === "ArrowDown" && !suggestions.hidden) {
      const firstSuggestion = suggestionsList.querySelector("a");
      if (firstSuggestion) {
        event.preventDefault();
        firstSuggestion.focus();
      }
    }
  });
  search.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = searchInput.value.trim();
    if (query) {
      window.location.href = `${base}/index.html?search=${encodeURIComponent(query)}#products`;
    }
  });
  document.addEventListener("pointerdown", (event) => {
    if (!search.contains(event.target)) closeSuggestions();
  });

  window.stationeryApi
    .getProducts({ limit: 100 })
    .then(({ products }) => {
      searchProducts = products;
      if (searchInput.value.trim()) renderSuggestions();
    })
    .catch((error) => {
      console.error("Không thể tải gợi ý tìm kiếm:", error);
      if (searchInput.value.trim()) {
        suggestionsStatus.textContent =
          "Không tải được gợi ý sản phẩm. Vui lòng thử tìm lại.";
        suggestionsList.replaceChildren();
        suggestionsMore.hidden = true;
        suggestions.hidden = false;
        searchInput.setAttribute("aria-expanded", "true");
      }
    });
})();
