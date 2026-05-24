const { DataTypes } = require("sequelize");

module.exports = (sequelize) =>
  sequelize.define(
    "Customer",
    {
      customer_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      name:        { type: DataTypes.STRING(150), allowNull: false },
      email:       { type: DataTypes.STRING(150) },
      phone:       { type: DataTypes.STRING(20) },
    },
    { tableName: "customers", timestamps: false }
  );
