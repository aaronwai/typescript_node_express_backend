import mongoose from "mongoose";
import { CarDoc } from "./car";

interface SaleAttrs {
  salePrice: number;
  saleDate: string;
  profite: number;
  carDoc: CarDoc;
}
export interface SaleDoc extends mongoose.Document {
  salePrice: number;
  saleDate: string;
  profite: number;
  carDoc: CarDoc;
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
  profite: {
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
