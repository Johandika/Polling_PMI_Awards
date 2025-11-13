'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Question extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Question.hasMany(models.Answer, {
        foreignKey: 'questionId',
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      });
    }
  }
  Question.init({
    text: DataTypes.STRING,
    answer_type: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Question',
  });
  return Question;
};