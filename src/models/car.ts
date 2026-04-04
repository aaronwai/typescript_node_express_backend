import mongoose from "mongoose";
import { CarState } from "../common/types/car-state";
import { ImageDoc } from "./image";
import { RepairDoc } from "./repair";
import { SaleDoc } from "./sale";
import { UserDoc } from "./user";
interface CarAttrs {
  make: string;
  purchasePrice: number;
  purchaseDate: string;
  state?: CarState;
  pictures: Array<ImageDoc>;
  repairs?: Array<RepairDoc>;
  sales?: Array<SaleDoc>;
  user: UserDoc | string;
}
export interface CarDoc extends mongoose.Document {
  make: string;
  purchasePrice: number;
  purchaseDate: string;
  state?: CarState;
  pictures: Array<ImageDoc>;
  repairs?: Array<RepairDoc>;
  sales?: Array<SaleDoc>;
  user: UserDoc | string;
}

interface CarModel extends mongoose.Model<CarDoc> {
  build(attrs: CarAttrs): CarDoc;
}
const carSchema = new mongoose.Schema({
  make: {
    type: String,
    required: true,
  },
  purchasePrice: {
    type: Number,
    required: true,
  },
  purchaseDate: {
    type: String,
    required: true,
  },
  repairs: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Repair",
    },
  ],
  state: {
    type: String,
    required: true,
    enum: Object.values(CarState),
    default: CarState.Available,
  },
  pictures: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Image",
      required: true,
    },
  ],
  sale: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Sale",
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
});

carSchema.statics.build = (attrs: CarAttrs) => {
  return new Car(attrs);
};
const Car = mongoose.model<CarDoc, CarModel>("Car", carSchema);
export default Car;
