import './scss/styles.scss';

import { ProductsModel } from './components/models/ProductModel';
import { CartModel } from './components/models/cartModel';
import { BuyerModel } from './components/models/BuyerModel';
import { LarekApi } from './components/models/LarekApi';
import { apiProducts } from './utils/data';

const productsModel = new ProductsModel();
const cartModel = new CartModel();
const buyerModel = new BuyerModel();
const larekApi = new LarekApi();
console.log('=== Тестирование ProductsModel ===');
console.log('Товаров в модели:', productsModel.getItems().length); // 0
productsModel.setItems(apiProducts.items);
console.log('Товаров после сохранения:', productsModel.getItems().length);
console.log('ID всех товаров:', productsModel.getItems().map(item => item.id));
const firstProduct = productsModel.getItems()[0];
if (firstProduct) {
  const product = productsModel.getProduct(firstProduct.id);
  console.log('Товар с id "' + firstProduct.id + '":', product);
  productsModel.setSelectedProduct(product || null);
  console.log('Выбранный товар:', productsModel.getSelectedProduct());
}
console.log('\n=== Тестирование CartModel ===');
console.log('Товаров в корзине:', cartModel.getCount()); // 0
const allProducts = productsModel.getItems();
const product1 = allProducts[0];
const product2 = allProducts[1];
const product3 = allProducts[2];
if (product1 && product2 && product3) {
  cartModel.addItem(product1);
  cartModel.addItem(product2);
  cartModel.addItem(product3);
  console.log('Добавлено 3 товара');
}
console.log('Товаров в корзине:', cartModel.getCount()); // 3
console.log('Общая стоимость:', cartModel.getTotal());
console.log('Есть ли товар с id "' + product1?.id + '"?', cartModel.hasItem(product1?.id || ''));
console.log('Есть ли товар с id "123"?', cartModel.hasItem('123'));
if (product1) {
  cartModel.removeItem(product1.id);
  console.log('После удаления первого товара. Осталось:', cartModel.getCount());
}
cartModel.clear();
console.log('После очистки. Товаров в корзине:', cartModel.getCount());
console.log('\n=== Тестирование BuyerModel ===');
buyerModel.setPayment('card');
buyerModel.setAddress('ул. Пушкина, д. Колотушкина');
buyerModel.setEmail('user@example.com');
buyerModel.setPhone('+7 999 123-45-67');
console.log('Данные покупателя:', buyerModel.getData());
console.log('Валидация (все поля):', buyerModel.validate()); // {}
buyerModel.clear();
console.log('После очистки:', buyerModel.getData());
console.log('Валидация (поля пустые):', buyerModel.validate());
console.log('\n=== Запрос к серверу ===');
larekApi.getProducts()
  .then((response) => {
    console.log('✅ Товары получены с сервера!');
    console.log('Всего товаров:', response.total);
    console.log('Первый товар:', response.items[0]);
    productsModel.setItems(response.items);
    console.log('Товары сохранены в модели. Всего:', productsModel.getItems().length);
  })
  .catch((error) => {
    console.error('❌ Ошибка при запросе товаров:', error);
  });