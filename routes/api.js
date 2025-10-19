'use strict';


module.exports = function (app) {
const likeData = {}; // key: stock symbol, value: Set of IPs that liked

app.route('/api/stock-prices')
.get(async (req, res) => {
  try {
    let { stock, like } = req.query;
    const ip = req.ip;

    if (!stock) return res.json({ error: 'Stock symbol required' });

    // Normalize to array
    if (!Array.isArray(stock)) stock = [stock.toUpperCase()];
    else stock = stock.map(s => s.toUpperCase());

    // Step 1: Add likes
    stock.forEach(s => {
      if (!likeData[s]) likeData[s] = new Set();
      if (like === 'true') likeData[s].add(ip);
    });

    // Step 2: Fetch stock data
    const results = await Promise.all(
      stock.map(async s => {
        const response = await fetch(`https://stock-price-checker-proxy.freecodecamp.rocks/v1/stock/${s}/quote`);
        const data = await response.json();
        return {
          stock: data.symbol,
          price: data.latestPrice,
          likes: likeData[s].size
        };
      })
    );

    // Step 3: Return response
    if (results.length === 1) {
      return res.json({ stockData: results[0] });
    } else if (results.length === 2) {
      const rel_likes = results[0].likes - results[1].likes;
     

      return res.json({
        stockData: [
          { stock: results[0].stock, price: results[0].price, rel_likes: rel_likes},
          { stock: results[1].stock, price: results[1].price, rel_likes: rel_likes }
        ]
      });
    }

  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error fetching stock data' });
  }
});


};