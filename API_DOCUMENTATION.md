# ShopEase API Documentation

## Overview
ShopEase provides a RESTful API for managing products. All endpoints require authentication.

## Base URL
```
https://lcrtquvodqjepngfctok.supabase.co/functions/v1/products
```

## Authentication
All requests require a Bearer token in the Authorization header:
```
Authorization: Bearer YOUR_ACCESS_TOKEN
```

To get your access token:
1. Sign up/Login to ShopEase
2. Open browser DevTools (F12)
3. Go to Application > Local Storage > your-domain
4. Find the `sb-lcrtquvodqjepngfctok-auth-token` key
5. Copy the `access_token` value from the JSON

## Endpoints

### 1. Get All Products
**GET** `/products`

**Response:**
```json
[
  {
    "id": "uuid",
    "name": "Product Name",
    "description": "Product description",
    "price": 29999.00,
    "image_url": "https://...",
    "amazon_link": "https://amazon.in/...",
    "category_id": "uuid",
    "stock": 10,
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T00:00:00Z"
  }
]
```

### 2. Get Single Product
**GET** `/products/{product_id}`

**Response:**
```json
{
  "id": "uuid",
  "name": "Product Name",
  "description": "Product description",
  "price": 29999.00,
  "image_url": "https://...",
  "amazon_link": "https://amazon.in/...",
  "category_id": "uuid",
  "stock": 10,
  "created_at": "2024-01-01T00:00:00Z",
  "updated_at": "2024-01-01T00:00:00Z"
}
```

### 3. Create Product
**POST** `/products`

**Request Body:**
```json
{
  "name": "New Laptop",
  "description": "High performance laptop",
  "price": 85999.00,
  "image_url": "https://example.com/image.jpg",
  "amazon_link": "https://amazon.in/product",
  "category_id": "uuid-of-category",
  "stock": 5
}
```

**Response:**
```json
{
  "id": "newly-created-uuid",
  "name": "New Laptop",
  "description": "High performance laptop",
  "price": 85999.00,
  "image_url": "https://example.com/image.jpg",
  "amazon_link": "https://amazon.in/product",
  "category_id": "uuid-of-category",
  "stock": 5,
  "created_at": "2024-01-01T00:00:00Z",
  "updated_at": "2024-01-01T00:00:00Z"
}
```

### 4. Update Product
**PUT** `/products/{product_id}`

**Request Body:**
```json
{
  "name": "Updated Product Name",
  "price": 79999.00,
  "stock": 15
}
```

**Response:**
```json
{
  "id": "product-uuid",
  "name": "Updated Product Name",
  "price": 79999.00,
  "stock": 15,
  ...
}
```

### 5. Delete Product
**DELETE** `/products/{product_id}`

**Response:**
```json
{
  "message": "Product deleted successfully"
}
```

## Available Categories
Query the database to get category IDs:
- Laptops
- Mobiles
- Tablets
- Headphones
- Smartwatches
- Accessories

## Error Responses
```json
{
  "error": "Error message description"
}
```

**Common Status Codes:**
- 200: Success
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 404: Not Found
- 500: Internal Server Error

## Using with Postman

### Step 1: Import Collection
1. Open Postman
2. Create a new Collection named "ShopEase API"
3. Set the base URL variable to: `https://lcrtquvodqjepngfctok.supabase.co/functions/v1`

### Step 2: Configure Authorization
1. In the Collection settings, go to Authorization tab
2. Type: Bearer Token
3. Token: Paste your access token from ShopEase

### Step 3: Create Requests
Create the following requests in your collection:

1. **Get All Products**
   - Method: GET
   - URL: `{{base_url}}/products`

2. **Get Product by ID**
   - Method: GET
   - URL: `{{base_url}}/products/{product_id}`

3. **Create Product**
   - Method: POST
   - URL: `{{base_url}}/products`
   - Body: raw JSON (see Create Product example above)

4. **Update Product**
   - Method: PUT
   - URL: `{{base_url}}/products/{product_id}`
   - Body: raw JSON (see Update Product example above)

5. **Delete Product**
   - Method: DELETE
   - URL: `{{base_url}}/products/{product_id}`

### Tips
- All prices are in Indian Rupees (₹)
- Image URLs should be publicly accessible
- Amazon links should be valid Amazon India URLs
- Stock must be a non-negative integer
- Product names and descriptions support Unicode (including Hindi)

## Example: Creating a Product with Postman

1. Select POST method
2. URL: `https://lcrtquvodqjepngfctok.supabase.co/functions/v1/products`
3. Headers: 
   - Authorization: Bearer YOUR_TOKEN
   - Content-Type: application/json
4. Body (raw JSON):
```json
{
  "name": "Gaming Laptop RGB",
  "description": "Ultimate gaming laptop with RGB keyboard and RTX graphics",
  "price": 129999.00,
  "image_url": "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800",
  "amazon_link": "https://www.amazon.in/s?k=gaming+laptop",
  "category_id": "get-from-categories-table",
  "stock": 8
}
```

5. Click Send

The product will immediately appear on the ShopEase website!
