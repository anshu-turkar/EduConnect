I# Student Hub

## Backend setup

Copy `backend/config.example.js` to `backend/config.js`, then set your MongoDB
connection string and a long random session secret in `backend/config.js`.
Ensure MongoDB Atlas allows your IP address and that the database user has
access to the selected database.

From the `backend` folder, run `npm install` once and then `node app.js`. Start
the frontend from the project root with `npm run dev`.

## Product image uploads

Product images are uploaded as JPEG, PNG, WebP, or GIF files up to 5 MB.
The backend stores them in `backend/uploads/`, serves them from `/uploads/`,
and saves each product's image URL and owner in MongoDB. The uploads folder is
excluded from Git so local product images are not committed.

## Room rental and tiffin listings

The Room Rental and Tiffin Service explore pages use their own MongoDB models
and `/api/rooms` and `/api/tiffins` API routes. Signed-in users can create,
edit, and delete their own listings; the API checks ownership for every change.
Each listing accepts up to six JPEG, PNG, WebP, or GIF images (5 MB each), saved
to `backend/uploads/` and served from `/uploads/`. Room and tiffin forms, search
filters, details, and contact links are available from the Categories page.

## React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
