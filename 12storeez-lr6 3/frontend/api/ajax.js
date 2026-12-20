// Универсальная функция запросов к API через Fetch API
export async function sendRequest(method, url = '/products', data = null) {
  const options = { method, headers: {} };
  if (data !== null) {
    options.headers['Content-Type'] = 'application/json';
    options.body = JSON.stringify(data);
  }
  let response;
  try {
    response = await fetch(url, options);
  } catch {
    throw new Error('Не удалось связаться с сервером');
  }
  if (response.status === 204) return null;
  const result = await response.json().catch(() => null);
  if (!response.ok) throw new Error(result?.error || `Ошибка запроса: ${response.status}`);
  return result;
}
