import { faker } from '@faker-js/faker';

const statuses = ['pending', 'processing', 'shipped', 'delivered'];

export function generateOrders() {
  return Array.from({ length: 15 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - faker.number.int({ min: 0, max: 60 }));
    
    return {
      id: `ORD-${Date.now() - i * 100000}-${faker.string.alphanumeric(5)}`,
      customerName: faker.person.fullName(),
      email: faker.internet.email(),
      phone: faker.phone.number(),
      address: faker.location.streetAddress(true),
      productId: `PROD-${faker.number.int({ min: 1, max: 12 })}`,
      productName: faker.commerce.productName(),
      quantity: faker.number.int({ min: 1, max: 3 }),
      total: parseFloat(faker.commerce.price({ min: 50, max: 800 })),
      status: statuses[i % statuses.length],
      date: date.toISOString()
    };
  });
}
