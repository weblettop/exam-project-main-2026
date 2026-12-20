module.exports = {
  up: (queryInterface, Sequelize) => {
    return queryInterface.bulkInsert(
      'Banks',
      [
        {
          cardNumber: '4564654564564564',
          name: 'SquadHelp',
          expiry: '11/30',
          cvc: '453',
          balance: 0,
        },
        {
          cardNumber: '4111111111111111',
          name: 'yriy',
          expiry: '09/30',
          cvc: '505',
          balance: 5000,
        },
        {
          cardNumber: '5555555555554444',
          name: 'creator card',
          expiry: '12/30',
          cvc: '111',
          balance: 0,
        },
      ],
      {}
    );
  },
  down: queryInterface => {
    return queryInterface.bulkDelete(
      'Banks',
      {
        cardNumber: ['4564654564564564', '4111111111111111', '5555555555554444'],
      },
      {}
    );
  },
};
