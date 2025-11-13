"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      "Employees",
      [
        { name: "Andika", createdAt: new Date(), updatedAt: new Date() },
        {
          name: "Andrian Naufal",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Aries Munandar",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Bahrainsyah Oksareinaldi",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Glenity Marchella Siauw",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Haifa Mandalika",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        { name: "Heru Saputro", createdAt: new Date(), updatedAt: new Date() },
        { name: "Imam Apandi", createdAt: new Date(), updatedAt: new Date() },
        {
          name: "Indekstrius Dachi",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        { name: "Jemmy Hasan", createdAt: new Date(), updatedAt: new Date() },
        {
          name: "Johandika Syahputra Lubis",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Lisbet Irmawati Simatupang",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Martiana Tambunan",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Mena Purnama Olisyana",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Muhammad Devan Haidar",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Muhammad Surya",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        { name: "Murni", createdAt: new Date(), updatedAt: new Date() },
        {
          name: "Nadya J. Tupamahu",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Nadiyah Alya Firdausya",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Novem Adrianto",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Noval Rizki Ramadhan",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Reni Nur Astuti",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Ricky Ratna Dwi Prastyo",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        { name: "Steven Boy", createdAt: new Date(), updatedAt: new Date() },
        {
          name: "Syifa Nurahmah",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Syarif Nur Alifan",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Viski Nurdwiyanti",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Wiji Sulistianingsih",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Youngky Pratama",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Zahro Zaqiatul Widia",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      {}
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("Employees", null, {});
  },
};
