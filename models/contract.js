const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Схема для Варіанту 16: Договори
const contractSchema = new Schema({
  clientName: { 
    type: String, 
    required: true 
  },
  contractType: { 
    type: String, 
    required: true 
  },
  validityPeriod: { 
    type: String, 
    required: true 
  }
}, { timestamps: true }); // Автоматично додасть createdAt та updatedAt

const Contract = mongoose.model('Contract', contractSchema);
module.exports = Contract;