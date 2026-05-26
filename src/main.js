import { products } from './data.js';
import { createProductCard } from './components/ProductCard.js';

const app = document.querySelector('#app');
const container = document.createElement('div');
container.className = 'container';

function init() {
    document.body.innerHTML = '<h1>My Shopping Store</h1>';
    document.body.appendChild(container);
    products.forEach(product => {
        container.appendChild(createProductCard(product));
    });
}
init();
