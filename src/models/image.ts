import mongoose from "mongoose";

interface ImageAttrs {
  name: string;
  img: {
    data: Buffer;
    contentType: string;
  };
  src?: string;
}
export interface ImageDoc extends mongoose.Document {
  name: string;
  img: {
    data: Buffer;
    contentType: string;
  };
  src?: string;
}

interface ImageModel extends mongoose.Model<ImageDoc> {
  build(attrs: ImageAttrs): ImageDoc;
}

const imageSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  img: {
    data: { type: Buffer },
    contentType: String,
  },
  src: {
    type: String,
  },
});

imageSchema.pre("save", async function () {
  const doc = this as unknown as ImageDoc;

  const img = doc.get("img");
  const base64 = img.data.toString("base64");
  const src = `data:${img.contentType};base64,${base64}`;

  doc.set("src", src);
});
imageSchema.statics.build = (attrs: ImageAttrs) => {
  return new Image(attrs);
};
const Image = mongoose.model<ImageDoc, ImageModel>("Image", imageSchema);
export default Image;
