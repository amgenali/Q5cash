
const products = [
  { id: "pubg-60uc", title: "شدات PUBG 60 UC", price: 1.99, currency: "USD" },
  { id: "itunes-10-us", title: "iTunes $10 (US)", price: 9.99, currency: "USD" },
  { id: "gplay-25", title: "Google Play $25", price: 24.99, currency: "USD" }
];

module.exports = (req, res) => {
  res.status(200).json(products);
};
