const fs = require('fs');
const path = require('path');

let dataFilePath;

function init(filePath) {
  dataFilePath = filePath;
  const directory = path.dirname(dataFilePath);

  if (!fs.existsSync(directory)) {
    fs.mkdirSync(directory, { recursive: true });
  }

  if (!fs.existsSync(dataFilePath)) {
    fs.writeFileSync(dataFilePath, '[]', 'utf8');
  }
}

function readAll() {
  if (!dataFilePath) {
    throw new Error('Сервис товаров не инициализирован');
  }

  const content = fs.readFileSync(dataFilePath, 'utf8');
  const products = JSON.parse(content || '[]');

  if (!Array.isArray(products)) {
    throw new Error('Файл products.json должен содержать массив товаров');
  }

  return products;
}

function writeAll(products) {
  fs.writeFileSync(dataFilePath, JSON.stringify(products, null, 2), 'utf8');
}

function getAll(filters = {}) {
  let products = readAll();

  if (filters.category) {
    products = products.filter(p =>
      p.category.toLowerCase() === String(filters.category).toLowerCase()
    );
  }

  if (filters.color) {
    products = products.filter(p =>
      p.color.toLowerCase() === String(filters.color).toLowerCase()
    );
  }

  if (filters.maxPrice !== undefined) {
    const maxPrice = Number(filters.maxPrice);
    if (!Number.isNaN(maxPrice)) {
      products = products.filter(p => p.price <= maxPrice);
    }
  }

  return products;
}

function getById(id) {
  return readAll().find(p => p.id === Number(id)) || null;
}

function create(productData) {
  const products = readAll();
  const maxId = products.reduce((max, p) => Math.max(max, Number(p.id) || 0), 0);

  const product = {
    id: maxId + 1,
    name: productData.name,
    category: productData.category,
    price: Number(productData.price),
    color: productData.color,
    inStock: productData.inStock === undefined ? true : Boolean(productData.inStock)
  };

  products.push(product);
  writeAll(products);
  return product;
}

function update(id, updates) {
  const products = readAll();
  const index = products.findIndex(p => p.id === Number(id));

  if (index === -1) return null;

  const allowedFields = ['name', 'category', 'price', 'color', 'inStock'];
  const cleanUpdates = {};

  for (const field of allowedFields) {
    if (updates[field] !== undefined) {
      cleanUpdates[field] = field === 'price'
        ? Number(updates[field])
        : updates[field];
    }
  }

  products[index] = { ...products[index], ...cleanUpdates };
  writeAll(products);
  return products[index];
}

function remove(id) {
  const products = readAll();
  const index = products.findIndex(p => p.id === Number(id));

  if (index === -1) return false;

  products.splice(index, 1);
  writeAll(products);
  return true;
}

module.exports = {
  init,
  getAll,
  getById,
  create,
  update,
  remove
};
