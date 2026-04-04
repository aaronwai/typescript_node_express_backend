import multer from "multer";
import { uploadDir } from "../constants";
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, file.fieldname + "-" + Date.now() + Math.random());
  },
});
const upload = multer({ storage: storage }).array("image");
export { upload as uploadImages };
