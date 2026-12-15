# PMS / Seller Management Portal — Frontend Starter

This is a multi-page frontend prototype based on the supplied Gemini blueprint and dashboard references.

## Run locally
1. Extract the ZIP.
2. Open `index.html` in a browser, or use VS Code Live Server.
3. Choose Owner, Admin, PMS User, or Seller on the demo login screen.
4. Use the sidebar to open dedicated pages.

## Included
- Separate pages for Owner, Admin, PMS User, and Seller.
- Role-specific sidebars and dashboards.
- Multi-page navigation (not a single scrolling page).
- Purple/lavender/white UI.
- Demo tables, search, status filters, CSV export, and add-record forms where applicable.
- Browser-local demo storage using `localStorage`.

## Important limitations
This is a frontend prototype, NOT production authentication or a secure backend.
- Demo login does not authenticate users.
- Browser-local demo data is not shared between users or devices.
- Role visibility is only a UI demonstration and is NOT access control.
- File uploads are UI placeholders; files are not securely uploaded or stored.
- Commission calculations, notifications, and messages are sample/demo behavior.
- Do not enter real customer, personal, or financial data.

## Backend integration target
The Gemini blueprint recommends Laravel + MySQL/MariaDB with server-rendered Blade pages, role middleware/policies, private file storage, CSRF protection, and server-side validation.
The current HTML/CSS/JS can be used as a visual reference and progressively converted into Blade views/components. All demo data operations in `app.js` should be replaced by authenticated backend routes/controllers/services.

## Suggested next implementation sequence
1. Confirm Hostinger plan and local PHP/Laravel environment.
2. Create Laravel app and MySQL migrations.
3. Implement secure authentication and role middleware for `owner`, `admin`, `pms_user`, `seller`.
4. Convert shared shell and page layouts to Blade.
5. Connect products, sellers, PMS users, and orders CRUD.
6. Implement review and private image upload workflow.
7. Implement refunds, commission engine, messages, notifications, reports, and audit logs.
