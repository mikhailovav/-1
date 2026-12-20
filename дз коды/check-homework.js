import {
  countIdentic,
  averageArray,
  sumUniqueElements,
  findFirstNewProduct,
  productCollection
} from './features/product-collections.js';

console.log('1.2 — повторяющихся значений:', countIdentic([1, 2, 2, 3, 3, 3])); // 2
console.log('1.8 — среднее арифметическое:', averageArray([10, 20, 30])); // 20
console.log('2.8 — сумма уникальных:', sumUniqueElements([1, 2, 2, 3, 4, 4])); // 4
console.log('Первая новинка:', findFirstNewProduct(productCollection));
