import { faker } from '@faker-js/faker';

const statuses = ['pending', 'approved', 'rejected'];

export function generateReviews() {
  return Array.from({ length: 20 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - faker.number.int({ min: 0, max: 30 }));
    
    return {
      id: `REV-${Date.now() - i * 50000}-${faker.string.alphanumeric(5)}`,
      productId: `PROD-${faker.number.int({ min: 1, max: 12 })}`,
      authorName: faker.person.fullName(),
      rating: faker.number.int({ min: 3, max: 5 }),
      comment: faker.lorem.sentences(faker.number.int({ min: 1, max: 3 })),
      status: i < 5 ? 'pending' : statuses[i % statuses.length],
      date: date.toISOString()
    };
  });
}
