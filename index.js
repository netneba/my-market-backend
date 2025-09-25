require("dotenv").config();
const express = require("express");
const cors = require("cors");
const Stripe = require("stripe");

const app = express();
const port =4242;

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

app.use(cors({origin:true }));
app.use(express.json());

app.get("/", (req, res) => {res.status(200).json({message:"Stripe running"});});


app.post("/payment/create", async (req, res) => {
  try {
    // const { total, currency = "usd" } = req.body;
    const total=req.query.total

    if (!total || total <= 0) {
      return res.status(400).json({ error: "Amount must be greater than 0" });
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(total),
      currency:"usd",
    });

    res.json({ clientSecret:paymentIntent.client_secret });
  } catch (err) {
    console.error("Payment error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
