import { useForm } from "@tanstack/react-form";
import { type SupportedSymbol, SUPPORTED_TOKENS_MAP } from "./constants/tokens";

const defaultFormValues: {
  sourceToken: SupportedSymbol;
  targetToken: SupportedSymbol;
} = {
  sourceToken: "USDC",
  targetToken: "USDT",
};

function App() {
  const form = useForm({
    defaultValues: defaultFormValues,
  });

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
        </form>
      </div>
    </>
  );
}

export default App;
