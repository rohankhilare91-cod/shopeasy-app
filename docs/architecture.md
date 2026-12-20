# Architecture and backend setup

## System overview

```mermaid
graph TD
  A["App.js"] --> B["ErrorBoundary"]
  B --> C["AuthProvider (login state)"]
  C --> D["CartProvider (cart state)"]
  D --> E["NavigationContainer"]
  E --> F["Bottom tabs: Shop, Cart, Profile"]
  E --> G["Stack screen: Product details"]
  D --> H[("AsyncStorage on the phone")]
  C --> I[("Firebase Authentication")]
  F --> J[("Cloud Firestore: orders")]
  F --> K["Device: camera, gallery, location, notifications"]
```

## Navigation

```mermaid
graph LR
  T["Tabs"] --> S["Shop"]
  T --> C["Cart"]
  T --> P["Profile"]
  S -->|"tap a product"| D["Product details"]
  D -->|"Add to cart"| C
  C -->|"Place order, if not logged in"| P
  P --> L["Login / Register"]
```

## Placing an order

```mermaid
sequenceDiagram
  participant U as User
  participant App as ShopEasy
  participant Auth as Firebase Auth
  participant DB as Cloud Firestore
  U->>App: Tap Place order
  App->>Auth: Is a user logged in?
  Auth-->>App: Yes (uid)
  App->>DB: Add document in users/uid/orders
  DB-->>App: Saved
  App->>App: Clear the cart
  App->>U: Show confirmation and send a notification
```

## State management

- **Cart**: `CartContext` uses `useReducer`. Actions are `LOAD`, `ADD`, `INCREASE`, `DECREASE`, `REMOVE` and `CLEAR`. Every change is saved to AsyncStorage and loaded again when the app opens.
- **Login**: `AuthContext` listens to `onAuthStateChanged` and exposes `user`, `register`, `login` and `logout`.
- **Screen state**: search text, selected category, form fields and loading flags use `useState` inside each screen.

## Data model

```mermaid
erDiagram
  USER ||--o{ ORDER : places
  ORDER ||--|{ ORDER_ITEM : contains
  USER {
    string uid
    string email
  }
  ORDER {
    string id
    number total
    map location
    timestamp createdAt
  }
  ORDER_ITEM {
    string id
    string name
    number price
    string emoji
    number qty
  }
```

Local data on the phone:

| Key | Content |
| --- | --- |
| `shopeasy-cart-v1` | JSON list of cart items (id, name, price, emoji, qty) |
| `shopeasy-photo-{uid}` | Profile photo of that user as a small base64 image |

## Backend setup (Firebase)

1. Create a Firebase project and register a Web app. Copy its config into `src/firebase.js`.
2. Turn on the **Email/Password** sign-in method in Authentication.
3. Create a **Cloud Firestore** database in production mode.
4. Publish the security rules below.

### Firestore structure

Orders are stored at `users/{userId}/orders/{orderId}`. Each order document has:

- `items`: list of `{ id, name, price, emoji, qty }`
- `total`: number
- `location`: `{ lat, lng }` or null
- `createdAt`: server timestamp

### Security rules

A user can read and create only their own orders. Orders cannot be changed or deleted, and a new order must have a numeric `total` and an `items` list.

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/orders/{orderId} {
      allow read: if request.auth != null && request.auth.uid == userId;
      allow create: if request.auth != null && request.auth.uid == userId
        && request.resource.data.total is number
        && request.resource.data.items is list;
    }
  }
}
```

## Permissions

| Feature | Permission | When it is asked |
| --- | --- | --- |
| Profile photo from camera | Camera | When the user taps Take photo |
| Delivery location | Location | When the user taps Add delivery location |
| Order notification | Notifications | When the first order is placed |

If a permission is denied, the app shows a message and keeps working.

## Error handling

- Network and device calls use `try/catch` and show a clear message
- Login errors are translated into short messages
- `ErrorBoundary` catches errors while rendering and shows a Try again screen

## Build configuration

`eas.json` defines build profiles for Expo Application Services: `development`, `preview` (an installable Android APK) and `production`.
