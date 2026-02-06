const categories = [
  {
    id: 7,
    name: "Clothes",
    slug: "clothes",
    image: "https://i.imgur.com/QkIa5tT.jpeg",
    creationAt: new Date(),
    updatedAt: new Date(),
    isDeleted: false
  },
  {
    id: 8,
    name: "Electronics",
    slug: "electronics",
    image: "https://i.imgur.com/ZANVnHE.jpeg",
    creationAt: new Date(),
    updatedAt: new Date(),
    isDeleted: false
  }
];

const products = [
  {
    id: 1,
    title: "Áo thun",
    price: 100,
    category: { id: 7 },
    isDeleted: false
  },
  {
    id: 2,
    title: "Laptop",
    price: 1000,
    category: { id: 8 },
    isDeleted: false
  }
];

module.exports = {
  categories,
  products
};
