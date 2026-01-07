import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Heart, Flame, Star } from "lucide-react";
import coffeeImage from "@/assets/coffee-heart.jpg";


const categories = [
  { id: "all", name: "All" },
  { id: "combos", name: "Combos" },
  { id: "thali", name: "Thali" },
  { id: "soups", name: "Soups" },
  { id: "veg_starters", name: "Veg Starters" },
  { id: "momos_rolls", name: "Momos / Rolls" },
  { id: "tandoor_starters", name: "Tandoor Starters" },
  { id: "paneer_special", name: "Paneer Specials" },
  { id: "indian_gravy", name: "Indian Gravy" },
  { id: "daal", name: "Daal" },
  { id: "rice_biryani", name: "Rice / Biryani" },
  { id: "breads_paratha", name: "Breads / Paratha" },

];

const menuItems = [
  // soups
  {
    id: 1,
    name: "Hot & Sour Soup",
    description: "A bold and tangy soup loaded with veggies and classic Indo-Chinese flavors.",
    price: "₹149",
    category: "soups",
    image: coffeeImage,
    badge: "Chef’s Special",
    isPopular: true,
  },
  {
    id: 2,
    name: "Veg Manchow Soup",
    description: "Thick, spicy soup topped with crispy fried noodles for the perfect crunch.",
    price: "₹149",
    category: "soups",
    image: coffeeImage,
    badge: "Customer Favorite",
    isPopular: true,
  },
  {
    id: 3,
    name: "Sweet Corn Soup",
    description: "Light, comforting soup with sweet corn kernels and mild seasoning.",
    price: "₹139",
    category: "soups",
    image: coffeeImage,
    badge: "Kids’ Choice",
    isPopular: false,
  },
  {
    id: 4,
    name: "Tomato Dhaniya Shorba",
    description: "Refreshing tomato soup infused with fresh coriander and Indian spices.",
    price: "₹129",
    category: "soups",
    image: coffeeImage,
    badge: "Healthy Pick",
    isPopular: false,
  },
  {
    id: 5,
    name: "Veg Clear Soup",
    description: "A light and nourishing broth with fresh vegetables and subtle flavors.",
    price: "₹129",
    category: "soups",
    image: coffeeImage,
    badge: "Light & Fresh",
    isPopular: false,
  },
  // veg starters
  {
    id: 6,
    name: "Paneer Chilli Dry",
    description: "Crispy paneer tossed in spicy chilli sauce with peppers and onions.",
    price: "₹269",
    category: "veg_starters",
    image: coffeeImage,
    badge: "Spicy Hit",
    isPopular: true,
  },
  {
    id: 7,
    name: "Veg Manchurian Dry",
    description: "Golden veg balls coated in rich Manchurian sauce — a classic favorite.",
    price: "₹209",
    category: "veg_starters",
    image: coffeeImage,
    badge: "All-Time Favorite",
    isPopular: true,
  },
  {
    id: 8,
    name: "Paneer Manchurian Dry",
    description: "Soft paneer cubes in a bold, garlicky Manchurian glaze.",
    price: "₹249",
    category: "veg_starters",
    image: coffeeImage,
    badge: "Best Seller",
    isPopular: true,
  },
  {
    id: 9,
    name: "Paneer 65 Dry",
    description: "South-style spicy paneer bites with curry leaves and chilli punch.",
    price: "₹259",
    category: "veg_starters",
    image: coffeeImage,
    badge: "Trending",
    isPopular: false,
  },
  {
    id: 10,
    name: "Mushroom Chilli Dry",
    description: "Crispy mushrooms tossed in fiery chilli sauce with a smoky finish.",
    price: "₹269",
    category: "veg_starters",
    image: coffeeImage,
    badge: "Spice Lovers",
    isPopular: false,
  },
  {
    id: 11,
    name: "Crispy Corn",
    description: "Crunchy golden corn tossed in tangy spices and herbs.",
    price: "₹199",
    category: "veg_starters",
    image: coffeeImage,
    badge: "Snack Star",
    isPopular: true,
  },
  {
    id: 12,
    name: "Chilli Potato",
    description: "Crispy potato fingers tossed in sweet and spicy chilli sauce.",
    price: "₹199",
    category: "veg_starters",
    image: coffeeImage,
    badge: "Crowd Favorite",
    isPopular: true,
  },
  {
    id: 13,
    name: "Honey Chilli Potato",
    description: "Perfect balance of sweet honey glaze and spicy chilli sauce.",
    price: "₹219",
    category: "veg_starters",
    image: coffeeImage,
    badge: "Sweet & Spicy",
    isPopular: false,
  },

  {
    id: 14,
    name: "Veg Fried Rice",
    description: "Wok-tossed rice with fresh veggies and light soy seasoning.",
    price: "₹209",
    category: "veg_starters",
    image: coffeeImage,
    badge: "Classic Choice",
    isPopular: true,
  },
  {
    id: 15,
    name: "Paneer Fried Rice",
    description: "Flavorful fried rice loaded with soft paneer cubes.",
    price: "₹239",
    category: "veg_starters",
    image: coffeeImage,
    badge: "Protein Boost",
    isPopular: false,
  },
  {
    id: 16,
    name: "Schezwan Fried Rice",
    description: "Fiery Schezwan rice with bold garlic-chilli flavors.",
    price: "₹239",
    category: "veg_starters",
    image: coffeeImage,
    badge: "Spice Alert",
    isPopular: true,
  },
  {
    id: 17,
    name: "Veg Hakka Noodles",
    description: "Classic stir-fried noodles with crunchy veggies and mild seasoning.",
    price: "₹119",
    category: "veg_starters",
    image: coffeeImage,
    badge: "Budget Pick",
    isPopular: true,
  },
  {
    id: 18,
    name: "Veg Schezwan Noodles",
    description: "Hot and spicy noodles tossed in Schezwan sauce.",
    price: "₹239",
    category: "veg_starters",
    image: coffeeImage,
    badge: "Hot Favorite",
    isPopular: false,
  },
  {
    id: 19,
    name: "Chilli Garlic Noodles",
    description: "Aromatic noodles tossed with roasted garlic and chilli flakes.",
    price: "₹259",
    category: "veg_starters",
    image: coffeeImage,
    badge: "Garlic Lovers",
    isPopular: false,
  },
  {
    id: 20,
    name: "American Chopsuey",
    description: "Crispy noodles topped with sweet-tangy vegetable gravy.",
    price: "₹229",
    category: "veg_starters",
    image: coffeeImage,
    badge: "Signature Dish",
    isPopular: true,
  },
  //  momos / rolls
  {
    id: 21,
    name: "Veg Momos",
    description: "Steamed dumplings stuffed with fresh veggies and mild spices.",
    price: "₹149",
    category: "momos_rolls",
    image: coffeeImage,
    badge: "Light Bite",
    isPopular: true,
  },
  {
    id: 22,
    name: "Paneer Momos",
    description: "Soft momos filled with spiced paneer for a rich, creamy taste.",
    price: "₹199",
    category: "momos_rolls",
    image: coffeeImage,
    badge: "Best Seller",
    isPopular: true,
  },
  {
    id: 23,
    name: "Crispy Momos",
    description: "Deep-fried momos served crunchy on the outside, juicy inside.",
    price: "₹189",
    category: "momos_rolls",
    image: coffeeImage,
    badge: "Crunchy Favorite",
    isPopular: true,
  },
  {
    id: 24,
    name: "Cheese Corn Momos",
    description: "A cheesy delight filled with sweet corn and melted cheese.",
    price: "₹199",
    category: "momos_rolls",
    image: coffeeImage,
    badge: "Kids’ Choice",
    isPopular: false,
  },
  {
    id: 25,
    name: "Spring Roll",
    description: "Golden fried rolls packed with vegetables and light seasoning.",
    price: "₹199",
    category: "momos_rolls",
    image: coffeeImage,
    badge: "Classic Snack",
    isPopular: true,
  },
  {
    id: 26,
    name: "Paneer Spring Roll",
    description: "Crispy rolls stuffed with spiced paneer filling.",
    price: "₹209",
    category: "momos_rolls",
    image: coffeeImage,
    badge: "Paneer Love",
    isPopular: false,
  },
  {
    id: 27,
    name: "Chinese Bhel",
    description: "A crunchy fusion snack with noodles, veggies, and tangy sauces.",
    price: "₹219",
    category: "momos_rolls",
    image: coffeeImage,
    badge: "Fusion Hit",
    isPopular: true,
  },

  // TANDOOR STARTERS
  {
    id: 28,
    name: "Paneer Tikka Masala",
    description: "Smoky tandoor-grilled paneer marinated in bold masala spices.",
    price: "₹299",
    category: "tandoor_starters",
    image: coffeeImage,
    badge: "Chef’s Special",
    isPopular: true,
  },
  {
    id: 29,
    name: "Paneer Malai Tikka",
    description: "Creamy, melt-in-mouth paneer grilled with rich malai marinade.",
    price: "₹329",
    category: "tandoor_starters",
    image: coffeeImage,
    badge: "Premium Pick",
    isPopular: true,
  },
  {
    id: 30,
    name: "Hariyali Paneer Tikka",
    description: "Fresh green-herb marinated paneer grilled to perfection.",
    price: "₹319",
    category: "tandoor_starters",
    image: coffeeImage,
    badge: "Herb Fresh",
    isPopular: false,
  },
  {
    id: 31,
    name: "Stuffed Mushroom Tikka",
    description: "Juicy mushrooms stuffed with spiced filling and grilled.",
    price: "₹319",
    category: "tandoor_starters",
    image: coffeeImage,
    badge: "Unique Taste",
    isPopular: false,
  },
  {
    id: 32,
    name: "Dahi Kurkure Kabab",
    description: "Crunchy outside, creamy inside kababs made with hung curd.",
    price: "₹299",
    category: "tandoor_starters",
    image: coffeeImage,
    badge: "Crispy Delight",
    isPopular: true,
  },
  {
    id: 33,
    name: "Dahi Kabab",
    description: "Soft and creamy kababs with mild spices and smooth texture.",
    price: "₹289",
    category: "tandoor_starters",
    image: coffeeImage,
    badge: "Soft & Creamy",
    isPopular: false,
  },
  {
    id: 34,
    name: "Hara Bhara Kabab",
    description: "Healthy kababs made with spinach, peas, and Indian spices.",
    price: "₹289",
    category: "tandoor_starters",
    image: coffeeImage,
    badge: "Healthy Choice",
    isPopular: true,
  },
  {
    id: 35,
    name: "Soya Chaap Masala",
    description: "Tandoor-grilled soya chaap tossed in rich masala marinade.",
    price: "₹279",
    category: "tandoor_starters",
    image: coffeeImage,
    badge: "Protein Power",
    isPopular: false,
  },
  {
    id: 36,
    name: "Achari Soya Chaap",
    description: "Tangy pickle-flavored soya chaap with smoky tandoor taste.",
    price: "₹289",
    category: "tandoor_starters",
    image: coffeeImage,
    badge: "Tangy Twist",
    isPopular: true,
  },
  {
    id: 37,
    name: "Punjabi Malai Chaap",
    description: "Rich, creamy chaap grilled with Punjabi-style malai marinade.",
    price: "₹299",
    category: "tandoor_starters",
    image: coffeeImage,
    badge: "House Favorite",
    isPopular: true,
  },
  {
    id: 38,
    name: "Lehsuni Chaap",
    description: "Garlic-flavored chaap grilled for bold and aromatic taste.",
    price: "₹289",
    category: "tandoor_starters",
    image: coffeeImage,
    badge: "Garlic Lovers",
    isPopular: false,
  },
  {
    id: 39,
    name: "Punjabi Masala Chaap",
    description: "Spicy Punjabi-style chaap with robust tandoori masala.",
    price: "₹289",
    category: "tandoor_starters",
    image: coffeeImage,
    badge: "Spicy Pick",
    isPopular: false,
  },
  // PANEER SPECIAL — MAIN COURSE
  {
    id: 40,
    name: "Matar Paneer",
    description: "Soft paneer cubes cooked with green peas in a rich tomato gravy.",
    price: "₹249",
    category: "paneer_special",
    image: coffeeImage,
    badge: "Classic Comfort",
    isPopular: true,
  },
  {
    id: 41,
    name: "Shahi Paneer",
    description: "Royal-style creamy paneer in a mildly sweet cashew gravy.",
    price: "₹289",
    category: "paneer_special",
    image: coffeeImage,
    badge: "Royal Treat",
    isPopular: true,
  },
  {
    id: 42,
    name: "Paneer Handi",
    description: "Traditional handi-cooked paneer in thick, aromatic gravy.",
    price: "₹279",
    category: "paneer_special",
    image: coffeeImage,
    badge: "House Special",
    isPopular: false,
  },
  {
    id: 43,
    name: "Paneer Lababdar",
    description: "Rich tomato-onion gravy with paneer and buttery finish.",
    price: "₹299",
    category: "paneer_special",
    image: coffeeImage,
    badge: "Best Seller",
    isPopular: true,
  },
  {
    id: 44,
    name: "Paneer Makhani",
    description: "Silky smooth butter gravy with tender paneer cubes.",
    price: "₹299",
    category: "paneer_special",
    image: coffeeImage,
    badge: "Butter Lovers",
    isPopular: true,
  },
  {
    id: 45,
    name: "Paneer Bhujia",
    description: "Spicy, semi-dry paneer tossed with onions and bold masala.",
    price: "₹279",
    category: "paneer_special",
    image: coffeeImage,
    badge: "Spicy Pick",
    isPopular: false,
  },
  {
    id: 46,
    name: "Kadhai Paneer",
    description: "Paneer cooked with capsicum and onion in smoky kadhai masala.",
    price: "₹269",
    category: "paneer_special",
    image: coffeeImage,
    badge: "North Indian Favorite",
    isPopular: true,
  },
  {
    id: 47,
    name: "Paneer Do Pyaza",
    description: "Paneer cooked with double onions in rich tomato gravy.",
    price: "₹289",
    category: "paneer_special",
    image: coffeeImage,
    badge: "Onion Lovers",
    isPopular: false,
  },
  {
    id: 48,
    name: "Paneer Butter Masala",
    description: "Creamy, buttery tomato gravy with soft paneer cubes.",
    price: "₹279",
    category: "paneer_special",
    image: coffeeImage,
    badge: "Top Rated",
    isPopular: true,
  },
  {
    id: 49,
    name: "Palak Paneer",
    description: "Healthy spinach gravy blended with tender paneer cubes.",
    price: "₹269",
    category: "paneer_special",
    image: coffeeImage,
    badge: "Healthy Choice",
    isPopular: true,
  },
  {
    id: 50,
    name: "Paneer Kaleji",
    description: "Spicy, masaledar paneer cooked in rich onion-tomato base.",
    price: "₹299",
    category: "paneer_special",
    image: coffeeImage,
    badge: "Spice Lovers",
    isPopular: false,
  },
  {
    id: 51,
    name: "Paneer Tikka Masala",
    description: "Tandoor-grilled paneer simmered in creamy masala gravy.",
    price: "₹299",
    category: "paneer_special",
    image: coffeeImage,
    badge: "Chef’s Special",
    isPopular: true,
  },
  {
    id: 52,
    name: "Paneer Pasanda",
    description: "Stuffed paneer slices in rich, royal-style gravy.",
    price: "₹299",
    category: "paneer_special",
    image: coffeeImage,
    badge: "Royal Pick",
    isPopular: false,
  },
  {
    id: 53,
    name: "Paneer Kali Mirch",
    description: "Paneer cooked in a bold black pepper gravy.",
    price: "₹299",
    category: "paneer_special",
    image: coffeeImage,
    badge: "Pepper Punch",
    isPopular: false,
  },
  {
    id: 54,
    name: "Paneer Kolapuri",
    description: "Spicy Kolhapuri-style gravy with fiery red chillies.",
    price: "₹299",
    category: "paneer_special",
    image: coffeeImage,
    badge: "Extra Spicy",
    isPopular: true,
  },

  // INDIAN GRAVY — MAIN COURSE
  {
    id: 55,
    name: "Mushroom Kaleji",
    description: "Spicy mushroom curry cooked in rich kaleji-style masala.",
    price: "₹309",
    category: "indian_gravy",
    image: coffeeImage,
    badge: "Spicy Star",
    isPopular: false,
  },
  {
    id: 56,
    name: "Mushroom Masala",
    description: "Juicy mushrooms in thick onion-tomato masala gravy.",
    price: "₹299",
    category: "indian_gravy",
    image: coffeeImage,
    badge: "All-Time Favorite",
    isPopular: true,
  },
  {
    id: 57,
    name: "Matar Mushroom",
    description: "Mushrooms and green peas cooked in flavorful curry.",
    price: "₹299",
    category: "indian_gravy",
    image: coffeeImage,
    badge: "Comfort Dish",
    isPopular: false,
  },
  {
    id: 58,
    name: "Mushroom Do Pyaza",
    description: "Mushrooms cooked with double onions in rich gravy.",
    price: "₹299",
    category: "indian_gravy",
    image: coffeeImage,
    badge: "Onion Boost",
    isPopular: false,
  },
  {
    id: 59,
    name: "Aloo Jeera",
    description: "Lightly spiced potatoes tossed with cumin seeds.",
    price: "₹199",
    category: "indian_gravy",
    image: coffeeImage,
    badge: "Simple & Tasty",
    isPopular: true,
  },
  {
    id: 60,
    name: "Aloo Dum",
    description: "Baby potatoes cooked in rich, spiced gravy.",
    price: "₹219",
    category: "indian_gravy",
    image: coffeeImage,
    badge: "Comfort Food",
    isPopular: false,
  },
  {
    id: 61,
    name: "Kashmiri Aloo Dum",
    description: "Slow-cooked potatoes in aromatic Kashmiri-style gravy.",
    price: "₹249",
    category: "indian_gravy",
    image: coffeeImage,
    badge: "Regional Special",
    isPopular: true,
  },
  {
    id: 62,
    name: "Mix Veg",
    description: "Seasonal vegetables cooked in homestyle curry.",
    price: "₹249",
    category: "indian_gravy",
    image: coffeeImage,
    badge: "Family Favorite",
    isPopular: true,
  },
  {
    id: 63,
    name: "Malai Kofta",
    description: "Soft paneer-potato dumplings in rich creamy gravy.",
    price: "₹299",
    category: "indian_gravy",
    image: coffeeImage,
    badge: "Royal Delight",
    isPopular: true,
  },
  {
    id: 64,
    name: "Punjabi Chola",
    description: "Classic Punjabi chickpea curry with bold spices.",
    price: "₹239",
    category: "indian_gravy",
    image: coffeeImage,
    badge: "Dhaba Style",
    isPopular: true,
  },
  // DAAL — MAIN COURSE
  {
    id: 65,
    name: "Daal Fry",
    description: "Classic yellow lentils tempered with garlic and Indian spices.",
    price: "₹219",
    category: "daal",
    image: coffeeImage,
    badge: "Everyday Favorite",
    isPopular: true,
  },
  {
    id: 66,
    name: "Daal Tadka",
    description: "Smooth dal topped with sizzling ghee tadka and cumin.",
    price: "₹249",
    category: "daal",
    image: coffeeImage,
    badge: "Comfort Bowl",
    isPopular: true,
  },
  {
    id: 67,
    name: "Daal Makhani",
    description: "Slow-cooked black lentils in rich, buttery gravy.",
    price: "₹299",
    category: "daal",
    image: coffeeImage,
    badge: "Chef’s Special",
    isPopular: true,
  },
  {
    id: 68,
    name: "Punjabi Daal Tadka",
    description: "Dhaba-style dal with bold spices and smoky tempering.",
    price: "₹279",
    category: "daal",
    image: coffeeImage,
    badge: "Dhaba Style",
    isPopular: false,
  },

  // RICE / BIRYANI — MAIN COURSE
  {
    id: 69,
    name: "Steam Rice",
    description: "Fluffy basmati rice, perfect with any curry.",
    price: "₹119",
    category: "rice_biryani",
    image: coffeeImage,
    badge: "Simple & Pure",
    isPopular: true,
  },
  {
    id: 70,
    name: "Jeera Rice",
    description: "Aromatic basmati rice tossed with cumin seeds.",
    price: "₹149",
    category: "rice_biryani",
    image: coffeeImage,
    badge: "Light & Fragrant",
    isPopular: true,
  },
  {
    id: 71,
    name: "Veg Pulao",
    description: "Mildly spiced rice cooked with seasonal vegetables.",
    price: "₹199",
    category: "rice_biryani",
    image: coffeeImage,
    badge: "Family Pick",
    isPopular: false,
  },
  {
    id: 72,
    name: "Veg Biryani",
    description: "Fragrant basmati rice layered with spiced vegetables.",
    price: "₹249",
    category: "rice_biryani",
    image: coffeeImage,
    badge: "Classic Choice",
    isPopular: true,
  },
  {
    id: 73,
    name: "Paneer Tikka Biryani",
    description: "Smoky paneer tikka layered with aromatic biryani rice.",
    price: "₹299",
    category: "rice_biryani",
    image: coffeeImage,
    badge: "Signature Dish",
    isPopular: true,
  },

  // BREADS / PARATHA — MAIN COURSE
  {
    id: 74,
    name: "Tandoori Roti",
    description: "Classic clay-oven baked roti with smoky flavor.",
    price: "₹20",
    category: "breads_paratha",
    image: coffeeImage,
    badge: "Daily Staple",
    isPopular: true,
  },
  {
    id: 75,
    name: "Tandoori Roti Butter",
    description: "Soft tandoori roti brushed with rich butter.",
    price: "₹25",
    category: "breads_paratha",
    image: coffeeImage,
    badge: "Butter Boost",
    isPopular: true,
  },
  {
    id: 76,
    name: "Laccha Paratha",
    description: "Flaky, layered paratha cooked golden on the tawa.",
    price: "₹50",
    category: "breads_paratha",
    image: coffeeImage,
    badge: "Crispy Layers",
    isPopular: true,
  },
  {
    id: 77,
    name: "Butter Naan",
    description: "Soft naan glazed with melted butter.",
    price: "₹60",
    category: "breads_paratha",
    image: coffeeImage,
    badge: "Top Seller",
    isPopular: true,
  },
  {
    id: 78,
    name: "Missi Roti",
    description: "Traditional spiced roti made with gram flour.",
    price: "₹40",
    category: "breads_paratha",
    image: coffeeImage,
    badge: "Desi Taste",
    isPopular: false,
  },
  {
    id: 79,
    name: "Aloo Kulcha",
    description: "Stuffed kulcha filled with spiced potato mixture.",
    price: "₹69",
    category: "breads_paratha",
    image: coffeeImage,
    badge: "Stuffed Delight",
    isPopular: true,
  },
  {
    id: 80,
    name:"Onion Kulcha",
    description: "Soft kulcha stuffed with spiced onion filling.",
    price: "₹79",
    category: "breads_paratha",
    image: coffeeImage,
    badge: "Onion Lovers",
    isPopular: false,
  },
  {
    id: 81,
    name: "Mix Kulcha",
    description: "Kulcha stuffed with a mix of veggies and spices.",
    price: "₹89",
    category: "breads_paratha",
    image: coffeeImage,
    badge: "Loaded Bite",
    isPopular: false,
  },
  {
    id: 82,
    name: "Paneer Kulcha",
    description: "Soft kulcha stuffed with spiced paneer filling.",
    price: "₹99",
    category: "breads_paratha",
    image: coffeeImage,
    badge: "Paneer Love",
    isPopular: true,
  },
  {
    id: 83,
    name: "Aloo Paratha",
    description: "Classic paratha stuffed with seasoned potatoes.",
    price: "₹99",
    category: "breads_paratha",
    image: coffeeImage,
    badge: "Breakfast Star",
    isPopular: true,
  },
  {
    id: 84,
    name: "Mirch Paratha",
    description: "Spicy paratha stuffed with green chilli mix.",
    price: "₹79",
    category: "breads_paratha",
    image: coffeeImage,
    badge: "Spice Kick",
    isPopular: false,
  },
  {
    id: 85,
    name: "Paneer Paratha",
    description: "Paratha stuffed with rich paneer masala.",
    price: "₹129",
    category: "breads_paratha",
    image: coffeeImage,
    badge: "Protein Packed",
    isPopular: true,
  },
  {
    id: 86,
    name: "Onion Paratha",
    description: "Soft paratha filled with spiced onion stuffing.",
    price: "₹99",
    category: "breads_paratha",
    image: coffeeImage,
    badge: "Simple & Tasty",
    isPopular: false,
  },
  {
    id: 87,
    name: "Mix Paratha",
    description: "Loaded paratha stuffed with mixed vegetables.",
    price: "₹119",
    category: "breads_paratha",
    image: coffeeImage,
    badge: "Veggie Boost",
    isPopular: false,
  },
  {
    id: 88,
    name: "Gobhi Paratha",
    description: "Paratha stuffed with spiced cauliflower filling.",
    price: "₹109",
    category: "breads_paratha",
    image: coffeeImage,
    badge: "North Indian Favorite",
    isPopular: true,
  },
  {
    id: 89,
    name: "Mooli Paratha",
    description: "Soft paratha stuffed with fresh radish masala.",
    price: "₹99",
    category: "breads_paratha",
    image: coffeeImage,
    badge: "Traditional Pick",
    isPopular: false,
  },
  // THALI
  {
    id: 90,
    name: "Normal Thali",
    description: "A wholesome everyday thali with jeera aloo, dal fry, roti, rice, and salad.",
    price: "₹199",
    category: "thali",
    image: coffeeImage,
    badge: "Value Meal",
    isPopular: true,
  },
  {
    id: 91,
    name: "Deluxe Thali",
    description: "A richer thali with matar paneer, aloo gobhi, dal tadka, jeera rice, butter roti, and salad.",
    price: "₹299",
    category: "thali",
    image: coffeeImage,
    badge: "Best Seller",
    isPopular: true,
  },
  {
    id: 92,
    name: "Special Thali",
    description: "A grand feast with kadhai paneer, chola masala, mix veg, dal makhani, naan, papad, and sweet.",
    price: "₹369",
    category: "thali",
    image: coffeeImage,
    badge: "Chef’s Special",
    isPopular: true,
  },

  // COMBOS
  {
    id: 93,
    name: "Steam Rice + Chola",
    description: "Comfort combo of fluffy rice paired with spicy Punjabi chola.",
    price: "₹149",
    category: "combos",
    image: coffeeImage,
    badge: "Quick Bite",
    isPopular: true,
  },
  {
    id: 94,
    name: "Steam Rice + Daal Tadka",
    description: "Simple and satisfying combo of rice with rich dal tadka.",
    price: "₹199",
    category: "combos",
    image: coffeeImage,
    badge: "Comfort Combo",
    isPopular: true,
  },
  {
    id: 95,
    name: "Chola Bhatura + Cold Drink",
    description: "Classic chola bhatura served with a refreshing cold drink.",
    price: "₹149",
    category: "combos",
    image: coffeeImage,
    badge: "Street Favorite",
    isPopular: true,
  },
  {
    id: 96,
    name: "Matar Paneer + Baby Naan",
    description: "Soft paneer in rich gravy paired with fluffy baby naan.",
    price: "₹169",
    category: "combos",
    image: coffeeImage,
    badge: "Perfect Pair",
    isPopular: false,
  },
  {
    id: 97,
    name: "Pav Bhaji + Cold Drink",
    description: "Buttery pav bhaji served with a chilled soft drink.",
    price: "₹199",
    category: "combos",
    image: coffeeImage,
    badge: "Evening Special",
    isPopular: true,
  },
];

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredItems =
    activeCategory === "all"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-20">
        {/* Hero */}
        <section className="section-padding bg-gradient-romantic">
          <div className="container-romantic text-center">
            <p className="text-wine font-medium text-sm tracking-[0.2em] uppercase mb-4 animate-fade-up">
              Our Menu
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6 animate-fade-up leading-tight">
              Flavors Crafted with
              <br />
              <span className="italic text-wine">Love & Passion</span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto animate-fade-up">
              From comforting classics to romantic specials, every dish is a story
              waiting to be savored.
            </p>
          </div>
        </section>

        {/* Category Filter */}
        <section className="py-8 bg-background border-b border-border sticky top-20 z-40">
          <div className="container-romantic">
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide justify-start md:justify-center">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                    activeCategory === category.id
                      ? "bg-wine text-cream"
                      : "bg-cream text-foreground hover:bg-rose-light"
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Menu Grid */}
        <section className="section-padding bg-cream">
          <div className="container-romantic">
            {/* Category Title for filtered view */}
            {activeCategory !== "all" && (
              <div className="mb-12 text-center">
                <h2 className="font-serif text-2xl md:text-3xl text-foreground">
                  {categories.find((c) => c.id === activeCategory)?.name}
                </h2>
              </div>
            )}

            {/* Items Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="card-romantic overflow-hidden group"
                >
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {/* Badges */}
                    <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                      {item.badge && (
                        <span className="flex items-center gap-1.5 px-3 py-1.5 bg-wine text-cream text-xs font-medium rounded-full">
                          <Heart size={12} className="fill-current" />
                          {item.badge}
                        </span>
                      )}
                      {item.isPopular && (
                        <span className="flex items-center gap-1.5 px-3 py-1.5 bg-gold text-espresso text-xs font-medium rounded-full">
                          <Star size={12} className="fill-current" />
                          Most Loved
                        </span>
                      )}
                    </div>
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-espresso/0 group-hover:bg-espresso/10 transition-colors duration-500" />
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <h3 className="font-serif text-xl text-foreground">
                        {item.name}
                      </h3>
                      <span className="text-wine font-bold text-lg flex-shrink-0">
                        {item.price}
                      </span>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Empty State */}
            {filteredItems.length === 0 && (
              <div className="text-center py-16">
                <p className="text-muted-foreground">
                  No items found in this category.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Special Note */}
        <section className="py-16 bg-background">
          <div className="container-romantic">
            <div className="max-w-2xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 text-wine mb-4">
                <Flame size={20} />
                <span className="font-medium text-sm tracking-wide uppercase">
                  A Note from Our Kitchen
                </span>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                All our dishes are prepared fresh to order. Prices are inclusive of
                all taxes. For any dietary requirements or allergies, please inform
                our staff. We're always happy to customize dishes for you!
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Menu;
