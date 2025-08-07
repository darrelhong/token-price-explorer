import {
  getAssetErc20ByChainAndSymbol,
  getAssetPriceInfo,
} from "@funkit/api-base";
import { useQuery } from "@tanstack/react-query";

const commonOptions = {
  apiKey: import.meta.env.VITE_FUN_API_KEY,
};

interface GetAssetErc20ByChainAndSymbolResponse {
  address: string;
  chain: string;
  decimals: number;
  name: string;
  symbol: string;
}

export function useGetAssetErc20({
  chainId,
  symbol,
}: {
  chainId: string;
  symbol: string;
}) {
  return useQuery({
    queryKey: ["getAssetErc20", chainId, symbol],
    queryFn: async () =>
      (await getAssetErc20ByChainAndSymbol({
        chainId,
        symbol,
        ...commonOptions,
      })) as GetAssetErc20ByChainAndSymbolResponse,
  });
}

interface GetAssetPriceInfoResponse {
  unitPrice: number;
  amount: number;
  total: number;
}

export function useGetAssetPriceInfo({
  chainId,
  assetTokenAddress,
}: {
  chainId: string;
  assetTokenAddress?: string;
}) {
  return useQuery({
    queryKey: ["getAssetPriceInfo", chainId, assetTokenAddress],
    queryFn: async () =>
      assetTokenAddress &&
      ((await getAssetPriceInfo({
        chainId,
        assetTokenAddress,
        ...commonOptions,
      })) as GetAssetPriceInfoResponse),

    enabled: !!assetTokenAddress,
  });
}
