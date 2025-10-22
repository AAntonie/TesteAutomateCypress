
## SauceDemo Automated Tests

This repository contains automated tests for the website [https://www.saucedemo.com/](https://www.saucedemo.com/).  
The tests cover essential user flows such as login, logout, cart management, and order placement.

### Test Scenarios

1. **Login with invalid credentials**  
   - Enter an incorrect username or password and verify that an appropriate error message is displayed.

2. **Login with valid credentials**  
   - Log in using the standard user and verify that you are successfully redirected to the inventory page.

3. **Logout functionality**  
   - After logging in, open the menu on the top left and verify that the logout option works correctly.

4. **Open and close side menu**  
   - Check that the left-hand side menu can be opened and closed properly.

5. **Add product to cart**  
   - Add a product to the cart and verify that the item appears in the cart.

6. **Remove product from cart**  
   - Remove an item from the cart and verify that it disappears or that the cart becomes empty.

7. **Place an order**  
   - Add a product to the cart, proceed through all checkout steps, and verify that the order is successfully placed.

8. **Access product details page**  
   - Click on a product to open its details page and verify that it loads correctly.

9. **Back to products button**  
   - From the product details page, click “Back to products” and verify that it redirects you to the main inventory page.
