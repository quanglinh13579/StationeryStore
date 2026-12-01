(() => {
  const m = window._mock;

  class ApiError extends Error {
    constructor(status, message) {
      super(message);
      this.name = "ApiError";
      this.status = status;
    }
  }

  function queryParams(path) {
    const index = path.indexOf("?");
    return index >= 0
      ? new URLSearchParams(path.slice(index + 1))
      : new URLSearchParams();
  }

  const cleanPath = (path) => path.split("?")[0];

  function paginate(items, params, defaultLimit = 20) {
    const page = Math.max(1, Number(params.get("page") || 1));
    const limit = Math.max(1, Number(params.get("limit") || defaultLimit));
    const start = (page - 1) * limit;
    return {
      items: items.slice(start, start + limit),
      page,
      limit,
      total: items.length,
      nextPage: start + limit < items.length ? page + 1 : null,
    };
  }

  function requireAuth() {
    if (!sessionStorage.getItem("stationery-auth-token"))
      throw new ApiError(401, "Đăng nhập để tiếp tục.");
  }

  function currentUser() {
    try {
      return JSON.parse(sessionStorage.getItem("authUser") || "null");
    } catch {
      return null;
    }
  }

  m.ApiError = ApiError;
  m.queryParams = queryParams;
  m.cleanPath = cleanPath;
  m.paginate = paginate;
  m.requireAuth = requireAuth;
  m.currentUser = currentUser;
})();
