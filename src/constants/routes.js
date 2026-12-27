export const ROUTES = {
  HOME: '/',
  PRODUCTS: '/products',
  PRODUCT_DETAILS: '/products/:productId',
  CATEGORIES: '/categories',
  LOGIN: '/login',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',
  ACCOUNT: '/account',
  CART: '/cart',
  WISHLIST: '/wishlist',
  CHECKOUT: '/checkout',
  PROFILE: '/profile',
  ORDERS: '/orders',
  ABOUT: '/about',
  CONTACT: '/contact',
  DESIGN_SYSTEM: '/design-system',
};

export const PRIMARY_NAV_LINKS = [
  { label: 'Home', to: ROUTES.HOME },
  { label: 'Products', to: ROUTES.PRODUCTS },
  { label: 'Categories', to: ROUTES.CATEGORIES },
  { label: 'About Us', to: ROUTES.ABOUT },
  { label: 'Contact', to: ROUTES.CONTACT },
];

export const ACCOUNT_NAV_LINKS = [
  { label: 'Cart', to: ROUTES.CART },
  { label: 'Orders', to: ROUTES.ORDERS },
  { label: 'Profile', to: ROUTES.PROFILE },
  { label: 'Login', to: ROUTES.LOGIN },
];
