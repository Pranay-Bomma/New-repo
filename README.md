# Setup instructions
- Clone the repository
- do npm install to install all the dependencies
- start the server with npm run dev

# Database schema and migration commands
- Create a new database in Supabase
- Create a new table users with the given schema
- Now, connect it with the application
   - Create a new .env file to the project root folder
   - now, update it with DATABASE_URL parameter and provide proper connection details including password
   - Get the connection string from supabase connect option.
   - try with different pools
   - to test the connection is good, try the following commands
      - npx prisma db pull
      - npx prisma generate
   - now run the servers with the following commands and test the db with curl http://localhost:3001/api/users in another terminal
    - npm run build:server
    - npm run start:server 
   - if the curl command returns, then we are good, that we can access the db in our local
# API documentation
- after connecting with the db, in the server.ts file, comment out the existing mock-up code in api.ts file
- make sure installing cors and axios libraires as they are essential
- now test with different scenarios on the UI, it should hit http://localhost:3001/api/* 
   - get all users
   - create a new user
   - delete a user
   - edit existing user's data

# Features implemented and design decisions
- QR code
   - Install required library by running the command npm install qrcode.react
   - Update the existing code by adding new html to create a QR code button in the profile cards
   - This button will open a modal that contains a QR code
   - When scanned, this QR code has a JSON of users details
   - Also, this QR can be downloaded with name ${user.fullName}-profile-qr.png