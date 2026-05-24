const { DataTypes } = require("sequelize");

module.exports = (sequelize) =>
  sequelize.define(
    "Sale",
    {
      sale_id:     { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      customer_id: { type: DataTypes.INTEGER, allowNull: false },
      employee_id: { type: DataTypes.INTEGER, allowNull: false },
      sale_date:   { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
      total:       { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    },
    { tableName: "sales", timestamps: false }
  );
