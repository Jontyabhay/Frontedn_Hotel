const API_BASE_URL = 'https://hotel-68er-9wymqq3wl-tejasjagannatha-5285.vercel.app'

export const MENU_API_URL = (token: string) =>
  `${API_BASE_URL}/scan?token=${encodeURIComponent(token)}`;


export const ORDER_API_URL = `${API_BASE_URL}/order`;
