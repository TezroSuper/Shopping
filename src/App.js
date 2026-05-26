import { Header } from './components/Header.js';
import { Banner } from './components/Banner.js';
import { ProductCard } from './components/ProductCard.js';
import { Footer } from './components/Footer.js';

const app = document.getElementById('app');
app.innerHTML = Header() + Banner() + '<div class="container"><div class="section-title">Today\'s Best Deals</div><div class="grid" id="products"></div></div>' + Footer();

const products = [{name:'Banana', price:160, discount:20}, {name:'Milk', price:190, discount:25}];
const list = document.getElementById('products');
products.forEach(p => list.innerHTML += ProductCard(p));
