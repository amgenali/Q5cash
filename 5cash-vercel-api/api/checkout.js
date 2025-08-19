
const Stripe = require("stripe");

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }
  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const { items } = req.body || {};

    // Basic items fallback if not provided
    const line_items = (items && Array.isArray(items) && items.length) ? items.map(it => ({
      price_data: {
        currency: "usd",
        product_data: { name: it.name || "Item" },
        unit_amount: Math.round((it.amount || 1) * 100)
      },
      quantity: it.quantity || 1
    })) : [{
      price_data: {
        currency: "usd",
        product_data: { name: "Test Product" },
        unit_amount: 200
      },
      quantity: 1
    }];

    const success = (process.env.FRONTEND_URL || "http://localhost:5173") + "/account?status=success";
    const cancel = (process.env.FRONTEND_URL || "http://localhost:5173") + "/cart?status=cancel";

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items,
      success_url: success,
      cancel_url: cancel
    });

    res.status(200).json({ url: session.url });
  } catch (e) {
    console.error("checkout error:", e);
    res.status(500).json({ message: e.message });
  }
};
