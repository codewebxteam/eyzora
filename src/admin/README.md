# Eyzora International Admin Panel Architecture (Next.js Phase 2)

Matches **Sections 6, 7 & 9** of the Client E-Commerce Proposal:

- `src/app/admin/layout.jsx` — Admin shell
- `src/app/admin/` — Admin route pages:
  - `src/app/admin/page.jsx` — Admin Dashboard Overview
  - `src/app/admin/products/page.jsx` — Product Management (Add/Edit/Delete, multi-images, MRP, discount, stock, sizes, colors, brands, categories, specs)
  - `src/app/admin/orders/page.jsx` — Order Management (All/New/Prescription orders, status pipeline, Rx viewer, Invoice PDF, Cancel/Refund)
  - `src/app/admin/inventory/page.jsx` — Inventory Management (Stock qty, low stock, out of stock)
  - `src/app/admin/coupons/page.jsx` — Coupons & Offers
  - `src/app/admin/customers/page.jsx` — Customer List & Saved Prescriptions
  - `src/app/admin/website/page.jsx` — Website Content Management (Home banners, featured products, offers, categories)
  - `src/app/admin/delivery/page.jsx` — Shipping charges, pincode serviceability, tracking IDs, COD management
- `src/components/admin/` — Page-scoped admin UI components
