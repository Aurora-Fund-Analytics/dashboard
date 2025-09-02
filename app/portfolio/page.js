"use client";
import { useEffect, useState } from "react";
import { getPortfolio, buyStock, sellStock, latestPrice } from "@/lib/api";
import Navbar from "@/components/Navbar";

export default function PortfolioPage() {
  const [portfolio, setPortfolio] = useState(null);
  const [symbol, setSymbol] = useState("AAPL");
  const [qty, setQty] = useState(1);
  const [price, setPrice] = useState(null);

  useEffect(() => {
    getPortfolio().then(setPortfolio);
  }, []);

  const refreshPrice = async () => {
    const data = await latestPrice(symbol);
    setPrice(data.close);
  };

  const handleBuy = async () => {
    await buyStock(symbol, qty);
    setPortfolio(await getPortfolio());
  };

  const handleSell = async () => {
    await sellStock(symbol, qty);
    setPortfolio(await getPortfolio());
  };

  return (
    <main>
      <Navbar />
      <div className="p-8">
        <h2 className="text-2xl font-bold">Your Portfolio</h2>
        {portfolio && (
          <div className="bg-white rounded-xl shadow p-6 my-4">
            <p>💰 Cash: ${portfolio.cash_balance.toFixed(2)}</p>
            <p>📦 Holdings:</p>
            <ul>
              {Object.entries(portfolio.holdings || {}).map(([sym, q]) => (
                <li key={sym}>{sym}: {q}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="bg-gray-100 p-6 rounded-xl">
          <h3 className="font-bold mb-2">Trade</h3>
          <input
            className="border p-2 mr-2"
            placeholder="Symbol"
            value={symbol}
            onChange={(e)=>setSymbol(e.target.value)}
          />
          <input
            type="number"
            className="border p-2 mr-2"
            value={qty}
            onChange={(e)=>setQty(parseInt(e.target.value))}
          />
          <button
            className="bg-green-600 text-white px-3 py-2 rounded mr-2"
            onClick={handleBuy}
          >
            Buy
          </button>
          <button
            className="bg-red-600 text-white px-3 py-2 rounded"
            onClick={handleSell}
          >
            Sell
          </button>
          <div className="mt-3">
            <button
              onClick={refreshPrice}
              className="text-blue-500 underline"
            >
              Check Latest Price
            </button>
            {price && <p className="mt-2">Current {symbol} Price: ${price}</p>}
          </div>
        </div>
      </div>
    </main>
  );
}
