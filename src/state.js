import { generateProducts } from './data/products.js';
import { generateOrders } from './data/orders.js';
import { generateReviews } from './data/reviews.js';

class State {
  constructor() {
    this.products = [];
    this.orders = [];
    this.reviews = [];
  }

  init() {
    const savedState = localStorage.getItem('ecommerce_state');
    
    if (savedState) {
      const parsed = JSON.parse(savedState);
      this.products = parsed.products || generateProducts();
      this.orders = parsed.orders || generateOrders();
      this.reviews = parsed.reviews || generateReviews();
    } else {
      this.products = generateProducts();
      this.orders = generateOrders();
      this.reviews = generateReviews();
      this.save();
    }
  }

  save() {
    localStorage.setItem('ecommerce_state', JSON.stringify({
      products: this.products,
      orders: this.orders,
      reviews: this.reviews
    }));
  }

  addOrder(order) {
    order.id = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    order.date = new Date().toISOString();
    order.status = 'pending';
    this.orders.unshift(order);
    this.save();
    return order;
  }

  updateOrderStatus(orderId, status) {
    const order = this.orders.find(o => o.id === orderId);
    if (order) {
      order.status = status;
      this.save();
    }
  }

  addReview(review) {
    review.id = `REV-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    review.date = new Date().toISOString();
    review.status = 'pending';
    this.reviews.unshift(review);
    this.save();
    return review;
  }

  updateReviewStatus(reviewId, status) {
    const review = this.reviews.find(r => r.id === reviewId);
    if (review) {
      review.status = status;
      this.save();
    }
  }

  getApprovedReviews(productId) {
    return this.reviews.filter(r => 
      r.productId === productId && r.status === 'approved'
    );
  }

  getProductById(id) {
    return this.products.find(p => p.id === id);
  }

  getStats() {
    const totalRevenue = this.orders
      .filter(o => o.status === 'delivered')
      .reduce((sum, o) => sum + o.total, 0);

    const pendingOrders = this.orders.filter(o => o.status === 'pending').length;
    const pendingReviews = this.reviews.filter(r => r.status === 'pending').length;

    const lastMonthOrders = this.orders.filter(o => {
      const orderDate = new Date(o.date);
      const lastMonth = new Date();
      lastMonth.setMonth(lastMonth.getMonth() - 1);
      return orderDate >= lastMonth;
    }).length;

    const previousMonthOrders = this.orders.filter(o => {
      const orderDate = new Date(o.date);
      const twoMonthsAgo = new Date();
      twoMonthsAgo.setMonth(twoMonthsAgo.getMonth() - 2);
      const lastMonth = new Date();
      lastMonth.setMonth(lastMonth.getMonth() - 1);
      return orderDate >= twoMonthsAgo && orderDate < lastMonth;
    }).length;

    const orderGrowth = previousMonthOrders > 0
      ? ((lastMonthOrders - previousMonthOrders) / previousMonthOrders * 100).toFixed(1)
      : 0;

    return {
      totalRevenue,
      totalOrders: this.orders.length,
      pendingOrders,
      pendingReviews,
      orderGrowth,
      averageOrderValue: this.orders.length > 0 
        ? (totalRevenue / this.orders.length).toFixed(2)
        : 0
    };
  }
}

export const state = new State();
