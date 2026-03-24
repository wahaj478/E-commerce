const products = [
    {
        id: 1,
        name: "Men Premium Jacket",
        detail: "High quality winter jacket",
        category: "Men",
        oldPrice: 120,
        price: 90,
        image: "https://picsum.photos/400?1"
    },
    {
        id: 2,
        name: "Men Casual Shirt",
        detail: "Stylish cotton casual shirt",
        category: "Men",
        oldPrice: 60,
        price: 40,
        image: "https://picsum.photos/400?2"
    },
    {
        id: 3,
        name: "Men Sneakers",
        detail: "Comfortable running sneakers",
        category: "Men",
        oldPrice: 110,
        price: 75,
        image: "https://picsum.photos/400?3"
    },
    {
        id: 4,
        name: "Women Leather Bag",
        detail: "Elegant premium handbag",
        category: "Women",
        oldPrice: 95,
        price: 70,
        image: "https://picsum.photos/400?4"
    },
    {
        id: 5,
        name: "Women Summer Dress",
        detail: "Light stylish summer dress",
        category: "Women",
        oldPrice: 80,
        price: 55,
        image: "https://picsum.photos/400?5"
    },
    {
        id: 6,
        name: "Women Heels",
        detail: "Comfortable fashion heels",
        category: "Women",
        oldPrice: 90,
        price: 65,
        image: "https://picsum.photos/400?6"
    },
    {
        id: 7,
        name: "Kids T-Shirt",
        detail: "Soft cotton kids tshirt",
        category: "Kids",
        oldPrice: 30,
        price: 20,
        image: "https://picsum.photos/400?7"
    },
    {
        id: 8,
        name: "Kids Hoodie",
        detail: "Warm kids hoodie",
        category: "Kids",
        oldPrice: 45,
        price: 30,
        image: "https://picsum.photos/400?8"
    },
    {
        id: 9,
        name: "Kids Sneakers",
        detail: "Comfortable kids shoes",
        category: "Kids",
        oldPrice: 55,
        price: 35,
        image: "https://picsum.photos/400?9"
    },
    {
        id: 10,
        name: "Men Denim Jacket",
        detail: "Classic denim fashion jacket",
        category: "Men",
        oldPrice: 130,
        price: 95,
        image: "https://picsum.photos/400?10"
    },
    {
        id: 11,
        name: "Men Formal Shoes",
        detail: "Premium leather formal shoes",
        category: "Men",
        oldPrice: 140,
        price: 110,
        image: "https://picsum.photos/400?11"
    },
    {
        id: 12,
        name: "Women Classic Watch",
        detail: "Elegant wrist watch",
        category: "Women",
        oldPrice: 150,
        price: 120,
        image: "https://picsum.photos/400?12"
    },
    {
        id: 13,
        name: "Women Sunglasses",
        detail: "Luxury fashion sunglasses",
        category: "Women",
        oldPrice: 70,
        price: 50,
        image: "https://picsum.photos/400?13"
    },
    {
        id: 14,
        name: "Kids School Bag",
        detail: "Durable school backpack",
        category: "Kids",
        oldPrice: 50,
        price: 35,
        image: "https://picsum.photos/400?14"
    },
    {
        id: 15,
        name: "Kids Cap",
        detail: "Cool stylish kids cap",
        category: "Kids",
        oldPrice: 25,
        price: 15,
        image: "https://picsum.photos/400?15"
    },
    {
        id: 16,
        name: "Men Sports Jacket",
        detail: "Lightweight sports jacket",
        category: "Men",
        oldPrice: 110,
        price: 85,
        image: "https://picsum.photos/400?16"
    },
    {
        id: 17,
        name: "Men Smart Watch",
        detail: "Digital smartwatch",
        category: "Men",
        oldPrice: 200,
        price: 160,
        image: "https://picsum.photos/400?17"
    },
    {
        id: 18,
        name: "Women Fashion Skirt",
        detail: "Stylish modern skirt",
        category: "Women",
        oldPrice: 65,
        price: 45,
        image: "https://picsum.photos/400?18"
    },
    {
        id: 19,
        name: "Women Casual Shoes",
        detail: "Comfortable daily shoes",
        category: "Women",
        oldPrice: 85,
        price: 60,
        image: "https://picsum.photos/400?19"
    },
    {
        id: 20,
        name: "Kids Toy Car",
        detail: "Fun toy racing car",
        category: "Kids",
        oldPrice: 35,
        price: 25,
        image: "https://picsum.photos/400?20"
    },
    {
        id: 26,
        name: "Women Sandals",
        detail: "Comfortable summer sandals",
        category: "Women",
        oldPrice: 70,
        price: 50,
        image: "https://picsum.photos/400?26"
    },
    {
        id: 27,
        name: "Kids Hoodie Jacket",
        detail: "Warm kids hoodie jacket",
        category: "Kids",
        oldPrice: 60,
        price: 40,
        image: "https://picsum.photos/400?27"
    },
    {
        id: 28,
        name: "Kids Sport Shoes",
        detail: "Durable sport shoes for kids",
        category: "Kids",
        oldPrice: 65,
        price: 45,
        image: "https://picsum.photos/400?28"
    },
    {
        id: 29,
        name: "Kids Toy Robot",
        detail: "Interactive robot toy",
        category: "Kids",
        oldPrice: 45,
        price: 30,
        image: "https://picsum.photos/400?29"
    },
    {
        id: 30,
        name: "Men Leather Belt",
        detail: "Premium leather belt",
        category: "Men",
        oldPrice: 40,
        price: 28,
        image: "https://picsum.photos/400?30"
    },
    {
        id: 31,
        name: "Men Casual Pants",
        detail: "Comfortable daily wear pants",
        category: "Men",
        oldPrice: 75,
        price: 52,
        image: "https://picsum.photos/400?31"
    },
    {
        id: 32,
        name: "Women Stylish Watch",
        detail: "Luxury fashion watch",
        category: "Women",
        oldPrice: 180,
        price: 135,
        image: "https://picsum.photos/400?32"
    },
    {
        id: 33,
        name: "Women Denim Jacket",
        detail: "Classic denim jacket",
        category: "Women",
        oldPrice: 120,
        price: 90,
        image: "https://picsum.photos/400?33"
    },
    {
        id: 34,
        name: "Kids Cartoon Backpack",
        detail: "Cute cartoon school bag",
        category: "Kids",
        oldPrice: 50,
        price: 35,
        image: "https://picsum.photos/400?34"
    },
    {
        id: 35,
        name: "Kids Cotton Shirt",
        detail: "Soft breathable cotton shirt",
        category: "Kids",
        oldPrice: 35,
        price: 22,
        image: "https://picsum.photos/400?35"
    },
    {
        id: 36,
        name: "Men Sports Cap",
        detail: "Trendy sports cap",
        category: "Men",
        oldPrice: 25,
        price: 18,
        image: "https://picsum.photos/400?36"
    },
    {
        id: 37,
        name: "Men Fitness Shorts",
        detail: "Breathable gym shorts",
        category: "Men",
        oldPrice: 45,
        price: 30,
        image: "https://picsum.photos/400?37"
    },
    {
        id: 38,
        name: "Women Fashion Heels",
        detail: "Elegant high heels",
        category: "Women",
        oldPrice: 110,
        price: 80,
        image: "https://picsum.photos/400?38"
    },
    {
        id: 39,
        name: "Women Casual Top",
        detail: "Light stylish top",
        category: "Women",
        oldPrice: 50,
        price: 34,
        image: "https://picsum.photos/400?39"
    },
    {
        id: 40,
        name: "Kids Toy Truck",
        detail: "Fun construction toy truck",
        category: "Kids",
        oldPrice: 40,
        price: 28,
        image: "https://picsum.photos/400?40"
    },
    {
        id: 41,
        name: "Men Winter Coat",
        detail: "Warm stylish winter coat",
        category: "Men",
        oldPrice: 180,
        price: 140,
        image: "https://picsum.photos/400?41"
    },
    {
        id: 42,
        name: "Men Casual Hoodie",
        detail: "Comfortable casual hoodie",
        category: "Men",
        oldPrice: 95,
        price: 70,
        image: "https://picsum.photos/400?42"
    },
    {
        id: 43,
        name: "Men Travel Backpack",
        detail: "Large capacity travel bag",
        category: "Men",
        oldPrice: 120,
        price: 90,
        image: "https://picsum.photos/400?43"
    },
    {
        id: 44,
        name: "Women Silk Scarf",
        detail: "Luxury silk scarf",
        category: "Women",
        oldPrice: 60,
        price: 45,
        image: "https://picsum.photos/400?44"
    },
    {
        id: 45,
        name: "Women Fashion Jacket",
        detail: "Trendy fashion jacket",
        category: "Women",
        oldPrice: 140,
        price: 100,
        image: "https://picsum.photos/400?45"
    },
    {
        id: 46,
        name: "Women Casual Sneakers",
        detail: "Comfortable casual sneakers",
        category: "Women",
        oldPrice: 110,
        price: 78,
        image: "https://picsum.photos/400?46"
    },
    {
        id: 47,
        name: "Kids Winter Jacket",
        detail: "Warm jacket for kids",
        category: "Kids",
        oldPrice: 80,
        price: 55,
        image: "https://picsum.photos/400?47"
    },
    {
        id: 48,
        name: "Kids Toy Train",
        detail: "Fun toy train set",
        category: "Kids",
        oldPrice: 50,
        price: 35,
        image: "https://picsum.photos/400?48"
    },
    {
        id: 49,
        name: "Kids School Shoes",
        detail: "Durable school shoes",
        category: "Kids",
        oldPrice: 60,
        price: 42,
        image: "https://picsum.photos/400?49"
    },
    {
        id: 50,
        name: "Men Smart Sunglasses",
        detail: "Modern stylish sunglasses",
        category: "Men",
        oldPrice: 70,
        price: 50,
        image: "https://picsum.photos/400?50"
    },
    {
        id: 51,
        name: "Men Denim Jeans",
        detail: "Classic blue denim jeans",
        category: "Men",
        oldPrice: 100,
        price: 75,
        image: "https://picsum.photos/400?51"
    },
    {
        id: 52,
        name: "Women Designer Handbag",
        detail: "Premium designer handbag",
        category: "Women",
        oldPrice: 190,
        price: 150,
        image: "https://picsum.photos/400?52"
    },
    {
        id: 53,
        name: "Women Floral Dress",
        detail: "Beautiful floral summer dress",
        category: "Women",
        oldPrice: 120,
        price: 85,
        image: "https://picsum.photos/400?53"
    },
    {
        id: 54,
        name: "Kids Cartoon T-Shirt",
        detail: "Funny cartoon printed shirt",
        category: "Kids",
        oldPrice: 30,
        price: 20,
        image: "https://picsum.photos/400?54"
    },
    {
        id: 55,
        name: "Kids Toy Helicopter",
        detail: "Remote control toy helicopter",
        category: "Kids",
        oldPrice: 70,
        price: 48,
        image: "https://picsum.photos/400?55"
    },
    {
        id: 56,
        name: "Men Leather Wallet",
        detail: "Premium leather wallet",
        category: "Men",
        oldPrice: 45,
        price: 32,
        image: "https://picsum.photos/400?56"
    },
    {
        id: 57,
        name: "Men Running Shorts",
        detail: "Comfortable sports shorts",
        category: "Men",
        oldPrice: 40,
        price: 28,
        image: "https://picsum.photos/400?57"
    },
    {
        id: 58,
        name: "Women Stylish Hat",
        detail: "Elegant fashion hat",
        category: "Women",
        oldPrice: 55,
        price: 38,
        image: "https://picsum.photos/400?58"
    },
    {
        id: 59,
        name: "Women Casual Jeans",
        detail: "Modern slim fit jeans",
        category: "Women",
        oldPrice: 95,
        price: 70,
        image: "https://picsum.photos/400?59"
    },
    {
        id: 60,
        name: "Kids Toy Dinosaur",
        detail: "Realistic dinosaur toy",
        category: "Kids",
        oldPrice: 40,
        price: 28,
        image: "https://picsum.photos/400?60"
    }
];

export default products;