const repo = require("../repositories/reportRepository");

module.exports = {

  getSales: async (req, res) => {
    const data = await repo.getSalesWithDetails();
    res.json(data);
  },

  getProducts: async (req, res) => {
    const data = await repo.getProductsFull();
    res.json(data);
  },

  getTopProducts: async (req, res) => {
    const data = await repo.getTopProducts();
    res.json(data);
  },

  getExpensiveSales: async (req, res) => {
    const data = await repo.getExpensiveSales();
    res.json(data);
  },

  getCTE: async (req, res) => {
    const data = await repo.getSalesCTE();
    res.json(data);
  },

  getView: async (req, res) => {
    const data = await repo.getSalesFromView();
    res.json(data);
  }

};