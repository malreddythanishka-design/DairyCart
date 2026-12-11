# DairyCart - Test Cases

## 1. Product Availability

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| TC01 | Open DairyCart | All products should be displayed |
| TC02 | Check Milk stock | 10 units should be available |
| TC03 | Check Curd stock | 8 units should be available |
| TC04 | Check Butter stock | 5 units should be available |
| TC05 | Check Oil stock | Should display Out of Stock |

## 2. Shopping Cart

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| TC06 | Add Milk to cart | Cart quantity increases by 1 |
| TC07 | Add Curd to cart | Curd stock decreases by 1 |
| TC08 | Add multiple products | All selected products appear in cart |
| TC09 | Increase quantity using + | Quantity increases by 1 |
| TC10 | Decrease quantity using - | Quantity decreases by 1 |

## 3. Stock Management

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| TC11 | Add products until stock reaches zero | Stock displays 0 |
| TC12 | Add product when stock is zero | Error message is displayed |
| TC13 | Check Add to Cart button at zero stock | Button becomes disabled |

## 4. Price Calculation

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| TC14 | Add Milk and Curd | Total should be ₹75 |
| TC15 | Increase product quantity | Total price updates correctly |
| TC16 | Remove product using - | Total price decreases correctly |

## 5. Checkout

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| TC17 | Checkout with empty cart | Empty cart warning appears |
| TC18 | Checkout with products | Order placed successfully message appears |
| TC19 | After checkout | Cart becomes empty and stock resets |

## DairyCart Testing - 10 December 2026

| Test ID | Test Scenario | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| TC06 | Add Milk and Curd to cart | Correct quantities and total displayed | Correct | PASS |
| TC07 | Refresh after adding products | Cart and stock remain saved | Correct | PASS |
| TC08 | Clear Cart | Cart empties and stock is restored | Correct | PASS |
| TC09 | Checkout | Cart empties and reduced stock remains saved | Correct | PASS |
| TC10 | Search for Milk | Only Milk is displayed | Correct | PASS |
| TC11 | Search for incorrect spelling | No products found message appears | Correct | PASS |
| TC12 | Select Dairy category | Only dairy products are displayed | Correct | PASS |

| TC13 | Place an order | Order appears in Order History | Correct | PASS |
| TC14 | Refresh after placing an order | Order History remains saved | Correct | PASS |
| TC15 | Complete 3 orders | All products restock to original quantities | Correct | PASS |

| TC16 | Cancel order within 60 seconds | Order cancelled and stock restored | Correct | PASS |
| TC17 | Try cancellation after 60 seconds | Cancel button disappears | Correct | PASS |
