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
                  onChange={(e) => field.handleChange(e.target.valueAsNumber)}
                />
              </div>
            )}
          />
        </form>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <h4>Source token: {sourceToken}</h4>
            {sourceTokenPriceQuery.isPending ? (
              <p>Loading price...</p>
            ) : sourceTokenPriceQuery.isError ? (
              <p>Error loading price</p>
            ) : sourceTokenPriceQuery.data ? (
              <div>
                <p>
                  Price: ${sourceTokenPriceQuery.data.unitPrice} per{" "}
                  {sourceToken}
                </p>
                <p>
                  <strong>
                    ${usdAmount} ={" "}
                    {(usdAmount / sourceTokenPriceQuery.data.unitPrice).toFixed(
                      6
                    )}{" "}
                    {sourceToken}
                  </strong>
                </p>
              </div>
            ) : (
              <p>No price data available</p>
            )}
          </div>

          <div>
            <h4>Target token: {targetToken}</h4>
            {targetTokenPriceQuery.isPending ? (
              <p>Loading price...</p>
            ) : targetTokenPriceQuery.isError ? (
              <p>Error loading price</p>
            ) : targetTokenPriceQuery.data ? (
              <div>
                <p>
                  Price: $
                  {targetTokenPriceQuery.data.unitPrice.toLocaleString()} per{" "}
                  {targetToken}
                </p>
                <p>
                  <strong>
                    ${usdAmount} ={" "}
                    {(usdAmount / targetTokenPriceQuery.data.unitPrice).toFixed(
                      6
                    )}{" "}
                    {targetToken}
                  </strong>
                </p>
              </div>
            ) : (
              <p>No price data available</p>
            )}
          </div>
        </div>

        {/* Exchange Rate Comparison */}
        {sourceTokenPriceQuery.data && targetTokenPriceQuery.data && (
          <div>
            <h3>Exchange Rate</h3>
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
          </div>
        )}
      </div>
    </>
  );
}

export default App;
