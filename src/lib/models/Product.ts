import mongoose, { Schema, models, model } from "mongoose";

const ReviewSchema = new Schema(
  {
    author: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true },
    date: { type: String, required: true },
  },
  { _id: false }
);

const VariantSchema = new Schema(
  {
    size: { type: String, required: true },
    color: { type: String, required: true },
    colorHex: { type: String, required: true },
    stock: { type: Number, required: true, default: 0 },
  },
  { _id: false }
);

const ProductSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    category: { type: String, required: true },
    tagline: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    compareAtPrice: { type: Number },
    palette: { type: [String], required: true },
    image: { type: String },
    variants: { type: [VariantSchema], required: true },
    reviews: { type: [ReviewSchema], default: [] },
    materials: { type: [String], default: [] },
    featured: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now },
  },
  { collection: "products" }
);

export interface IReview {
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface IVariant {
  size: string;
  color: string;
  colorHex: string;
  stock: number;
}

export interface IProduct {
  _id: string;
  slug: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  palette: string[];
  image?: string;
  variants: IVariant[];
  reviews: IReview[];
  materials: string[];
  featured: boolean;
}

export default models.Product || model("Product", ProductSchema);
export type ProductDoc = mongoose.Document & IProduct;