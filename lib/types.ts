export interface ListingsLatestResponseData {
  data: ListingsLatestData[];
  status: Status;
}

interface Status {
  timestamp: string;
  error_code: number;
  error_message: string;
  elapsed: number;
  credit_count: number;
}

interface ListingsLatestData {
  id: number;
  name: string;
  symbol: string;
  slug: string;
  cmc_rank?: number;
  num_market_pairs: number;
  circulating_supply: number;
  total_supply: number;
  max_supply: number;
  infinite_supply: boolean;
  last_updated: string;
  date_added: string;
  tags: string[];
  platform: null;
  self_reported_circulating_supply?: null;
  self_reported_market_cap?: null;
  minted_market_cap: number;
  quote: Quote;
}

interface Quote {
  EUR: QuoteEUR;
}

interface QuoteEUR {
  price: number;
  volume_24h: number;
  volume_change_24h: number;
  percent_change_1h: number;
  percent_change_24h: number;
  percent_change_7d: number;
  percent_change_30d: number;
  percent_change_60d: number;
  percent_change_90d: number;
  market_cap: number;
  market_cap_dominance: number;
  fully_diluted_market_cap: number;
  tvl: number;
  last_updated: string;
}

export interface CryptoInfoResponse {
  status: Status;
  data: Record<string, CryptoInfo>;
}

export interface CryptoInfo {
  id: number;
  name: string;
  symbol: string;
  category: string;
  description: string;
  slug: string;
  logo: string;
  subreddit: string;
  notice: string;
  tags: string[];
  "tag-names": string[];
  "tag-groups": string[];
  urls: Urls;
  platform: Platform | null;
  date_added: string;
  twitter_username: string;
  is_hidden: number;
  date_launched: string;
  contract_address: string[];
  self_reported_circulating_supply: number | null;
  self_reported_tags: string[] | null;
  self_reported_market_cap: number | null;
  infinite_supply: boolean;
}

export interface Urls {
  website: string[];
  twitter: string[];
  message_board: string[];
  chat: string[];
  facebook: string[];
  explorer: string[];
  reddit: string[];
  technical_doc: string[];
  source_code: string[];
  announcement: string[];
}

export interface Platform {
  id: number;
  name: string;
  symbol: string;
  slug: string;
  token_address: string;
}

interface TickerResponseData {
  timestamp: string;
  price: number;
  volume_24h: number;
  market_cap: number;
}

export type TickerResponse = TickerResponseData[];
