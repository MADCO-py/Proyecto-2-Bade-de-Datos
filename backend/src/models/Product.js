const { DataTypes } = require("sequelize");

module.exports = (sequelize) =>
  sequelize.define(
    "Product",
    {
      product_id:  { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      name:        { type: DataTypes.STRING(150), allowNull: false },
      description: { type: DataTypes.TEXT },
      price:       { type: DataTypes.DECIMAL(10, 2), allowNull: false },
      stock:       { type: DataTypes.INTEGER, allowNull: false },
      category_id: { type: DataTypes.INTEGER, allowNull: false },
      supplier_id: { type: DataTypes.INTEGER, allowNull: false },
    },
    { tableName: "products", timestamps: false }
  );
