const CUSTOMER_EMAIL = 'customer@mail.com';
const SEED_ORDER_ID = 'seed-order-0001';

module.exports = {
  up: async (queryInterface) => {
    const customerId = await queryInterface.rawSelect(
      'Users',
      { where: { email: CUSTOMER_EMAIL } },
      'id'
    );
    if (!customerId) {
      throw new Error('Seed 2400-User must run before 2401-Contest');
    }
    const now = new Date();
    await queryInterface.bulkInsert(
      'Contests',
      [
        {
          contestType: 'name',
          orderId: SEED_ORDER_ID,
          userId: customerId,
          title: 'Seed name contest',
          typeOfName: 'Company',
          industry: 'Food',
          focusOfWork: 'Seed contest for testing offers',
          targetCustomer: 'Seed target audience',
          styleName: 'Classic',
          status: 'active',
          prize: 100,
          priority: '1',
          createdAt: now,
        },
        {
          contestType: 'logo',
          orderId: SEED_ORDER_ID,
          userId: customerId,
          nameVenture: 'Seed Venture',
          brandStyle: 'Fun',
          status: 'pending',
          prize: 0,
          priority: '2',
          createdAt: now,
        },
      ],
      {}
    );
  },
  down: async (queryInterface) => {
    await queryInterface.bulkDelete('Contests', { orderId: SEED_ORDER_ID }, {});
  },
};
