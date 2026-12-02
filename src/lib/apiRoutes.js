const AUTH = {
  LOGIN: "/auth/login",
  REGISTER: "/auth/register",
};

const PRODUCT = {
  FEATURED: "/products/featured",
  FETCH: "/products",
  DETAIL: (id) => {
    return `/products/${id}`;
  },
};

const CATEGORY = {
  FETCH: "/categories",
};

const PROFILE = {
  UPDATE: "/profile",
};

const CART = {
  FETCH: "/cart",
  ADD: (productId) => {
    return `/cart/${productId}`;
  },
  REMOVE: (cartItemId) => {
    return `/cart/${cartItemId}`;
  },
  INCREMENT: (cartItemId) => {
    return `/cart/${cartItemId}/increment`;
  },
  DECREMENT: (cartItemId) => {
    return `/cart/${cartItemId}/decrement`;
  },
};

const CHECKOUT = "/checkout";

const SELLER = {
  OPEN: "/seller/open",
  FETCH: "/seller/products",
  DELETE: (productId) => {
    return `/seller/products/${productId}`;
  },
  DETAIL: (productId) => {
    return `/seller/products/${productId}`;
  },
  UPDATE: (productId) => {
    return `/seller/products/${productId}`;
  },
  CREATE: "/seller/products",
  GET_BY_ID: (sellerId) => {
    return `seller/${sellerId}/products`;
  },
  PROFILE: {
    FETCH: "/seller/profile",
    UPDATE: "/seller/profile",
  },
};

const ORDER = {
  FETCH: "/orders",
  DETAIL: (id) => {
    return `/orders/${id}`;
  },
};

export { AUTH, PRODUCT, CATEGORY, PROFILE, CART, CHECKOUT, SELLER, ORDER };
