const { DataTypes } = require("sequelize");

module.exports = (sequelize) =>
  sequelize.define(
    "SaleDetail",
    {
      detail_id:  { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      sale_id:    { type: DataTypes.INTEGER, allowNull: false },
      product_id: { type: DataTypes.INTEGER, allowNull: false },
      quantity:   { type: DataTypes.INTEGER, allowNull: false },
      price:      { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    },
    { tableName: "sale_details", timestamps: false }
  );
