import { useForm, useStore } from "@tanstack/react-form";
import { type SupportedSymbol, SUPPORTED_TOKENS_MAP } from "./constants/tokens";
import { useGetAssetErc20, useGetAssetPriceInfo } from "./queries";

const defaultFormValues: {
  sourceToken: SupportedSymbol;
  targetToken: SupportedSymbol;
  usdAmount: number;
} = {
  sourceToken: "USDC",
  targetToken: "USDT",
  usdAmount: 1000,
};

function App() {
  const form = useForm({
    defaultValues: defaultFormValues,
  });

  const sourceToken = useStore(form.store, (state) => state.values.sourceToken);
  const sourceTokenQuery = useGetAssetErc20({
    chainId: SUPPORTED_TOKENS_MAP[sourceToken].chainId,
    symbol: sourceToken,
  });

  const targetToken = useStore(form.store, (state) => state.values.targetToken);
  const targetTokenQuery = useGetAssetErc20({
    chainId: SUPPORTED_TOKENS_MAP[targetToken].chainId,
    symbol: targetToken,
  });

  const sourceTokenPriceQuery = useGetAssetPriceInfo({
    chainId: SUPPORTED_TOKENS_MAP[sourceToken].chainId,
    assetTokenAddress: sourceTokenQuery.data?.address,
  });

  const targetTokenPriceQuery = useGetAssetPriceInfo({
    chainId: SUPPORTED_TOKENS_MAP[targetToken].chainId,
    assetTokenAddress: targetTokenQuery.data?.address,
  });

  const usdAmount = useStore(form.store, (state) => state.values.usdAmount);

  return (
    <>
      <div>
        <h1>Token Price Explorer</h1>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
          }}
        >
          <form.Field
            name="sourceToken"
            children={(field) => (
              <div>
                <label htmlFor={field.name}>Source Token</label>
                <select
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) =>
                    field.handleChange(e.target.value as SupportedSymbol)
                  }
                >
                  {Object.entries(SUPPORTED_TOKENS_MAP).map(
                    ([symbol, token]) => (
                      <option key={symbol} value={symbol}>
                        {token.symbol} ({token.chainName})
                      </option>
                    )
                  )}
                </select>
              </div>
            )}
          />

          <form.Field
            name="targetToken"
            children={(field) => (
              <div>
                <label htmlFor={field.name}>Target Token</label>
                <select
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) =>
                    field.handleChange(e.target.value as SupportedSymbol)
                  }
                >
                  {Object.entries(SUPPORTED_TOKENS_MAP).map(
                    ([symbol, token]) => (
                      <option key={symbol} value={symbol}>
                        {token.symbol} ({token.chainName})
                      </option>
                    )
                  )}
                </select>
              </div>
            )}
          />

          <form.Field
            name="usdAmount"
            children={(field) => (
              <div>
                <label htmlFor={field.name}>USD Amount</label>
                <input
                  type="number"
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) =>
                    field.handleChange(e.target.valueAsNumber)
                  }
                />
              </div>
            )}
          />
        </form>
      </div>
    </>
  );
}

export default App;
