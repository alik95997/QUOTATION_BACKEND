import Invoice from "../models/Invoice.js";

export const createInvoice = async (req, res) => {
  try {
    const body = req.body;
    const invoice = await Invoice.create(body);
    res.status(201).json(invoice);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

