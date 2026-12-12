const menuCategories = [
  {
    sarapanPagi: [
      { name: "Chicken Muffin", price: 30000 },
      { name: "Sausage McMuffin", price: 32500 },
      { name: "Chicken Muffin with Egg", price: 34500 },
      { name: "Sausage McMuffin with Egg", price: 36500 },
      { name: "Sausage Wrap", price: 30000 },
      { name: "Big Breakfast", price: 44500 },
      { name: "Hotcake 3 Pcs", price: 34500 },
      { name: "Hotcake 2 Pcs", price: 29000 },
      { name: "Hashbrown", price: 8600 },
      { name: "Nasi Uduk McD", price: 11500 },
      { name: "Bubur Ayam McD", price: 12700 },
    ],
  },
  {
    dagingSapi: [
      { name: "Big Mac", price: 38000 },
      { name: "Double Mac", price: 68000 },
      { name: "Triple Cheeseburger", price: 45000 },
      { name: "Double Cheeseburger", price: 37700 },
      { name: "Cheeseburger Deluxe", price: 28500 },
      { name: "Cheeseburger", price: 28500 },
      { name: "Beef Burger Deluxe", price: 24000 },
      { name: "Beef Burger", price: 16500 },
      { name: "Paket HeBat-Beef Burger Deluxe", price: 43000 },
    ],
  },
  {
    ayam: [
      { name: "Ayam Krispy McD", price: 19500 },
      { name: "Ayam Spicy McD", price: 37000 },
      { name: "PaMer 5", price: 83000 },
      { name: "PaMer 7", price: 112000 },
      { name: "Chicken Burger", price: 16500 },
      { name: "Chicken Snack Wrap", price: 16500 },
      { name: "Spicy Chicken Bites", price: 11500 },
    ],
  },
  {
    ikan: [{ name: "Fish Fillet Burger", price: 29000 }],
  },
  {
    minuman: [
      { name: "Fruit Tea Lemon", price: 13000 },
      { name: "Coca-Cola", price: 13000 },
      { name: "Sprite", price: 13000 },
      { name: "Fanta", price: 13000 },
      { name: "Ice Milo", price: 16000 },
      { name: "Teh Botol Sosro Kotak", price: 12000 },
      { name: "Hot Tea", price: 12000 },
    ],
  },
  {
    makananPenutup: [
      { name: "Choco Banana Pie", price: 17500 },
      { name: "Apple Pie", price: 11500 },
      { name: "Matcha Choco Sundae", price: 15000 },
      { name: "Matcha Strawberry Sundae", price: 15000 },
      { name: "Chocolate Sundae", price: 12000 },
      { name: "Strawberry Sundae", price: 12000 },
      { name: "Ice Cream Cone", price: 9500 },
      { name: "McFlurry Oreo", price: 14000 },
      { name: "McFlurry Choco", price: 14000 },
    ],
  },
  {
    happyMeal: [
      { name: "Happy Meal Beef Burger", price: 39500 },
      { name: "Happy Meal Ayam Krispy McD", price: 39500 },
      { name: "Happy Meal McNuggets 4 Pcs", price: 39500 },
    ],
  },
  {
    camilan: [{ name: "Sweet Corn", price: 11500 }],
  },
];

const cartItems = [];
const historyOrder = [];

export { menuCategories, cartItems, historyOrder };
