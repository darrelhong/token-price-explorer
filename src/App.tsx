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
      <div className="container mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">Token Price Explorer</h1>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
          }}
        >
          <div className="grid grid-cols-2 gap-4 mb-6">
            <form.Field
              name="sourceToken"
              children={(field) => (
                <div className="grid">
                  <label htmlFor={field.name}>Source token</label>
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
                <div className="grid">
                  <label htmlFor={field.name}>Target token</label>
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
          </div>

          <form.Field
            name="usdAmount"
            validators={{
              onChange: ({ value }) => {
                if (!value || value < 0) {
                  return "Enter a valid amount";
                }
              },
            }}
            children={(field) => (
              <div className="grid mb-4">
                <label htmlFor={field.name}>USD amount</label>
                <input
                  className={`${
                    field.state.meta.errors.length
                      ? "border-red-500 focus:ring-red-500"
                      : ""
                  }`}
                  type="number"
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.valueAsNumber)}
                />
              </div>
            )}
          />
        </form>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="rounded-md bg-zinc-200 p-4">
            <h4 className="text-md font-bold">{sourceToken}</h4>
            {sourceTokenPriceQuery.isPending ? (
              <p>Loading price...</p>
            ) : sourceTokenPriceQuery.isError ? (
              <p>Error loading price</p>
            ) : sourceTokenPriceQuery.data ? (
              <div>
                <p>
                  Rate: ${sourceTokenPriceQuery.data.unitPrice.toLocaleString()}{" "}
                  per {sourceToken}
                </p>
                {usdAmount > 0 && (
                  <p className="font-medium">
                    Amount: ${usdAmount} ={" "}
                    {(usdAmount / sourceTokenPriceQuery.data.unitPrice).toFixed(
                      6
                    )}{" "}
                    {sourceToken}
                  </p>
                )}
              </div>
            ) : (
              <p>No price data available</p>
            )}
          </div>

          <div className="rounded-md bg-zinc-200 p-4">
            <h4 className="text-md font-bold">{targetToken}</h4>
            {targetTokenPriceQuery.isPending ? (
              <p>Loading price...</p>
            ) : targetTokenPriceQuery.isError ? (
              <p>Error loading price</p>
            ) : targetTokenPriceQuery.data ? (
              <div>
                <p>
                  Rate: ${targetTokenPriceQuery.data.unitPrice.toLocaleString()}{" "}
                  per {targetToken}
                </p>
                {usdAmount > 0 && (
                  <p className="font-medium">
                    Amount: ${usdAmount} ={" "}
                    {(usdAmount / targetTokenPriceQuery.data.unitPrice).toFixed(
                      6
                    )}{" "}
                    {targetToken}
                  </p>
                )}
              </div>
            ) : (
              <p>No price data available</p>
            )}
          </div>
        </div>

        {/* Exchange Rate Comparison */}
        <div className="p-4 bg-amber-100 rounded-md">
          {sourceTokenPriceQuery.data && targetTokenPriceQuery.data && (
            <>
              <h3 className="text-lg font-bold">Exchange Rate</h3>
              <p>
                1 {sourceToken} ={" "}
                {(
                  sourceTokenPriceQuery.data.unitPrice /
                  targetTokenPriceQuery.data.unitPrice
                ).toFixed(6)}{" "}
                {targetToken}
              </p>
              <p>
                1 {targetToken} ={" "}
                {(
                  targetTokenPriceQuery.data.unitPrice /
                  sourceTokenPriceQuery.data.unitPrice
                ).toFixed(6)}{" "}
                {sourceToken}
              </p>
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default App;
