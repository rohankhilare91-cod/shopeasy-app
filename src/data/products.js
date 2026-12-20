export const CATEGORIES = ['All', 'Electronics', 'Fashion', 'Home', 'Books'];

export const PRODUCTS = [
  { id: 'p1', name: 'Wireless Earbuds', price: 1499, category: 'Electronics', emoji: '🎧', rating: 4.4, description: 'Bluetooth earbuds with a charging case and up to 20 hours of playback.' },
  { id: 'p2', name: 'Smart Watch', price: 2999, category: 'Electronics', emoji: '⌚', rating: 4.2, description: 'Tracks steps, heart rate and sleep. Shows phone notifications on your wrist.' },
  { id: 'p3', name: 'Power Bank 10000 mAh', price: 899, category: 'Electronics', emoji: '🔋', rating: 4.5, description: 'Slim power bank with fast charging and two USB ports.' },
  { id: 'p4', name: 'Cotton T-Shirt', price: 499, category: 'Fashion', emoji: '👕', rating: 4.1, description: 'Soft everyday cotton t-shirt in a regular fit.' },
  { id: 'p5', name: 'Running Shoes', price: 1999, category: 'Fashion', emoji: '👟', rating: 4.3, description: 'Light shoes with a cushioned sole for daily running and walking.' },
  { id: 'p6', name: 'Backpack', price: 1299, category: 'Fashion', emoji: '🎒', rating: 4.6, description: 'Water resistant backpack with a laptop pocket and padded straps.' },
  { id: 'p7', name: 'Table Lamp', price: 699, category: 'Home', emoji: '💡', rating: 4.0, description: 'LED desk lamp with three brightness levels.' },
  { id: 'p8', name: 'Coffee Mug Set', price: 549, category: 'Home', emoji: '☕', rating: 4.4, description: 'Set of two ceramic mugs that are safe for the microwave.' },
  { id: 'p9', name: 'Water Bottle', price: 399, category: 'Home', emoji: '🧴', rating: 4.5, description: 'Steel bottle that keeps drinks cold for 12 hours.' },
  { id: 'p10', name: 'Learn JavaScript', price: 449, category: 'Books', emoji: '📘', rating: 4.7, description: 'A beginner friendly guide to JavaScript with small projects.' },
  { id: 'p11', name: 'Mobile App Design', price: 599, category: 'Books', emoji: '📗', rating: 4.3, description: 'Principles of screen layout, navigation and user experience.' },
  { id: 'p12', name: 'Notebook Pack', price: 249, category: 'Books', emoji: '📓', rating: 4.2, description: 'Pack of three ruled notebooks with 100 pages each.' },
];

export const formatPrice = value => '₹' + value.toLocaleString('en-IN');
