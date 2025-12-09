import { model, Schema } from "mongoose";

const spiceSchema = new Schema({
    name: String,
    price: Schema.Types.Double
})

const Spice = model("Spice", spiceSchema)

export default Spice