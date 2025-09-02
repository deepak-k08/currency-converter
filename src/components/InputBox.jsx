import React, { useId } from "react";

function InputBox({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  selectCurrency = "usd",
  currencyOptions = [],
  amountDisable = false,
  currencyDisable = false,
  className = "",
}) {
  const amountInputId = useId();

  return (
    <div className={`bg-white/70 p-3 rounded-lg text-sm flex ${className} `}>
      <div className="w-1/2">
        <label
          htmlFor={amountInputId}
          className="text-black/60 mb-2 inline-block font-medium"
        >
          {label}
        </label>
        <input
          id={amountInputId}
          className="outline-none w-full bg-transparent py-2 px-3 rounded-md border focus:border-blue-500 focus:ring-2 focus:ring-blue-300 transition"
          type="number"
          placeholder="Amount"
          value={amount === 0 ? "0" : amount === "" ? "" : amount}
          min="0"
          onFocus={(e) => {
            if (amount === 0) {
              onAmountChange("");
            }
          }}
          onBlur={(e) => {
            if (amount === "" || amount == null) {
              onAmountChange(0);
            }
          }}
          onChange={(e) => {
            const val = e.target.value;
            if (val === "") {
              onAmountChange("");
            } else {
              onAmountChange(Number(val));
            }
          }}
          disabled={amountDisable}
        />
      </div>
      <div className="w-1/2 flex flex-wrap justify-end text-right">
        <p className="text-black/60 mb-2 w-full font-medium">Currency Type</p>
        <select
          className="rounded-lg px-2 py-2 bg-gray-100 cursor-pointer outline-none border focus:border-blue-500 focus:ring-2 focus:ring-blue-300 transition"
          value={selectCurrency}
          disabled={currencyDisable}
          onChange={(e) =>
            onCurrencyChange && onCurrencyChange(e.target.value)
          }
        >
          {currencyOptions.map((currency) => (
            <option key={currency} value={currency}>
              {currency}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default InputBox;
