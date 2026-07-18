# SHOPEZ - Implementation TODO

## Step 1: Authentication (Frontend + Backend)
- [ ] Fix Register UI to include confirm password + validation
- [ ] Add password hashing/validation consistency (backend already hashes; ensure duplicate email + validation errors are correct)
- [ ] Improve Login/Register error handling (client)
- [ ] Implement auth utilities (token/user restore)
- [ ] Add ProtectedRoute and AdminRoute (React Router)
- [ ] Ensure Profile/Admin/Orders/Cart are protected appropriately
- [ ] Implement Logout + auto-login
- [ ] Verify by running client/server and testing login/register/protected access

## Step 2: Products (Listing + Details)
- [ ] Upgrade Products listing UI (search, category, price filter, sort, pagination)
- [ ] Add loading skeletons and empty state
- [ ] Upgrade ProductDetails UI (images array, stock, ratings/reviews if supported; otherwise align with backend schema)
- [ ] Ensure add-to-cart/buy-now works
- [ ] Verify APIs (no dummy data)

## Step 3: Cart
- [ ] Implement quantity increase/decrease, remove, clear cart
- [ ] Compute totals (tax/shipping/grand total) consistent with backend or reliably client-side from product pricing
- [ ] Add “Save cart” behavior if backend supports; otherwise implement persistence client-side with clear separation
- [ ] Verify end-to-end cart flows

## Step 4: Checkout
- [ ] Add checkout pages: Shipping Address -> Order Summary -> Payment -> Success
- [ ] Add/extend backend endpoints for checkout payload validation and order creation
- [ ] Verify order success and order history

## Step 5: Admin
- [ ] Protect admin login/routes
- [ ] Admin dashboard metrics (users/products/orders/revenue/latest orders)
- [ ] Product management CRUD + image upload support (align with existing backend capability)
- [ ] Order management: status changes (Pending/Packed/Shipped/Delivered/Cancelled)
- [ ] Verify admin actions with role enforcement

## Step 6: Global Search + Responsive UI
- [ ] Implement global search by product name/category/brand
- [ ] Ensure all pages are responsive (desktop/tablet/mobile)
- [ ] Replace basic UI with modern ecommerce UI components (cards, rounded corners, hover effects, toasts)

## Step 7: Final Verification / Production Ready
- [ ] Fix all compile errors, runtime errors, and broken imports
- [ ] Remove unused code/files and warnings
- [ ] Confirm MongoDB connection and all APIs work
- [ ] Confirm protected APIs reject unauthorized users
- [ ] Run build/dev for both client and server without errors

