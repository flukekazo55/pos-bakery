declare global {
  interface Window {
    __POS_BAKERY_CONFIG__?: {
      apiUrl?: string;
    };
  }
}

export const environment = {
  production: false,
  apiUrl:
    window.__POS_BAKERY_CONFIG__?.apiUrl?.replace(/\/+$/, '') ??
    'http://localhost:8080',
};
