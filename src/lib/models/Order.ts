import { Schema, models, model } from "mongoose";

const OrderItemSchema = new Schema(
  {
    slug: String,
    name: String,
    size: String,
    color: String,
    price: Number,
    quantity: Number,
  },
  { _id: false }
);

const OrderSchema = new Schema(
  {
    items: { type: [OrderItemSchema], required: true },
    promoCode: { type: String },
    discountPercent: { type: Number, default: 0 },
    subtotal: { type: Number, required: true },
    total: { type: Number, required: true },
    customer: {
      name: { type: String, required: true },
      email: { type: String, required: true },
      address: { type: String, required: true },
      city: { type: String, required: true },
    },
    createdAt: { type: Date, default: Date.now },
  },
  { collection: "orders" }
);

export default models.Order || model("Order", OrderSchema);