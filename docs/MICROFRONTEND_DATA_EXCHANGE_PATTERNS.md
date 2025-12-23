# Microfrontend Data Exchange Patterns

Архитектурные подходы к обмену данными между микрофронтендами.

---

## 1. Client-Side State (текущая реализация)

```
┌─────────────────────────────────────────────────────┐
│                  Browser (Single Tab)               │
│  ┌───────────────────────────────────────────────┐  │
│  │           Zustand / Redux Store               │  │
│  │         (shared state in memory)              │  │
│  └───────────────────────────────────────────────┘  │
│       ▲               ▲               ▲             │
│       │               │               │             │
│  ┌────┴────┐    ┌────┴────┐    ┌────┴────┐        │
│  │  Host   │    │Products │    │  Cart   │        │
│  └─────────┘    └─────────┘    └─────────┘        │
└─────────────────────────────────────────────────────┘
```

**Плюсы:**
- Простота реализации
- Мгновенная синхронизация
- Нет сетевых задержек

**Минусы:**
- Состояние теряется при перезагрузке
- Нет синхронизации между вкладками
- Нет персистентности

**Когда использовать:**
- MVP, прототипы
- Простые приложения
- Когда персистентность не нужна

---

## 2. Centralized State Server (BFF + WebSocket)

```
┌─────────────────────────────────────────────────────┐
│                    BFF Server                        │
│         (Backend for Frontend + WebSocket)          │
│    ┌─────────────────────────────────────────┐      │
│    │  Shared State Store (Redis/In-memory)   │      │
│    └─────────────────────────────────────────┘      │
└──────────┬──────────────┬──────────────┬────────────┘
           │ WS/SSE       │ WS/SSE       │ WS/SSE
      ┌────▼────┐    ┌────▼────┐    ┌────▼────┐
      │  Host   │    │Products │    │  Cart   │
      │ :3000   │    │ :3001   │    │ :3002   │
      └─────────┘    └─────────┘    └─────────┘
```

**Как работает:**
1. Каждый микрофронтенд подключается к BFF через WebSocket/SSE
2. При изменении состояния (добавление в корзину) - отправка на сервер
3. Сервер broadcast'ит изменения всем подключённым клиентам
4. Zustand/Redux синхронизируется с серверным состоянием

**Плюсы:**
- Real-time синхронизация
- Персистентность
- Работает между вкладками и устройствами
- Серверная валидация

**Минусы:**
- Сложность инфраструктуры
- Задержки сети
- Нужна обработка reconnect

**Кто использует:**
- Spotify (Spotify Connect)
- Slack
- Figma
- Notion

---

## 3. Event Bus через Message Broker

```
┌──────────────────────────────────────────────────────┐
│              Message Broker (Redis Pub/Sub)          │
│                    или Kafka/RabbitMQ                │
└────────┬─────────────────┬─────────────────┬─────────┘
         │ subscribe       │ subscribe       │ subscribe
    ┌────▼────┐       ┌────▼────┐       ┌────▼────┐
    │ Gateway │       │ Gateway │       │ Gateway │
    │ Service │       │ Service │       │ Service │
    └────┬────┘       └────┬────┘       └────┬────┘
         │                 │                 │
    ┌────▼────┐       ┌────▼────┐       ┌────▼────┐
    │  Host   │       │Products │       │  Cart   │
    └─────────┘       └─────────┘       └─────────┘
```

**Как работает:**
1. Products публикует событие `PRODUCT_ADDED_TO_CART`
2. Message broker доставляет событие подписчикам
3. Cart получает событие и обновляет UI
4. Host синхронизирует счётчик в header

**События (примеры):**
```typescript
// Products -> Cart
{ type: 'PRODUCT_ADDED_TO_CART', payload: { productId, quantity } }

// Cart -> Host
{ type: 'CART_UPDATED', payload: { itemCount, total } }

// Any -> All
{ type: 'USER_LOGGED_OUT', payload: { userId } }
```

**Плюсы:**
- Слабая связанность
- Масштабируемость
- Надёжная доставка (at-least-once)

**Минусы:**
- Сложная инфраструктура
- Eventual consistency
- Сложная отладка

**Кто использует:**
- Zalando
- IKEA
- Spotify (внутренняя event bus)

---

## 4. Shared API + Polling/Long-polling

```
┌─────────────────────────────────────────┐
│            REST API Server              │
│  GET  /api/cart                         │
│  POST /api/cart/items                   │
│  GET  /api/cart/updates?since=timestamp │
└──────────┬──────────────────────────────┘
           │
    ┌──────┴──────┐
    │   polling   │ (каждые 2-5 сек)
    ▼             ▼
┌─────────┐  ┌─────────┐  ┌─────────┐
│  Host   │  │Products │  │  Cart   │
└─────────┘  └─────────┘  └─────────┘
```

**Плюсы:**
- Простота реализации
- Работает везде (нет WebSocket)
- Легко кэшировать

**Минусы:**
- Задержка обновлений (polling interval)
- Лишняя нагрузка на сервер
- Не подходит для real-time

**Когда использовать:**
- Когда WebSocket недоступен
- Legacy системы
- Редкие обновления данных

---

## 5. GraphQL Subscriptions

```
┌─────────────────────────────────────────┐
│         GraphQL Server + Subscriptions  │
│                                         │
│  subscription {                         │
│    cartUpdated { items, total }         │
│  }                                      │
└──────────┬──────────────────────────────┘
           │ WebSocket (subscriptions)
           ▼
    Все микрофронтенды подписаны на cartUpdated
```

**Schema (пример):**
```graphql
type Subscription {
  cartUpdated(userId: ID!): Cart!
  productPriceChanged(productId: ID!): Product!
}

type Mutation {
  addToCart(productId: ID!, quantity: Int!): Cart!
}
```

**Плюсы:**
- Типизированный контракт
- Единая точка входа
- Гибкие запросы

**Минусы:**
- Оверхед если нет GraphQL
- Сложнее чем REST для простых случаев

**Кто использует:**
- GitHub
- Shopify
- Airbnb

---

## 6. BFF Pattern (Backend for Frontend)

```
┌─────────────────────────────────────────┐
│              API Gateway                │
└──────────┬──────────────────────────────┘
           │
    ┌──────▼──────┐
    │  BFF Layer  │  <- агрегирует данные для UI
    └──────┬──────┘
           │
┌──────────┼──────────────────────────────┐
│          │      Backend Services        │
│  ┌───────▼───────┐  ┌────────────────┐  │
│  │ Cart Service  │  │Product Service │  │
│  └───────────────┘  └────────────────┘  │
└─────────────────────────────────────────┘
```

**Плюсы:**
- Оптимизация для конкретного UI
- Сокрытие сложности backend
- Разные BFF для разных платформ

**Минусы:**
- Дополнительный слой
- Дублирование логики

**Кто использует:**
- Netflix (BFF per platform)
- SoundCloud
- Airbnb

---

## Сравнительная таблица

| Подход | Сложность | Real-time | Персистентность | Масштабируемость |
|--------|-----------|-----------|-----------------|------------------|
| Client-side (Zustand) | Низкая | Да (в tab) | Нет | Низкая |
| BFF + WebSocket | Средняя | Да | Да | Средняя |
| Message Broker | Высокая | Да | Да | Высокая |
| REST + Polling | Низкая | Нет | Да | Средняя |
| GraphQL Subscriptions | Средняя | Да | Да | Средняя |

---

## Рекомендации по выбору

### Простое приложение / MVP
→ **Client-side state (Zustand/Redux)**

### E-commerce с персистентной корзиной
→ **REST API + Zustand** (синхронизация при загрузке)

### Real-time collaboration
→ **WebSocket + BFF** или **GraphQL Subscriptions**

### Enterprise / Высокие нагрузки
→ **Message Broker (Kafka/RabbitMQ)**

### Multi-platform (Web + Mobile + TV)
→ **BFF per platform**

---

## Реальные примеры из индустрии

| Компания | Подход | Описание |
|----------|--------|----------|
| Amazon | REST API | Каждый виджет - микрофронтенд, корзина через API |
| Spotify | WebSocket | Spotify Connect для синхронизации между устройствами |
| Slack | WebSocket | Real-time сообщения между компонентами |
| Netflix | BFF | Отдельный BFF для каждой платформы |
| Zalando | Event Bus | Event-driven архитектура микрофронтендов |
| IKEA | Event Bus | Централизованная шина событий |
| Figma | WebSocket | Collaborative editing в real-time |
| Notion | WebSocket | Real-time collaboration |

---

## Ссылки для изучения

- [Micro Frontends](https://micro-frontends.org/)
- [Martin Fowler - Micro Frontends](https://martinfowler.com/articles/micro-frontends.html)
- [Module Federation](https://module-federation.io/)
- [Zalando - The Micro Frontends](https://engineering.zalando.com/posts/2021/03/micro-frontends-part1.html)
