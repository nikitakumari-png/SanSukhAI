// controllers/pricingController.js
exports.getPrice = (req, res) => {
  const { service } = req.query;
  let price = 0;

  if (service === "logo") price = 10;
  else if (service === "ppt") price = 5;
  else if (service === "chatbot") price = 10;

  res.json({ service, price });
};
