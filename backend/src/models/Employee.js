const { DataTypes } = require("sequelize");

module.exports = (sequelize) =>
  sequelize.define(
    "Employee",
    {
      employee_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      name:        { type: DataTypes.STRING(150), allowNull: false },
      position:    { type: DataTypes.STRING(100) },
    },
    { tableName: "employees", timestamps: false }
  );
