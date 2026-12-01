const mongoose = require('mongoose');
const ItemSchema = new mongoose.Schema({
  name:{type:String,required:true,trim:true}, category:{type:String,required:true}, description:{type:String,required:true},
  location:{type:String,required:true}, date:{type:Date,required:true}, type:{type:String,enum:['lost','found'],required:true},
  imageUrl:{type:String,default:''}, status:{type:String,enum:['open','claimed','returned'],default:'open'},
  owner:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true}
},{timestamps:true});
module.exports = mongoose.model('Item',ItemSchema);
