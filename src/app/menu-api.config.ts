const API_BASE_URL = 'https://hotelfe.onrender.com'

export const MENU_API_URL = (token: string) =>
  `${API_BASE_URL}/scan?token=${encodeURIComponent(token)}`;


