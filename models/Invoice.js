import mongoose from "mongoose";

const invoiceSchema = new mongoose.Schema(
  {
    customerName: { type: String, require: true },
    companyName: { type: String, require: true },
    address: { type: String, require: true },
    city: { type: String, require: true },
    state: { type: String, require: true },
    postalCode: { type: String, require: true },
    email: { type: String, require: true },
    phone: { type: String, require: true },
    specialInstruction: { type: String, require: true },
    OrderSource: { type: String, require: true },
    orderDate: { type: Date, require: true },
    deliveryAddress: { type: String, require: true },
    issueDate: { type: Date, require: true },
    dueDate: { type: Date, require: true },
    paymentMethod: { type: String, require: true },
    advance: { type: Number, require: true },
    terms: { type: String, require: true },
    products: [
      {
        productName: { type: String, required: true },
        category: { type: String },
        unitMeasure: { type: String },
        quantity: { type: Number, required: true },
        cityProduct: { type: String },
        phoneProduct: { type: String },
        unitPrice: { type: Number, required: true },
      },
    ],
    subTotal: { type: Number, require: true },
    discountPercent: { type: Number, required: true, default: 0 },
    totalDiscount: { type: Number, required: true, default: 0 },
    taxPercent: { type: Number, required: true, default: 0 },
    totalTax: { type: Number, required: true, default: 0 },
    grandTotal: { type: Number, required: true },
  },
  { timestamps: true },
);

const Invoice = mongoose.model("Invoice", invoiceSchema);
export default Invoice;
