# Лабораторная работа 4 — Storeez API

Backend интернет-магазина на Node.js и Express с хранением товаров в JSON-файле.

## Структура

```text
storeez-api-lr4/
├── src/
│   ├── controllers/
│   │   └── productsController.js
│   ├── data/
│   │   └── products.json
│   ├── routes/
│   │   └── products.js
│   ├── services/
│   │   └── productsService.js
│   └── index.js
├── package.json
└── README.md
```

## Запуск

1. Установить Node.js.
2. Открыть папку проекта в VS Code.
3. Открыть терминал в папке проекта.
4. Выполнить:

```bash
npm install
npm run dev
```

Сервер будет доступен по адресу `http://localhost:3000`.

## API

| Метод | URL | Назначение |
|---|---|---|
| GET | `/products` | Получить все товары |
| GET | `/products/1` | Получить товар по ID |
| POST | `/products` | Добавить товар |
| PATCH | `/products/1` | Изменить товар |
| DELETE | `/products/1` | Удалить товар |

Фильтры для GET `/products`:

- `?category=Платья`
- `?color=Черный`
- `?maxPrice=20000`

Фильтры можно комбинировать: `/products?color=Черный&maxPrice=30000`.

## Пример POST

Отправить на `http://localhost:3000/products` с заголовком `Content-Type: application/json`:

```json
{
  "name": "Кожаная сумка",
  "category": "Сумки",
  "price": 25990,
  "color": "Черный",
  "inStock": true
}
```

Данные сохраняются в `src/data/products.json`.
