// Домашнее задание 1 — задания по имени и фамилии.
// Имя на «В»: задания 1.2 и 1.8.
// Фамилия на «М»: задание 2.8.

/**
 * Задание 1.2.
 * Возвращает количество повторяющихся элементов массива.
 * Повторяющимся считается значение, которое встречается более одного раза.
 */
export function countIdentic(arr) {
  const counts = new Map();

  for (const item of arr) {
    counts.set(item, (counts.get(item) || 0) + 1);
  }

  let repeatedValues = 0;
  for (const count of counts.values()) {
    if (count > 1) repeatedValues += 1;
  }

  return repeatedValues;
}

/**
 * Задание 1.8.
 * Вычисляет среднее арифметическое элементов массива.
 */
export function averageArray(arr) {
  if (arr.length === 0) return 0;

  let sum = 0;
  let index = 0;

  while (index < arr.length) {
    sum += Number(arr[index]);
    index += 1;
  }

  return sum / arr.length;
}

/**
 * Задание 2.8.
 * Возвращает сумму всех уникальных (неповторяющихся) чисел массива.
 */
export function sumUniqueElements(arr) {
  const counts = new Map();

  for (const value of arr) {
    counts.set(value, (counts.get(value) || 0) + 1);
  }

  let sum = 0;
  for (const [value, count] of counts) {
    if (count === 1) sum += Number(value);
  }

  return sum;
}

// Пример коллекции товаров магазина 12 STOREEZ.
// Здесь используются строки, объекты и массив (коллекция).
export const productCollection = [
  { title: 'Пальто', price: 25000, tag: 'New' },
  { title: 'Жакет', price: 18000, tag: 'Sale' },
  { title: 'Сумка', price: 25000, tag: 'New' },
  { title: 'Платье', price: 32000, tag: 'Basic' }
];

/**
 * Поиск первой новинки с помощью цикла do...while.
 * Цикл останавливается по смысловому условию: товар найден или список закончился.
 */
export function findFirstNewProduct(items) {
  if (items.length === 0) return null;

  const iterator = items[Symbol.iterator]();
  let step = iterator.next();
  let result = null;

  do {
    if (!step.done && step.value.tag === 'New') {
      result = step.value;
    } else if (!step.done) {
      step = iterator.next();
    }
  } while (result === null && !step.done);

  return result;
}
