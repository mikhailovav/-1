const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;
const DATA = path.join(__dirname, 'data', 'products.json');
app.use(express.json());
function read() { return JSON.parse(fs.readFileSync(DATA, 'utf8')); }
function write(items) { fs.writeFileSync(DATA, JSON.stringify(items, null, 2), 'utf8'); }
app.get('/products', (req, res) => {
  let items = read();
  if (req.query.category) items = items.filter(p => p.category === req.query.category);
  res.json(items);
});
app.get('/products/:id', (req, res) => {
  const item = read().find(p => p.id === Number(req.params.id));
  if (!item) return res.status(404).json({ error: 'Товар не найден' });
  res.json(item);
});
app.post('/products', (req, res) => {
  const items = read();
  const item = { ...req.body, id: items.reduce((m,p) => Math.max(m,p.id), 0) + 1 };
  items.push(item); write(items); res.status(201).json(item);
});
app.patch('/products/:id', (req, res) => {
  const items = read(), i = items.findIndex(p => p.id === Number(req.params.id));
  if (i < 0) return res.status(404).json({ error: 'Товар не найден' });
  items[i] = { ...items[i], ...req.body, id: items[i].id }; write(items); res.json(items[i]);
});
app.delete('/products/:id', (req, res) => {
  const items = read(), next = items.filter(p => p.id !== Number(req.params.id));
  if (next.length === items.length) return res.status(404).json({ error: 'Товар не найден' });
  write(next); res.status(204).end();
});
app.use(express.static(path.join(__dirname, 'public')));
app.get('*', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));
app.listen(PORT, () => console.log(`12 STOREEZ запущен: http://localhost:${PORT}`));
