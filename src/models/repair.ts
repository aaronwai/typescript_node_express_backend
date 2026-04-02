import mongoose from "mongoose";
import { RepairType } from "../common";
interface RepairAttrs {
  description: string;
  Totalcost: number;
  type: RepairType;
}
export interface RepairDoc extends mongoose.Document {
  description: string;
  Totalcost: number;
  type: RepairType;
}
interface RepairModel extends mongoose.Model<RepairDoc> {
  build(attrs: RepairAttrs): RepairDoc;
}
const repairSchema = new mongoose.Schema({
  description: {
    type: String,
    required: true,
  },
  Totalcost: {
    type: Number,
    required: true,
  },
  type: {
    type: String,
    required: true,
    enum: Object.values(RepairType),
  },
});

repairSchema.statics.build = (attrs: RepairAttrs) => {
  return new Repair(attrs);
};
const Repair = mongoose.model("Repair", repairSchema);
export default Repair;
