import { STOCK_URL } from './stockUrls.js';

// Универсальная функция запросов на XMLHttpRequest (XHR)
export function sendRequest(method, url = STOCK_URL, data = null) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open(method, url);
    if (data !== null) xhr.setRequestHeader('Content-Type', 'application/json');
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        if (xhr.status === 204 || !xhr.responseText) return resolve(null);
        try { resolve(JSON.parse(xhr.responseText)); }
        catch (error) { reject(new Error('Сервер вернул некорректный JSON')); }
      } else {
        let message = `Ошибка запроса: ${xhr.status}`;
        try { message = JSON.parse(xhr.responseText).error || message; } catch {}
        reject(new Error(message));
      }
    };
    xhr.onerror = () => reject(new Error('Сетевая ошибка или запрос заблокирован браузером (возможна CORS)'));
    xhr.send(data === null ? null : JSON.stringify(data));
  });
}
