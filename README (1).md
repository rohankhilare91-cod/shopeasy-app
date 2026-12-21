# ShopEasy: Mobile Shopping App (React Native)

ShopEasy is a complete mobile e-commerce app built with React Native and Expo for Module 06 (Capstone) of the Codomax internship. Users browse products, add them to a cart, log in, place orders and see their order history.

## Features

- Product list with search and category filters, and a product detail screen
- Cart with quantity buttons, remove and an automatic total. The cart is saved on the phone, so it is still there after closing the app
- Register and log in with email and password (Firebase Authentication)
- Orders are saved in the cloud (Cloud Firestore) and shown in real time under My orders
- Profile photo from the camera or gallery, saved on the phone
- Delivery location from the phone's GPS, saved with the order
- Local notifications when an order is placed
- Input validation and friendly error messages (empty fields, wrong password, existing email, weak password, no internet, denied permissions)
- An Error Boundary that catches crashes and shows a Try again screen

## Links

- **Live website:** https://rohankhilare91-cod.github.io/shopeasy-app/
- **Demo video:** https://drive.google.com/file/d/1_X53l9K4MpZBV_Hh8PYL7rRC5UtRXcn2/view?usp=sharing
- **Android APK (test build):** https://github.com/rohankhilare91-cod/shopeasy-app/releases/tag/v1.0.0

## Install the Android app

1. Open the APK link above on an Android phone and download `ShopEasy` from the release files.
2. Open the downloaded file. If the phone asks, allow installing apps from this source.
3. If Play Protect shows a warning, choose Install anyway. The app is not on the Play Store.

The APK was built with Expo Application Services using the `preview` profile in `eas.json`.

## How the app meets the capstone requirements

| Requirement | Where it is in the app |
| --- | --- |
| Navigation | Bottom tabs (Shop, Cart, Profile) and a stack for product details with React Navigation |
| Logic patterns | Context with `useReducer` for the cart, a context for login state, reusable screens |
| Local database | The cart is stored with AsyncStorage (`shopeasy-cart-v1`) and the profile photo per user |
| Cloud authentication | Firebase Authentication with email and password |
| Cloud database | Orders in Cloud Firestore at `users/{uid}/orders/{orderId}` |
| Hardware integration | Camera and gallery (`expo-image-picker`), location (`expo-location`), notifications (`expo-notifications`) |
| Documentation | See the `docs` folder: architecture, data model, backend setup and wireframes |

## Screenshots

| Shop | Product details | Cart |
| --- | --- | --- |
| ![Shop](screenshots/01-shop.jpeg) | ![Details](screenshots/02-details.jpeg) | ![Cart](screenshots/03-cart.jpeg) |

| Login | Profile | My orders |
| --- | --- | --- |
| ![Login](screenshots/04-login.jpeg) | ![Profile](screenshots/05-profile.jpeg) | ![Orders](screenshots/06-orders.jpeg) |

| Delivery location | Notification |
| --- | --- |
| ![Location](screenshots/07-location.jpeg) | ![Notification](screenshots/08-notification.jpeg) |

## Documentation

- [Architecture, data model and backend setup](docs/architecture.md)
- [UI wireframes](docs/wireframes.md)

## Project structure

```
App.js                      app shell, providers and navigation
src/firebase.js             Firebase setup (Auth and Firestore)
src/notifications.js        notification permission and scheduling
src/ErrorBoundary.js        catches render errors
src/context/AuthContext.js  login state and actions
src/context/CartContext.js  cart state with a reducer and local storage
src/data/products.js        product list and price formatting
src/screens/                Home, ProductDetail, Cart, Profile and Auth screens
```

## Run locally

1. Install Node.js
2. Run `npm install`
3. Put your own Firebase web config in `src/firebase.js` (see the backend setup in `docs/architecture.md`)
4. Run `npx expo start`
5. Scan the QR code with the Expo Go app on your phone

## Built by

Rohan Balu Khilare
