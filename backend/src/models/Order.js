import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  orderId: { type: String, unique: true, required: true },
  deviceType: String,
  brand: String,
  model: String,
  issue: String,
  address: String,
  status: { 
    type: String, 
    enum: ['Pending', 'In Progress', 'Completed', 'Cancelled'], 
    default: 'Pending' 
  },
  price: Number,
}, { timestamps: true });

export default mongoose.model('Order', orderSchema);