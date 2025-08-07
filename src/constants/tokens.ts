
export type SupportedSymbol = "USDC" | "USDT" | "ETH" | "WBTC";

export const SUPPORTED_TOKENS_MAP: Record<
  SupportedSymbol,
  { symbol: string; chainId: string; chainName: string }
> = {
  USDC: { symbol: "USDC", chainId: "1", chainName: "Ethereum" },
  USDT: { symbol: "USDT", chainId: "137", chainName: "Polygon" },
  ETH: { symbol: "ETH", chainId: "8453", chainName: "Base" },
  WBTC: { symbol: "WBTC", chainId: "1", chainName: "Ethereum" },
};
