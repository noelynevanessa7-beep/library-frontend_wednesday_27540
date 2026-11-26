<<<<<<< HEAD
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
=======
# library-frontend_wednesday_27540
This frontend needs the backend to work. Run the backend first.

## Step 1: Run the backend
1. Open the backend repository: https://github.com/noelynevanessa7beep/clinic_wednesday_27540
2. Make sure PostgreSQL is running with a database named clinicsystem_db.
3. In src/main/resources/application.properties, check the PostgreSQL username and password.
4. Run: mvn spring-boot:run
5. The backend runs on http://localhost:8084

## Step 2: Run the frontend
1. Run: npm install
2. Run: npm run dev
3. Open http://localhost:5173

## Pages
- / : Sign in (username: admin, password: 12345)
- /offices : Save and delete an office
- /office-list : All offices with search and delete
>>>>>>> 2ab0afaec2a60b819e451e390936fad6d569d4ad
