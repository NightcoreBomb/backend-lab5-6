const { buildSchema } = require('graphql');
const Contract = require('../models/contract');

// 1. Опис схеми (SDL)
const schema = buildSchema(`
    type Contract {
        id: ID!
        clientName: String!
        contractType: String!
        validityPeriod: String!
        createdAt: String
        updatedAt: String
    }

    type Query {
        getAllContracts: [Contract]
        getContract(id: ID!): Contract
    }

    type Mutation {
        createContract(clientName: String!, contractType: String!, validityPeriod: String!): Contract
        updateContract(id: ID!, clientName: String, contractType: String, validityPeriod: String): Contract
        deleteContract(id: ID!): Boolean
    }
`);

// 2. Резолвери (Resolvers) - функції, які виконують запити
const root = {
    // Queries (Читання)
    getAllContracts: async () => {
        try {
            return await Contract.find().sort({ createdAt: -1 });
        } catch (error) { throw error; }
    },
    getContract: async ({ id }) => {
        try {
            return await Contract.findById(id);
        } catch (error) { throw error; }
    },
    
    // Mutations (Створення, Оновлення, Видалення)
    createContract: async (args) => {
        try {
            const contract = new Contract({
                clientName: args.clientName,
                contractType: args.contractType,
                validityPeriod: args.validityPeriod
            });
            return await contract.save();
        } catch (error) { throw error; }
    },
    updateContract: async (args) => {
        try {
            const { id, ...updateData } = args;
            return await Contract.findByIdAndUpdate(id, updateData, { new: true });
        } catch (error) { throw error; }
    },
    deleteContract: async ({ id }) => {
        try {
            const result = await Contract.findByIdAndDelete(id);
            return !!result; // Повертає true, якщо видалено успішно
        } catch (error) { throw error; }
    }
};

module.exports = { schema, root };