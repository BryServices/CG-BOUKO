import { faker } from '@faker-js/faker';

const categories = ['Apparel', 'Accessories', 'Footwear', 'Outerwear', 'Bags', 'Jewelry'];

const productImages = [
  'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&q=80',
  'https://images.unsplash.com/photo-1551803091-e206d7e0f8de?w=400&q=80',
  'https://images.unsplash.com/photo-1591047139829-d916e6caea4c?w=400&q=80',
  'https://images.unsplash.com/photo-1525966222134-fcfa99b83775?w=400&q=80',
  'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&q=80',
  'https://images.unsplash.com/photo-1584735174965-48c48d7edfde?w=400&q=80',
  'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=400&q=80',
  'https://images.unsplash.com/photo-1598554747476-387342775b34?w=400&q=80',
  'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&q=80',
  'https://images.unsplash.com/photo-1617627143750-d62bc2444540?w=400&q=80',
  'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=400&q=80',
  'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&q=80',
];

export function generateProducts() {
  return Array.from({ length: 12 }, (_, i) => ({
    id: `PROD-${i + 1}`,
    name: faker.commerce.productName(),
    description: faker.commerce.productDescription(),
    price: parseFloat(faker.commerce.price({ min: 49, max: 599 })),
    category: categories[i % categories.length],
    image: productImages[i % productImages.length],
    rating: parseFloat((Math.random() * 1.5 + 3.5).toFixed(1)),
    reviewCount: faker.number.int({ min: 10, max: 250 }),
    stock: faker.number.int({ min: 0, max: 100 }),
    featured: i < 4
  }));
}
