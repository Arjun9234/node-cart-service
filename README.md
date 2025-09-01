
# node-cart-service

Minimal Node.js/Express service with two endpoints:

- `GET /products` — returns a hardcoded list of products `{ id, name, price }`
- `POST /cart` — accepts `{ productId, quantity }` and returns `{ product, quantity, total }`

## Run locally

```bash
npm install
npm start
# GET http://localhost:3000/products
# POST http://localhost:3000/cart  body: { "productId": 1, "quantity": 2 }
```

## Deploy or Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: products and cart APIs"
# create a repo on GitHub, then:
git branch -M main
git remote add origin <YOUR_REPO_URL>
git push -u origin main
```
