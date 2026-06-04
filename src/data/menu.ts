import type { MenuItem } from "@/types";

export const menuItems: MenuItem[] = [
  // Coffee
  {
    id: "coffee-1",
    name: "Signature Black Espresso",
    description:
      "Single-origin Ethiopian beans, pulled to perfection with a rich crema and notes of dark chocolate.",
    price: 8.5,
    category: "coffee",
    image:
      "https://images.pexels.com/photos/18163776/pexels-photo-18163776.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    isPopular: true,
    badge: "House Favorite",
    dietary: ["Vegan", "Gluten-Free"],
  },
  {
    id: "coffee-2",
    name: "Velvet Latte",
    description:
      "Artisan espresso with silky microfoam milk, adorned with intricate latte art by our baristas.",
    price: 11.0,
    category: "coffee",
    image:
      "https://images.pexels.com/photos/14633306/pexels-photo-14633306.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    badge: "Bestseller",
    dietary: ["Vegetarian"],
  },
  {
    id: "coffee-3",
    name: "Gold Cappuccino",
    description:
      "Premium arabica espresso crowned with velvety foam, finished with a dusting of 24K edible gold.",
    price: 14.0,
    category: "coffee",
    image:
      "https://images.pexels.com/photos/31585524/pexels-photo-31585524.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    isChefSpecial: true,
    badge: "Premium",
    dietary: ["Vegetarian"],
  },
  {
    id: "coffee-4",
    name: "Cold Brew Reserve",
    description:
      "48-hour slow-steeped cold brew, served over hand-chipped ice with a hint of Madagascar vanilla.",
    price: 12.5,
    category: "coffee",
    image:
      "https://images.pexels.com/photos/162886/coffee-glass-beverage-coffee-mug-162886.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    dietary: ["Vegan", "Gluten-Free"],
  },

  // Burgers
  {
    id: "burger-1",
    name: "The Flavor Club Classic",
    description:
      "Wagyu beef patty, aged cheddar, caramelized onions, house-made aioli on a brioche bun.",
    price: 28.0,
    category: "burgers",
    image:
      "https://images.pexels.com/photos/27905924/pexels-photo-27905924.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    isPopular: true,
    badge: "Signature",
    dietary: [],
  },
  {
    id: "burger-2",
    name: "Truffle & Foie Gras Burger",
    description:
      "Black Angus beef, foie gras, black truffle shavings, fig jam, arugula, and Brie on sourdough.",
    price: 45.0,
    category: "burgers",
    image:
      "https://images.pexels.com/photos/15953037/pexels-photo-15953037.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    isChefSpecial: true,
    badge: "Chef's Pick",
    dietary: [],
  },
  {
    id: "burger-3",
    name: "Garden Royale",
    description:
      "House-crafted plant-based patty, smoked gouda, heirloom tomato, crispy shallots, herb mayo.",
    price: 24.0,
    category: "burgers",
    image:
      "https://images.pexels.com/photos/34421464/pexels-photo-34421464.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    badge: "Plant-Based",
    dietary: ["Vegan"],
  },

  // Pizza
  {
    id: "pizza-1",
    name: "Margherita Classica",
    description:
      "San Marzano tomatoes, buffalo mozzarella, fresh basil, extra virgin olive oil, baked in our wood-fire oven.",
    price: 22.0,
    category: "pizza",
    image:
      "https://images.pexels.com/photos/27647972/pexels-photo-27647972.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    isPopular: true,
    badge: "Classic",
    dietary: ["Vegetarian"],
  },
  {
    id: "pizza-2",
    name: "Black Truffle & Prosciutto",
    description:
      "Crème fraîche base, aged Parmigiano, black truffle oil, San Daniele prosciutto, fresh arugula.",
    price: 38.0,
    category: "pizza",
    image:
      "https://images.pexels.com/photos/27647973/pexels-photo-27647973.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    isChefSpecial: true,
    badge: "Premium",
    dietary: [],
  },
  {
    id: "pizza-3",
    name: "Artisan Four Cheese",
    description:
      "Fontina, Gorgonzola, aged Cheddar, Ricotta with honey drizzle, walnuts, and fresh thyme.",
    price: 29.0,
    category: "pizza",
    image:
      "https://images.pexels.com/photos/28866022/pexels-photo-28866022.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    badge: "Bestseller",
    dietary: ["Vegetarian"],
  },

  // Desserts
  {
    id: "dessert-1",
    name: "Dark Chocolate Soufflé",
    description:
      "Valrhona 70% dark chocolate soufflé, Tahitian vanilla bean ice cream, gold leaf garnish.",
    price: 18.0,
    category: "desserts",
    image:
      "https://images.pexels.com/photos/36740866/pexels-photo-36740866.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    isPopular: true,
    badge: "Signature Dessert",
    dietary: ["Vegetarian"],
  },
  {
    id: "dessert-2",
    name: "Strawberry Champagne Cake",
    description:
      "Champagne-infused sponge, fresh strawberry coulis, Chantilly cream, edible flower crown.",
    price: 21.0,
    category: "desserts",
    image:
      "https://images.pexels.com/photos/12927134/pexels-photo-12927134.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    badge: "Celebration",
    dietary: ["Vegetarian"],
  },
  {
    id: "dessert-3",
    name: "The Grand Dessert Platter",
    description:
      "Chef's curated selection of petit fours, macarons, chocolate truffles, and seasonal sorbets.",
    price: 35.0,
    category: "desserts",
    image:
      "https://images.pexels.com/photos/29683251/pexels-photo-29683251.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    isChefSpecial: true,
    badge: "Share & Indulge",
    dietary: ["Vegetarian"],
  },

  // Drinks
  {
    id: "drink-1",
    name: "Midnight Negroni",
    description:
      "Aged gin, Campari, sweet vermouth, orange peel, served in a hand-cut crystal glass.",
    price: 19.0,
    category: "drinks",
    image:
      "https://images.pexels.com/photos/15161548/pexels-photo-15161548.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    isPopular: true,
    badge: "Cocktail",
    dietary: ["Vegan", "Gluten-Free"],
  },
  {
    id: "drink-2",
    name: "Scarlet Passion",
    description:
      "Handcrafted cocktail with passion fruit, rose water, premium vodka, elderflower liqueur.",
    price: 22.0,
    category: "drinks",
    image:
      "https://images.pexels.com/photos/8084688/pexels-photo-8084688.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    badge: "House Special",
    dietary: ["Vegan", "Gluten-Free"],
  },
  {
    id: "drink-3",
    name: "Reserve Wine Selection",
    description:
      "Sommelier-curated glass from our award-winning cellar. Ask your server for today's featured vintages.",
    price: 28.0,
    category: "drinks",
    image:
      "https://images.pexels.com/photos/31491026/pexels-photo-31491026.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    badge: "Sommelier's Pick",
    dietary: ["Vegan"],
  },

  // Chef's Specials
  {
    id: "special-1",
    name: "Seared Hokkaido Scallops",
    description:
      "Pan-seared with brown butter, microgreens, caviar, and a champagne beurre blanc. An ocean on a plate.",
    price: 52.0,
    category: "chefs-specials",
    image:
      "https://images.pexels.com/photos/8112891/pexels-photo-8112891.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    isChefSpecial: true,
    badge: "Chef's Creation",
    dietary: ["Gluten-Free"],
  },
  {
    id: "special-2",
    name: "Wagyu Beef Tataki",
    description:
      "A5 wagyu lightly seared, yuzu ponzu, crispy garlic chips, shiso, microherb salad.",
    price: 68.0,
    category: "chefs-specials",
    image:
      "https://images.pexels.com/photos/5859436/pexels-photo-5859436.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    isPopular: true,
    isChefSpecial: true,
    badge: "Premium",
    dietary: ["Gluten-Free"],
  },
  {
    id: "special-3",
    name: "Lobster Bisque Royale",
    description:
      "Cold-water lobster in a rich bisque, topped with a lobster claw, saffron cream, and chive oil.",
    price: 45.0,
    category: "chefs-specials",
    image:
      "https://images.pexels.com/photos/36701453/pexels-photo-36701453.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    isChefSpecial: true,
    badge: "Seasonal",
    dietary: ["Gluten-Free"],
  },
];

export const menuCategories = [
  { id: "coffee", label: "Coffee" },
  { id: "burgers", label: "Burgers" },
  { id: "pizza", label: "Pizza" },
  { id: "desserts", label: "Desserts" },
  { id: "drinks", label: "Drinks" },
  { id: "chefs-specials", label: "Chef's Specials" },
] as const;
