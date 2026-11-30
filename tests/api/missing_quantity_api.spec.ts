
import { test, expect } from "@playwright/test";

const URL = "https://api.practicesoftwaretesting.com";

test('should return 422 when adding a product without quatity', async ({ request }) => {
    // Get a valid product
    const productsResponse = await request.get(`${URL}/products`);

    expect(productsResponse.status()).toBe(200);

    // Convert the response into JSON and get its ID for when adding to cart
    const productBody = await productsResponse.json();
    const productId = productBody.data[0].id;

    // Create a cart
    const cartResponse = await request.post(`${URL}/carts`);

    expect(cartResponse.status()).toBe(201);

    // Convert the response to JSON and get the cart id 
    const cartBody = await cartResponse.json();
    const cartId = cartBody.id;

    // Attemp to add a product to the cart without a quantity
    const addProductResponse = await request.post(`${URL}/carts/${cartId}`, {
        data: { product_id: productId }
    });

    // Verify the validation rejects the request
    expect(addProductResponse.status()).toBe(422);
});