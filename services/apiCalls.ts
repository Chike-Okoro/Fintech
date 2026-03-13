import {
  CryptoInfoResponse,
  ListingsLatestResponseData,
  TickerResponse,
} from "@/lib/types";
import axios from "axios";
import { api } from "./axios";

export const getCryptoInfo = async (
  ids: string,
): Promise<CryptoInfoResponse> => {
  try {
    const response = await api.get<CryptoInfoResponse>(
      "/v2/cryptocurrency/info",
      {
        params: {
          id: ids,
        },
      },
    );
    console.log("API CRYPTO INFO", response.data);
    return response.data;
  } catch (error) {
    console.error("API ERROR:", error);
    throw error; // important for React Query
  }
};

export const getLatestListings =
  async (): Promise<ListingsLatestResponseData> => {
    try {
      const response = await api.get<ListingsLatestResponseData>(
        "/v1/cryptocurrency/listings/latest?start=1&limit=5&convert=EUR",
      );

      console.log("API Listings SUCCESS:", response.data);
      return response.data;
    } catch (error) {
      console.error("API ERROR:", error);
      throw error; // important for React Query
    }
  };

export const getHistoricalCryptoData = async (): Promise<TickerResponse> => {
  try {
    const response = await axios.get<TickerResponse>(
      "https://api.coinpaprika.com/v1/tickers/btc-bitcoin/historical?start=2026-01-01&interval=1d",
    );
    console.log("TICKER API: ", response.data);
    return response.data;
  } catch (error) {
    console.error("TICKER API ERROR: ", error);
    throw error;
  }
};
