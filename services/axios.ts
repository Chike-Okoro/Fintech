import axios from "axios";

const API_KEY = process.env.EXPO_PUBLIC_CRYPTO_API_KEY;

export const api = axios.create({
  baseURL: "https://pro-api.coinmarketcap.com",
  headers: {
    "X-CMC_PRO_API_KEY": API_KEY,
    Accept: "application/json",
  },
});
