
# library-frontend_wednesday_27540
This frontend needs the backend to work. Run the backend first.

## Step 1: Run the backend
1. Open the backend repository: https://github.com/noelynevanessa7-beep/clinic_wednesday_27540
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

