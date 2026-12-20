# 12 STOREEZ — лабораторная работа №6

## Запуск

Требуется установленный Node.js (LTS).

1. Откройте эту папку в VS Code.
2. В терминале выполните: `npm install`
3. Соберите frontend: `npm run build`
4. Запустите сервер: `npm start`
5. Откройте в браузере: http://localhost:3000

Для остановки сервера нажмите Ctrl+C (на macOS также Control+C).

## Реализовано

- frontend собран Vite в один файл `bundle.js` и CSS-ассет в `backend/public`;
- backend на Express одновременно отдаёт frontend и REST API;
- запросы выполняются через Fetch API и async/await;
- GET `/products` — список товаров;
- GET `/products/:id` — один товар;
- POST `/products` — добавление;
- PATCH `/products/:id` — редактирование;
- DELETE `/products/:id` — удаление;
- данные сохраняются в `backend/data/products.json`.

Frontend и API работают с одного origin (`http://localhost:3000`), поэтому CORS-настройка не требуется.

## Важно

Исходники frontend находятся в `frontend/`. После изменения исходников обязательно повторите `npm run build`, затем обновите страницу браузера.
