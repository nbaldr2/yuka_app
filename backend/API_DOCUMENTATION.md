# API Documentation

Base URL: `http://localhost:3000`

## Authentication

### Signup
`POST /auth/signup`
```json
{
  "email": "user@example.com",
  "password": "password123",
  "preferences": {
    "diet": "vegan"
  }
}
```

### Login
`POST /auth/login`
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

## Products

### Get Product
`GET /product/:barcode`
Returns product details, score, pros/cons. If not in DB, fetches from OpenFoodFacts.

### Get Alternatives
`GET /product/:id/alternatives`
Returns list of healthier products in the same category.

### Create Product
`POST /product`
Manually create a product. Requires Auth.

## User

### Get History
`GET /user/history`
Returns list of scanned products. Requires Auth.

### Add to History
`POST /user/history`
```json
{
  "product_id": 1
}
```
Requires Auth.
