const { DataTypes } = require("sequelize");

module.exports = (sequelize) =>
  sequelize.define(
    "User",
    {
      user_id:       { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      username:      { type: DataTypes.STRING(100), allowNull: false, unique: true },
      password_hash: { type: DataTypes.STRING(255), allowNull: false },
      rol:           {
        type: DataTypes.STRING(50),
        allowNull: false,
        validate: { isIn: [["admin", "gerente", "vendedor", "bodeguero", "cliente"]] },
      },
      customer_id:   { type: DataTypes.INTEGER, allowNull: true },
    },
    { tableName: "users", timestamps: false }
  );
