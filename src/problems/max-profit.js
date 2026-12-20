const stockPrice = [9, 7, 8, 5, 3, 7, 5, 3];


let minPrice = stockPrice[0];
let maxProfit = 0;

for (let i = 1; i < stockPrice.length; i++) {
  let currentPrice = stockPrice[i];
  minPrice = Math.min(minPrice, currentPrice);

  let potentialProfit = currentPrice - minPrice;

  maxProfit = Math.max(maxProfit, potentialProfit);
}

console.log("Buy on this price : ", minPrice);
console.log("Sell on this price : ", maxProfit);
