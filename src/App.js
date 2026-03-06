import React from 'react';
import { useState } from 'react';
import './App.css';

const blockNegativeNumbers = (e) => {
  if (e.key === '-' || e.key === 'e' || e.key === 'E') {
    e.preventDefault();
  }
};

const App =() => {
  const [initialstockPrice, setInitialstockPrice] = useState('');
  const [currentstockPrice, setCurrentstockPrice] = useState('');
  const [quantity, setQuantity] = useState('');
  const [result, setResult] = useState('');

  const calculateProfitOrLoss =() => {
    const initialPrice = parseFloat(initialstockPrice);
    const currentPrice = parseFloat(currentstockPrice);
    const qty = parseFloat(quantity);

    if (isNaN(initialPrice) || isNaN(currentPrice) || isNaN(qty)) {
      setResult('Please enter valid numbers for all fields.');
      return;
    }
     if (initialPrice === currentPrice) {
      setResult('No profit or loss — prices are equal.');
      return;
    }
     if (initialPrice > currentPrice) {
      const loss = (initialPrice - currentPrice) * qty;
      const lossPercentage = ((initialPrice - currentPrice) / initialPrice) * 100;
      setResult(
        `You have a loss of ₹${loss.toFixed(2)} (${lossPercentage.toFixed(2)}%)`
      );
    } else {
      const profit = (currentPrice - initialPrice) * qty;
      const profitPercentage = ((currentPrice - initialPrice) / initialPrice) * 100;
      setResult(
        `You have a profit of ₹${profit.toFixed(2)} (${profitPercentage.toFixed(2)}%)`
      );
    }
  };
return (
  <div className='container'>
    <h1>Stock Profit and Loss Calculator</h1>
    <input type="number" placeholder='Initial Stock Price' value={initialstockPrice} min="0" onKeyDown={blockNegativeNumbers} onChange={(e) => setInitialstockPrice(e.target.value)} />

    <input type="number" placeholder='Current Stock Price' value={currentstockPrice} min="0" onKeyDown={blockNegativeNumbers} onChange={(e) => setCurrentstockPrice(e.target.value)} />

    <input type="number" placeholder='Quantity of Stocks' value={quantity} min="0" onKeyDown={blockNegativeNumbers}onChange={(e) => setQuantity(e.target.value)} />
    
    <button onClick={calculateProfitOrLoss}>Calculate</button>
    {result && <p>{result}</p>}
  </div>
);  
};






export default App