// Mock data for Nexawears ecommerce site

export const mockProducts = [
  {
    id: 1,
    name: "Essential Cotton Tee",
    price: 1299,
    originalPrice: 1599,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
    category: "men",
    colors: ["#000000", "#FFFFFF", "#808080"],
    isNew: true,
    rating: 4.5,
    reviews: 128
  },
  {
    id: 2,
    name: "Streetwear Hoodie",
    price: 2499,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop",
    category: "men",
    colors: ["#000000", "#808080", "#8B4513"],
    isNew: true,
    rating: 4.8,
    reviews: 89
  },
  {
    id: 3,
    name: "Classic Denim Jacket",
    price: 2899,
    originalPrice: 3499,
    image: "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=400&h=400&fit=crop",
    category: "women",
    colors: ["#4169E1", "#000080"],
    isNew: false,
    rating: 4.3,
    reviews: 156
  },
  {
    id: 4,
    name: "Comfort Joggers",
    price: 1899,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=400&fit=crop",
    category: "men",
    colors: ["#000000", "#808080", "#8B4513"],
    isNew: true,
    rating: 4.6,
    reviews: 203
  },
  {
    id: 5,
    name: "Premium Polo Shirt",
    price: 1799,
    originalPrice: 2199,
    image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400&h=400&fit=crop",
    category: "men",
    colors: ["#FFFFFF", "#000000", "#0EA5E9"],
    isNew: false,
    rating: 4.4,
    reviews: 92
  },
  {
    id: 6,
    name: "Casual Summer Dress",
    price: 2199,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=400&fit=crop",
    category: "women",
    colors: ["#FF69B4", "#000000", "#FFFFFF"],
    isNew: true,
    rating: 4.7,
    reviews: 145
  },
  {
    id: 7,
    name: "Graphic Print Tee",
    price: 1399,
    originalPrice: 1699,
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=400&fit=crop",
    category: "kids",
    colors: ["#000000", "#FFFFFF", "#FF6347"],
    isNew: false,
    rating: 4.2,
    reviews: 76
  },
  {
    id: 8,
    name: "Luxury Blazer",
    price: 4999,
    originalPrice: 5999,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    category: "men",
    colors: ["#000000", "#8B4513", "#808080"],
    isNew: false,
    rating: 4.9,
    reviews: 67
  }
];

export const mockCategories = [
  {
    id: 1,
    name: "Men's Collection",
    description: "Streetwear essentials for the modern man",
    image: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=500&h=600&fit=crop",
    link: "/men"
  },
  {
    id: 2,
    name: "Women's Collection",
    description: "Elegant and comfortable everyday wear",
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&h=600&fit=crop",
    link: "/women"
  },
  {
    id: 3,
    name: "Kids Collection",
    description: "Fun and comfortable clothes for kids",
    image: "https://images.unsplash.com/photo-1503944168197-0f4ac26543b8?w=500&h=600&fit=crop",
    link: "/kids"
  }
];

export const mockTestimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    rating: 5,
    text: "Amazing quality and fit! The cotton tee is so comfortable and the delivery was super fast.",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=80&h=80&fit=crop&crop=face"
  },
  {
    id: 2,
    name: "Arjun Patel",
    rating: 5,
    text: "Love the streetwear collection! The hoodie quality is premium and worth every rupee.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face"
  },
  {
    id: 3,
    name: "Sneha Reddy",
    rating: 4,
    text: "Great shopping experience. Easy returns and excellent customer service. Highly recommended!",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face"
  }
];

export const mockNavItems = [
  { name: "Men", href: "/men", hasSubmenu: true },
  { name: "Women", href: "/women", hasSubmenu: true },
  { name: "Kids", href: "/kids", hasSubmenu: true },
  { name: "New", href: "/new", hasSubmenu: false },
  { name: "Sale", href: "/sale", hasSubmenu: false }
];

export const mockFooterLinks = {
  company: [
    { name: "About Us", href: "/about" },
    { name: "Careers", href: "/careers" },
    { name: "Press", href: "/press" },
    { name: "Sustainability", href: "/sustainability" }
  ],
  support: [
    { name: "Contact Us", href: "/contact" },
    { name: "Size Guide", href: "/size-guide" },
    { name: "Shipping & Returns", href: "/shipping" },
    { name: "Care Instructions", href: "/care" }
  ],
  legal: [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
    { name: "Refund Policy", href: "/refunds" },
    { name: "Cookie Policy", href: "/cookies" }
  ],
  social: [
    { name: "Instagram", href: "https://instagram.com/nexawears", icon: "instagram" },
    { name: "Facebook", href: "https://facebook.com/nexawears", icon: "facebook" },
    { name: "Twitter", href: "https://twitter.com/nexawears", icon: "twitter" },
    { name: "YouTube", href: "https://youtube.com/nexawears", icon: "youtube" }
  ]
};