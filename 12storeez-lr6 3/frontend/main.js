import './style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { HomePage } from './pages/home/index.js';
import { MainPage } from './pages/main/index.js';
import { ProductPage } from './pages/product/index.js';
import { EditPage } from './pages/edit/index.js';
import { store } from './data/store.js';

const root = document.getElementById('root');
const navigate = path => { location.hash = path; };

function route() {
  const path = location.hash.slice(1) || '/';
  const editMatch = path.match(/^\/edit\/(\d+)$/);
  let page;
  if (path === '/add') page = new EditPage(root, null, navigate);
  else if (editMatch) page = new EditPage(root, editMatch[1], navigate);
  else {
    const match = path.match(/^\/product\/(\d+)$/);
    if (match) page = new ProductPage(root, match[1], navigate);
    else if (path === '/catalog') page = new MainPage(root, navigate);
    else page = new HomePage(root, navigate);
  }
  page.render();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
store.load()
  .then(route)
  .catch(error => {
    root.innerHTML = `<main class="container py-5"><h2>Не удалось загрузить товары</h2><p>${error.message}</p><p>Проверь, что backend из ЛР4 запущен на http://localhost:3000.</p></main>`;
  });
