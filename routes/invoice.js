import express from "express";
import { createInvoice } from "../controllers/invoiceController.js";
const router = express.Router();

router.post("/", createInvoice);
// router.get("/", getInvoices);

export default router;
