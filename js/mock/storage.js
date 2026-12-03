(() => {
  const m = window._mock;

  const STORAGE = {
    products: "stationery-ui-products",
    categories: "stationery-ui-categories",
    cart: "stationery-ui-cart",
    favorites: "stationery-ui-favorites",
    reviews: "stationery-ui-reviews",
    orders: "stationery-ui-orders",
    homeHeroSettings: "stationery-ui-home-hero",
  };

  function read(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      return value === null ? structuredClone(fallback) : value;
    } catch {
      return structuredClone(fallback);
    }
  }
  function write(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  m.getProducts = () => read(STORAGE.products, m.defaultProducts);
  m.getCategories = () => read(STORAGE.categories, m.defaultCategories);
  m.getReviews = () => read(STORAGE.reviews, m.defaultReviews);
  m.getOrders = () => read(STORAGE.orders, []);
  m.getCart = () => read(STORAGE.cart, []);
  m.getFavorites = () => read(STORAGE.favorites, []);
  m.getHomeHeroSettings = () => ({
    ...m.defaultHomeHeroSettings,
    ...read(STORAGE.homeHeroSettings, {}),
  });

  m.saveProducts = (products) => write(STORAGE.products, products);
  m.saveCategories = (categories) => write(STORAGE.categories, categories);
  m.saveCart = (items) => write(STORAGE.cart, items);
  m.saveFavorites = (ids) => write(STORAGE.favorites, ids);
  m.saveReviews = (reviews) => write(STORAGE.reviews, reviews);
  m.saveOrders = (orders) => write(STORAGE.orders, orders);
  m.saveHomeHeroSettings = (settings) =>
    write(STORAGE.homeHeroSettings, settings);
})();
