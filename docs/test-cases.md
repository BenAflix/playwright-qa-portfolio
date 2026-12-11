
# Test Cases

## UI Tests — SauceDemo

### Login

| ID | Test Scenario | Expected Result |
|---|---|---|
| UI-LOGIN-001 | Login with valid credentials | User is redirected to inventory page |
| UI-LOGIN-002 | Login with invalid password | Error message is displayed |
| UI-LOGIN-003 | Login with empty credentials | Required username validation is displayed |

### Products

| ID | Test Scenario | Expected Result |
|---|---|---|
| UI-PROD-001 | Open products page | Six products are displayed |
| UI-PROD-002 | Sort products by price ascending | Products are sorted from lowest to highest price |
| UI-PROD-003 | Sort products alphabetically | Products are sorted from A to Z |

### Shopping Cart

| ID | Test Scenario | Expected Result |
|---|---|---|
| UI-CART-001 | Add a product to cart | Cart badge displays 1 |
| UI-CART-002 | Remove a product from cart | Cart badge is no longer displayed |
| UI-CART-003 | Open cart after adding a product | Selected product is displayed in cart |

### Checkout

| ID | Test Scenario | Expected Result |
|---|---|---|
| UI-CHK-001 | Complete checkout with valid information | Order confirmation is displayed |
| UI-CHK-002 | Continue checkout without first name | Validation error is displayed |
| UI-CHK-003 | Cancel checkout | User returns to shopping cart |

## API Tests — JSONPlaceholder

| ID | HTTP Method | Test Scenario | Expected Result |
|---|---|---|---|
| API-001 | GET | Retrieve all posts | HTTP 200 and an array of posts |
| API-002 | GET | Retrieve post with ID 1 | HTTP 200 and valid post data |
| API-003 | GET | Retrieve non-existing post | HTTP 404 |
| API-004 | POST | Create a new post | HTTP 201 and response contains submitted data |
| API-005 | PUT | Update an existing post | HTTP 200 and response contains updated data |
| API-006 | DELETE | Delete an existing post | HTTP 200 |

## Execution Notes

- UI tests are executed against SauceDemo.
- API tests are executed against JSONPlaceholder.
- UI tests use Chromium in the current baseline.
- API write operations are simulated by JSONPlaceholder.
