const mongoose=require("mongoose");
const schema=mongoose.Schema;

const productSchema = new schema({
  
  nomproduit:String,
  imageproduit:String,
  description:String,
  prix:Number,
  taille:String, enum: [
 "S",
 "M",
 "L"
],
  categorie:String, enum: [
 "Robe Soirée",
 "Robe Traditionnelle",
 "Robe de Marriée",
 "Abaya"

],
  quantité: Number,


});

const Product = mongoose.model('Product', productSchema);
module.exports=Product