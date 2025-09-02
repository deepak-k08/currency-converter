import { useState, useEffect } from "react";
import InputBox from "./components/InputBox";
import useCurrencyInfo from "./hooks/useCurrencyInfo";

function App() {
  const [amount, setAmount] = useState(0);
  const [convertedAmount, setConvertedAmount] = useState(0);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");

  const currencyInfo = useCurrencyInfo(from);
  const options = Object.keys(currencyInfo);

  const swap = () => {
    setFrom(to);
    setTo(from);
    setConvertedAmount(amount);
    setAmount(convertedAmount);
  };

  useEffect(() => {
    const rate = currencyInfo?.[to];
    if (rate == null) return;
    setConvertedAmount(Number(amount) * rate);
  }, [amount, to, currencyInfo]);

  return (
    <div
      className="w-full h-screen flex justify-center items-center bg-cover bg-no-repeat relative"
      style={{
        backgroundImage: "url('/bg.jpeg')",
      }}
    >

      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

      <div className="w-full relative z-10">
        <div className="w-full max-w-md mx-auto p-6 rounded-2xl bg-white/20 backdrop-blur-xl shadow-xl border border-white/30 relative overflow-hidden transition hover:shadow-2xl">
       
          <div className="absolute inset-0 rounded-2xl pointer-events-none border border-transparent bg-gradient-to-tr from-blue-500/30 via-purple-500/30 to-pink-500/30"></div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
            }}
            className="relative z-10"
          >
  
            <div className="w-full mb-1">
              <InputBox
                label="From"
                amount={amount}
                currencyOptions={options}
                onCurrencyChange={(currency) => setFrom(currency)}
                selectCurrency={from}
                onAmountChange={(amt) => setAmount(amt)}
              />
            </div>

            {/* Swap Button */}
            <div className="relative w-full h-0.5">
              <button
                type="button"
                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-3 py-2 shadow-lg hover:scale-110 active:rotate-180 transition-transform"
                onClick={swap}
              >
                ⟳
              </button>
            </div>

        
            <div className="w-full mt-1 mb-4">
              <InputBox
                label="To"
                amount={convertedAmount}
                currencyOptions={options}
                onCurrencyChange={(currency) => setTo(currency)}
                selectCurrency={to}
                amountDisable
              />
            </div>

        
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold px-4 py-3 rounded-xl shadow-lg hover:opacity-90 transition"
            >
              Convert {from.toUpperCase()} to {to.toUpperCase()}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
