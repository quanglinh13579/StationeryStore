(() => {
  const { ApiError, request } = window._mock;

  window.stationeryApi = Object.freeze({
    ApiError,
    isAuthenticated() {
      return Boolean(sessionStorage.getItem("stationery-auth-token"));
    },
    logout() {
      sessionStorage.removeItem("stationery-auth-token");
      sessionStorage.removeItem("authUser");
      localStorage.removeItem("stationery-auth-token");
      localStorage.removeItem("authUser");
    },
    get(path) {
      return request(path, { method: "GET" });
    },
    post(path, body) {
      return request(path, { method: "POST", body: JSON.stringify(body) });
    },
    put(path, body) {
      return request(path, { method: "PUT", body: JSON.stringify(body) });
    },
    patch(path, body) {
      return request(path, { method: "PATCH", body: JSON.stringify(body) });
    },
    delete(path) {
      return request(path, { method: "DELETE" });
    },
    getProducts(params = {}) {
      const query = new URLSearchParams(params);
      return request(`/products${query.toString() ? `?${query}` : ""}`);
    },
    getProduct(id) {
      return request(`/products/${encodeURIComponent(id)}`);
    },
    getCategories() {
      return request("/categories");
    },
    getReviews(params = {}) {
      const query = new URLSearchParams(params);
      return request(`/reviews${query.toString() ? `?${query}` : ""}`);
    },
    createReview(review) {
      return request("/reviews", {
        method: "POST",
        body: JSON.stringify(review),
      });
    },
    getCart() {
      return request("/cart");
    },
    addCartItem(item) {
      return request("/cart/items", {
        method: "POST",
        body: JSON.stringify(item),
      });
    },
    updateCartItem(id, item) {
      return request(`/cart/items/${encodeURIComponent(id)}`, {
        method: "PATCH",
        body: JSON.stringify(item),
      });
    },
    removeCartItem(id, variant = "") {
      return request(
        `/cart/items/${encodeURIComponent(id)}?variant=${encodeURIComponent(variant)}`,
        { method: "DELETE" },
      );
    },
    clearCart() {
      return request("/cart", { method: "DELETE" });
    },
    getFavorites() {
      return request("/favorites");
    },
    addFavorite(id) {
      return request("/favorites", {
        method: "POST",
        body: JSON.stringify({ productId: id }),
      });
    },
    removeFavorite(id) {
      return request(`/favorites/${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
    },
    createOrder(order, _idempotencyKey) {
      return request("/orders", {
        method: "POST",
        body: JSON.stringify(order),
      });
    },
  });
})();
