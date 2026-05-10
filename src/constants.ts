/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Cake, Workshop, YouTubeVideo, Order, Testimonial, MysteryOffer } from './types';

export const CAKES: Cake[] = [
  {
    id: '1',
    name: 'Royal Velvet Dream',
    description: 'A velvet embrace of cocoa and cream, crafted for those moments that deserve a royal touch. Deep, evocative, and purely indulgent.',
    price: 849,
    image: 'https://images.unsplash.com/photo-1586788680434-30d324671ff6?auto=format&fit=crop&w=1200&q=80',
    category: 'Celebration',
    tag: 'SIGNATURE'
  },
  {
    id: '2',
    name: 'Zesty Lemon Sunbeam',
    description: 'Bright citrus notes dance on a clouds-soft sponge, bringing a ray of sunshine to your afternoon tea. Pure happiness in every bite.',
    price: 699,
    image: 'https://images.unsplash.com/photo-1519415510271-e197523b81c4?auto=format&fit=crop&w=1200&q=80',
    category: 'Daily',
    tag: 'BEST SELLER'
  },
  {
    id: '3',
    name: 'Tuscan Ferrero Opulence',
    description: 'Premium roasted hazelnuts and Belgian dark chocolate come together in a sophisticated tribute to Italian confectionery art.',
    price: 1199,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1200&q=80',
    category: 'Custom',
    tag: 'GOURMET'
  },
  {
    id: '4',
    name: 'Strawberry Fields Forever',
    description: 'Whimsical layers of farm-fresh strawberries and whipped vanilla, reminiscent of childhood summers and sweet, simple joys.',
    price: 749,
    image: 'https://images.unsplash.com/photo-1464347744102-11db6282f854?auto=format&fit=crop&w=1200&q=80',
    category: 'Celebration',
    tag: 'BEST SELLER'
  },
  {
    id: '5',
    name: 'Ethereal Cloud Vanilla',
    description: 'Simple perfection. Using pure Madagascar vanilla beans to create a light-as-air experience that lingers long after the last crumb.',
    price: 599,
    image: 'https://images.unsplash.com/photo-1453306458620-5bbef13a5bca?auto=format&fit=crop&w=1200&q=80',
    category: 'Daily',
    tag: 'PREMIUM'
  },
  {
    id: '6',
    name: 'Midnight Belgian Truffle',
    description: 'Triple-layered dark chocolate truffle with a silk-smooth ganache finish. A profound exploration of chocolate in its purest form.',
    price: 899,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=80',
    category: 'Celebration',
    tag: 'GOURMET'
  },
  {
    id: '7',
    name: 'Coffee Affogato Bliss',
    description: 'Rich espresso-infused sponge topped with creamy vanilla bean gelato swirls. For the connoisseur who lives for the brew.',
    price: 649,
    image: 'https://images.unsplash.com/photo-1559620192-032c4bc467fb?auto=format&fit=crop&w=1200&q=80',
    category: 'Daily'
  },
  {
    id: '8',
    name: 'Strawberry Chocolate Sticks',
    description: 'Fresh strawberries dipped in Belgian chocolate, finished with crunchy biscuit sticks. A playful contrast of textures.',
    price: 549,
    image: 'https://images.unsplash.com/photo-1582231246937-2e1d0339ea2f?auto=format&fit=crop&w=1200&q=80',
    category: 'Daily'
  },
  {
    id: '9',
    name: 'Enchanted Jungle Theme',
    description: 'Hand-sculpted fondant magic bringing your child’s wild imagination to life. Every element is a piece of edible art.',
    price: 1099,
    image: 'https://images.unsplash.com/photo-1535254973040-607b474cb80d?auto=format&fit=crop&w=1200&q=80',
    category: 'Theme',
    tag: 'PREMIUM'
  },
  {
    id: '10',
    name: 'Your Story Photo Cake',
    description: 'Upload your precious memories and watch them transform into a delicious edible centerpiece. Your smile, our sweetness.',
    price: 949,
    image: 'https://images.unsplash.com/photo-1621213606233-149fa89ca3e0?auto=format&fit=crop&w=1200&q=80',
    category: 'Photo',
    tag: 'SIGNATURE'
  }
];

export const WORKSHOPS: Workshop[] = [
  {
    id: 'w1',
    title: 'The Art of Sourdough',
    date: 'May 15, 2026',
    level: 'Beginner',
    price: 999,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=80',
    description: 'Master the ancient art of sourdough from scratch. Includes your own starter kit!'
  },
  {
    id: 'w2',
    title: 'Advanced Pastry Design',
    date: 'June 2, 2026',
    level: 'Advanced',
    price: 2499,
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1200&q=80',
    description: 'Technical workshop covering tiered structures, isomalt, and detailed piping.'
  },
  {
    id: 'w3',
    title: 'Frozen Delights',
    date: 'June 20, 2026',
    level: 'All Levels',
    price: 1499,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=1200&q=80',
    description: 'Master ice cream cakes, parfaits, and artisanal frozen treats.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    userName: 'Sara Sharma',
    text: 'The Sourdough workshop was a game changer! I finally understand how to get that perfect crust.',
    rating: 5,
    workshopName: 'The Art of Sourdough'
  },
  {
    id: 't2',
    userName: 'Vikram Mehta',
    text: 'Incredible detail. The pastry design class felt like a professional kitchen experience.',
    rating: 5,
    workshopName: 'Advanced Pastry Design'
  }
];

export const MYSTERY_POOL: MysteryOffer[] = [
  { id: 'm1', type: 'dessert', name: 'Mini Brownie Ball', description: 'Gooey dark chocolate center', value: '₹59' },
  { id: 'm2', type: 'coupon', name: '10% OFF Voucher', description: 'Min spend ₹500', value: '₹50' },
  { id: 'm3', type: 'dessert', name: 'Confetti Cupcake', description: 'Bite-sized sprinkle joy', value: '₹49' },
  { id: 'm4', type: 'coupon', name: '₹50 Cashback', description: 'On your next sweet hunt', value: '₹50' },
  { id: 'm5', type: 'dessert', name: 'Choco Chip Cookie', description: 'Crunchy and buttery', value: '₹39' },
  { id: 'm6', type: 'upgrade', name: 'Premium Topping', description: 'Get edible gold or metallic stars', value: '₹120' },
  { id: 'm7', type: 'upgrade', name: 'Bento Upgrade', description: 'Premium reward: Get a mini bento!', value: '₹250' }
];

export const ORDERS: Order[] = [
  {
    id: 'CS-101',
    status: 'Baking',
    estimatedDelivery: 'May 4, 2026, 6:00 PM',
    items: ['Midnight Raspberry Velvet'],
    total: 899
  },
  {
    id: 'CS-202',
    status: 'Ready',
    estimatedDelivery: 'Ready for Pickup',
    items: ['Golden Honeycomb Delight', 'Zesty Lemon Cloud'],
    total: 1248
  }
];

export const VIDEOS: YouTubeVideo[] = [
  {
    id: 'v1',
    title: 'Secret to Moist Sponge Cake',
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg',
    url: 'https://youtube.com/watch?v=1'
  },
  {
    id: 'v2',
    title: '5 Minute Frosting Hack',
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg',
    url: 'https://youtube.com/watch?v=2'
  }
];
