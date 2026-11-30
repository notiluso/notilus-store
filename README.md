# NOTILUS — Technology for Tomorrow

A responsive front-end starter for a premium electronics e-commerce store.

## Preview
Open `index.html` in a modern browser. No build step is required.

## Included
- Responsive homepage (desktop + mobile)
- Product catalogue with sample/demo products
- Search and category filters
- Add-to-bag, quantity controls and remove item
- Wishlist
- Cart and wishlist saved in browser localStorage
- NOTILUS SVG brand mark

## Important before launch
This is a front-end prototype. Product names, prices and stock are sample data in `js/products.js`.
Checkout is intentionally not connected. Do not accept real payments or orders yet.

## Ecwid + Razorpay integration
1. Create an Ecwid store and add your real products, stock, shipping and tax settings.
2. Configure supported payment methods in Ecwid, including Razorpay (where available for your account) and Cash on Delivery/manual payment.
3. Use Ecwid's official storefront embed code or buy button/widget in the relevant page area. For a complete cart and checkout, prefer embedding the Ecwid storefront rather than building payment handling in browser JavaScript.
4. Keep payment credentials and secret keys on the provider/backend side. Never put secret keys in HTML or JavaScript.
5. Test a full order, payment, cancellation, refund and COD workflow before publishing.

## Publish
You can deploy this static folder to Netlify or GitHub Pages. For production checkout, connect the live Ecwid storefront and configure a custom domain.
