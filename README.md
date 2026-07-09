# Проектная работа "Веб-ларек"

Стек: HTML, SCSS, TS, Vite

Структура проекта:
- src/ — исходные файлы проекта
- src/components/ — папка с JS компонентами
- src/components/base/ — папка с базовым кодом

Важные файлы:
- index.html — HTML-файл главной страницы
- src/types/index.ts — файл с типами
- src/main.ts — точка входа приложения
- src/scss/styles.scss — корневой файл стилей
- src/utils/constants.ts — файл с константами
- src/utils/utils.ts — файл с утилитами

## Установка и запуск
Для установки и запуска проекта необходимо выполнить команды

```
npm install
npm run dev
```

или

```
yarn
yarn dev
```
## Сборка

```
npm run build
```

или

```
yarn build
```
# Интернет-магазин «Web-Larёk»
«Web-Larёk» — это интернет-магазин с товарами для веб-разработчиков, где пользователи могут просматривать товары, добавлять их в корзину и оформлять заказы. Сайт предоставляет удобный интерфейс с модальными окнами для просмотра деталей товаров, управления корзиной и выбора способа оплаты, обеспечивая полный цикл покупки с отправкой заказов на сервер.

## Архитектура приложения

Код приложения разделен на слои согласно парадигме MVP (Model-View-Presenter), которая обеспечивает четкое разделение ответственности между классами слоев Model и View. Каждый слой несет свой смысл и ответственность:

Model - слой данных, отвечает за хранение и изменение данных.  
View - слой представления, отвечает за отображение данных на странице.  
Presenter - презентер содержит основную логику приложения и  отвечает за связь представления и данных.

Взаимодействие между классами обеспечивается использованием событийно-ориентированного подхода. Модели и Представления генерируют события при изменении данных или взаимодействии пользователя с приложением, а Презентер обрабатывает эти события используя методы как Моделей, так и Представлений.

### Базовый код

#### Класс Componenta
Является базовым классом для всех компонентов интерфейса.
Класс является дженериком и принимает в переменной `T` тип данных, которые могут быть переданы в метод `render` для отображения.

Конструктор:  
`constructor(container: HTMLElement)` - принимает ссылку на DOM элемент за отображение, которого он отвечает.

Поля класса:  
`container: HTMLElement` - поле для хранения корневого DOM элемента компонента.

Методы класса:  
`render(data?: Partial<T>): HTMLElement` - Главный метод класса. Он принимает данные, которые необходимо отобразить в интерфейсе, записывает эти данные в поля класса и возвращает ссылку на DOM-элемент. Предполагается, что в классах, которые будут наследоваться от `Component` будут реализованы сеттеры для полей с данными, которые будут вызываться в момент вызова `render` и записывать данные в необходимые DOM элементы.  
`setImage(element: HTMLImageElement, src: string, alt?: string): void` - утилитарный метод для модификации DOM-элементов `<img>`


#### Класс Api
Содержит в себе базовую логику отправки запросов.

Конструктор:  
`constructor(baseUrl: string, options: RequestInit = {})` - В конструктор передается базовый адрес сервера и опциональный объект с заголовками запросов.

Поля класса:  
`baseUrl: string` - базовый адрес сервера  
`options: RequestInit` - объект с заголовками, которые будут использованы для запросов.

Методы:  
`get(uri: string): Promise<object>` - выполняет GET запрос на переданный в параметрах ендпоинт и возвращает промис с объектом, которым ответил сервер  
`post(uri: string, data: object, method: ApiPostMethods = 'POST'): Promise<object>` - принимает объект с данными, которые будут переданы в JSON в теле запроса, и отправляет эти данные на ендпоинт переданный как параметр при вызове метода. По умолчанию выполняется `POST` запрос, но метод запроса может быть переопределен заданием третьего параметра при вызове.  
`handleResponse(response: Response): Promise<object>` - защищенный метод проверяющий ответ сервера на корректность и возвращающий объект с данными полученный от сервера или отклоненный промис, в случае некорректных данных.

#### Класс EventEmitter
Брокер событий реализует паттерн "Наблюдатель", позволяющий отправлять события и подписываться на события, происходящие в системе. Класс используется для связи слоя данных и представления.

Конструктор класса не принимает параметров.

Поля класса:  
`_events: Map<string | RegExp, Set<Function>>)` -  хранит коллекцию подписок на события. Ключи коллекции - названия событий или регулярное выражение, значения - коллекция функций обработчиков, которые будут вызваны при срабатывании события.

Методы класса:  
`on<T extends object>(event: EventName, callback: (data: T) => void): void` - подписка на событие, принимает название события и функцию обработчик.  
`emit<T extends object>(event: string, data?: T): void` - инициализация события. При вызове события в метод передается название события и объект с данными, который будет использован как аргумент для вызова обработчика.  
`trigger<T extends object>(event: string, context?: Partial<T>): (data: T) => void` - возвращает функцию, при вызове которой инициализируется требуемое в параметрах событие с передачей в него данных из второго параметра.

# Интерфейс данных 

## интерфейс IProduct

Интерфейс `IProduct` описывает структуру товара, которая используется во всём приложении. Корзина, модальное окно и главной странице.

```typescript
interface IProduct {
  id: string;
  description: string;
  image: string;
  title: string;
  category: string;
  price: number | null;
}
```

   Данные хранят `string и number.`  Свойство `price` также имеет типизацию `null` в случае если у товара нету цены, то будет написанно `"бесценно".`

### пример использования интерфейса IProduct.

```typescript
const product: IProduct = {
  id: "prod_001",
  title: "Смартфон XYZ",
  description: "Мощный смартфон с камерой 108 Мп и 6.7-дюймовым экраном",
  image: "https://example.com/images/smartphone-xyz.jpg",
  category: "electronics",
  price: 599.99
};
```

```typescript
const pricelessProduct: IProduct = {
  id: "prod_002",
  title: "Мона Лиза",
  description: "Легендарная картина Леонардо да Винчи, шедевр эпохи Возрождения",
  image: "https://example.com/images/mona-lisa.jpg",
  category: "art",
  price: null 
};
```
```typescript
function formatPrice(price: number | null, currency: string = "₽"): string {
  if (price === null) {
    return "Бесценно";
  }
  if (price === 0) {
    return "Бесплатно";
  }
  return `${price.toFixed(2)} ${currency}`;
}

// Использование:
formatPrice(599.99);
formatPrice(null);   
formatPrice(0);      
formatPrice(100, "$"); 
```

## интерфейс IBuyer 

в интерфейсе хранятся данные о клиенте, который заполнил форму

Тип, способ оплаты который выбрал клиент. Будет строго только два типа: онлайн или при получении

```typescript
type TPayment = 'card' | 'cash';
```

```typescript
interface IBuyer { 
  payment: TPayment;
  address: string;
  phone: string;
  email: string;
}
```

### Пример использования интерфейса IBuyer

```typescript
const buyer: IBuyer = {
  payment: 'card',
  address: 'ул. Пушкина, д. Колотушкина',
  phone: '+7 999 123-45-67',
  email: 'user@example.com'
};

const buyerCash: IBuyer = {
  payment: 'cash',
  address: 'пр. Ленина, д. 15, кв. 7',
  phone: '+7 888 555-44-33',
  email: 'cashuser@example.com'
};
```

## Отправка покупок на сервер. Интерфейс IOrder.

Интерфейс `IOrder` описывает объект заказа, который отправляется на сервер при оформлении покупки.

```typescript
interface IOrder {
  payment: TPayment;
  email: string;
  phone: string;
  address: string;
  total: number;
  items: string[];
}
```

### Пример использования с классом LarekApi

```typescript
const larekApi = new LarekApi();

const buyerData = buyerModel.getData();      
const cartItems = cartModel.getItems();      
const total = cartModel.getTotal();         
const itemIds = cartItems.map(item => item.id);

const order: IOrder = {
  payment: buyerData.payment,   
  email: buyerData.email,        
  phone: buyerData.phone,     
  address: buyerData.address,    
  total: total,               
  items: itemIds                
};
```

### Интерфейс IProductsResponse

**Назначение:** Описывает ответ сервера при запросе списка товаров (GET /product).

```typescript
interface IProductsResponse {
  items: IProduct[];
  total: number;
}
```

**Пример использования:**

```typescript
const response: IProductsResponse = await larekApi.getProducts();

console.log(`Всего товаров: ${response.total}`);
console.log('Список товаров:', response.items);


productsModel.setItems(response.items);
```

###  Интерфейс IOrderResponse

**Назначение:** Описывает ответ сервера при успешном оформлении заказа (POST /order).

```typescript
interface IOrderResponse {
  id: string;
  total: number;
}
```

**Пример использования:**

```typescript
larekApi.createOrder(order)
  .then((response: IOrderResponse) => {
    console.log('✅ Заказ оформлен!');
    console.log('Номер заказа:', response.id);
    console.log('Сумма к оплате:', response.total);
  })
  .catch((error) => {
    console.error('❌ Ошибка:', error);
  });
  ```

  # Классы-модели данных

  Модель для хранения каталогов товаров. Отвечает за хранение всех товаров и выбранного товара. 

**Поля класса:**

| Поле | Тип | Описание |
|------|-----|----------|
| `items` | `IProduct[]` | Массив всех товаров |
| `selectedProduct` | `IProduct \| null` | Товар, выбранный для просмотра |

**Методы класса:**

| Метод | Параметры | Возвращает | Описание |
|-------|-----------|------------|----------|
| `setItems` | `items: IProduct[]` | `void` | Сохраняет массив товаров |
| `getItems` | нет | `IProduct[]` | Возвращает массив всех товаров |
| `getProduct` | `id: string` | `IProduct \| undefined` | Возвращает товар по id |
| `setSelectedProduct` | `product: IProduct \| null` | `void` | Сохраняет выбранный товар |
| `getSelectedProduct` | нет | `IProduct \| null` | Возвращает выбранный товар |

```typescript
  export class ProductsModel {
  private items: IProduct[] = [];
  private selectedProduct: IProduct | null = null;

  setItems(items: IProduct[]): void {
    this.items = items;
  }

  getItems(): IProduct[] {
    return this.items;
  }

  getProduct(id: string): IProduct | undefined {
    return this.items.find(item => item.id === id);
  }

  setSelectedProduct(product: IProduct | null): void {
    this.selectedProduct = product;
  }

  getSelectedProduct(): IProduct | null {
    return this.selectedProduct;
  }
}
```

### Модель для хранение корзины 

### класс CartModel

**Конструктор:** не принимает параметров.

**Поля класса:**

| Поле | Тип | Описание |
|------|-----|----------|
| `items` | `IProduct[]` | Массив товаров в корзине |

**Методы класса:**

| Метод | Параметры | Возвращает | Описание |
|-------|-----------|------------|----------|
| `getItems` | нет | `IProduct[]` | Возвращает товары в корзине |
| `addItem` | `product: IProduct` | `void` | Добавляет товар в корзину |
| `removeItem` | `id: string` | `void` | Удаляет товар из корзины |
| `clear` | нет | `void` | Очищает корзину |
| `getTotal` | нет | `number` | Общая стоимость всех товаров |
| `getCount` | нет | `number` | Количество товаров в корзине |
| `hasItem` | `id: string` | `boolean` | Проверяет наличие товара |

Класс отвечает за добавление, удаление и подсчет товаров в корзине.

```typescript 
export class CartModel {
  private items: IProduct[] = [];

  getItems(): IProduct[] {
    return this.items;
  }

  addItem(product: IProduct): void {
    if (!this.hasItem(product.id)) {
      this.items.push(product);
    }
  }

  removeItem(id: string): void {
    this.items = this.items.filter(item => item.id !== id);
  }

  clear(): void {
    this.items = [];
  }

  getTotal(): number {
    return this.items.reduce((total, item) => {
      return total + (item.price ?? 0);
    }, 0);
  }

  getCount(): number {
    return this.items.length;
  }
  hasItem(id: string): boolean {
    return this.items.some(item => item.id === id);
  }
}
```

### Класс BuyerModel

**Назначение:** Хранение и валидация данных покупателя для оформления заказа.

**Конструктор:** не принимает параметров.

**Поля класса:**

| Поле | Тип | Описание |
|------|-----|----------|
| `payment` | `TPayment \| null` | Способ оплаты (`'card'` или `'cash'`) |
| `address` | `string` | Адрес доставки |
| `email` | `string` | Email покупателя |
| `phone` | `string` | Телефон покупателя |

**Методы класса:**

| Метод | Параметры | Возвращает | Описание |
|-------|-----------|------------|----------|
| `setPayment` | `payment: TPayment` | `void` | Сохраняет способ оплаты |
| `setAddress` | `address: string` | `void` | Сохраняет адрес |
| `setEmail` | `email: string` | `void` | Сохраняет email |
| `setPhone` | `phone: string` | `void` | Сохраняет телефон |
| `getData` | нет | `IBuyer` | Возвращает все данные покупателя |
| `clear` | нет | `void` | Очищает все поля |
| `validate` | нет | `Partial<Record<keyof IBuyer, string>>` | Проверяет заполненность полей. Возвращает объект с ошибками |

```typescript
export class BuyerModel {
  private payment: TPayment | null = null;
  private address: string = '';
  private email: string = '';
  private phone: string = '';

  setPayment(payment: TPayment): void {
    this.payment = payment;
  }

  setAddress(address: string): void {
    this.address = address;
  }

  setEmail(email: string): void {
    this.email = email;
  }

  setPhone(phone: string): void {
    this.phone = phone;
  }

  getData(): IBuyer {
    return {
      payment: this.payment as TPayment,
      email: this.email,
      phone: this.phone,
      address: this.address,
    };
  }

  clear(): void {
    this.payment = null;
    this.address = '';
    this.email = '';
    this.phone = '';
  }

  validate(): Partial<Record<keyof IBuyer, string>> {
    const errors: Partial<Record<keyof IBuyer, string>> = {};

    if (!this.payment) {
      errors.payment = 'Выберите способ оплаты';
    }
    if (!this.address.trim()) {
      errors.address = 'Введите адрес доставки';
    }
    if (!this.email.trim()) {
      errors.email = 'Введите email';
    }
    if (!this.phone.trim()) {
      errors.phone = 'Введите телефон';
    }

    return errors;
  }
}
```



## Слой коммуникации

### Класс LarekApi

**Назначение:** Взаимодействие с сервером «Веб-Ларёк» для получения товаров и отправки заказов. Использует композицию с классом `Api` из стартового набора.

**Конструктор:** принимает базовый URL сервера и опциональные заголовки.

```typescript
constructor(baseUrl: string = API_ORIGIN, options: RequestInit = {})
```

Фрагмент код:

```typescript
export class LarekApi {
  private api: Api;

  constructor(baseUrl: string = API_ORIGIN, options: RequestInit = {}) {
    this.api = new Api(baseUrl, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
    });
  }

  getProducts(): Promise<IProductsResponse> {
    return this.api.get('/product');
  }

  createOrder(order: IOrder): Promise<IOrderResponse> {
    return this.api.post('/order', order);
  }
}
```