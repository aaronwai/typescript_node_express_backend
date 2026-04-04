import mongoose from "mongoose";
import { CarDoc } from "./car";

interface SaleAttrs {
  salePrice: number;
  saleDate: string;
  profit: number;
  car: CarDoc;
}
export interface SaleDoc extends mongoose.Document {
  salePrice: number;
  saleDate: string;
  profit: number;
  car: CarDoc;
}
interface SaleModel extends mongoose.Model<SaleDoc> {
  build(attrs: SaleAttrs): SaleDoc;
}

const saleSchema = new mongoose.Schema({
  salePrice: {
    type: Number,
    required: true,
  },
  saleDate: {
    type: String,
    required: true,
  },
  profit: {
    type: Number,
    required: true,
  },
  car: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Car",
    required: true,
  },
});
saleSchema.statics.build = (attrs: SaleAttrs) => {
  return new Sale(attrs);
};
const Sale = mongoose.model<SaleDoc, SaleModel>("Sale", saleSchema);
export default Sale;
