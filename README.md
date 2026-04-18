-Express & Sequelize Assignment

-Description:
A simple backend project built using Express.js, Sequelize, and MySQL.  
It helps manage Users and Posts with basic CRUD operations and a relationship between them.
A User can have many Posts, and for one Post belongs to a User.

- Setup Instructions
1. Install dependencies -> npm install
2. Create database -> npx sequelize-cli db:create
3. Run migrations -> npx sequelize-cli db:migrate
4. Start the server -> npx nodemon server.js

- How to run 
start the server,  then click 
http://localhost:3000

Use Postman to see how the CRUD work and thest the APIs.

- API Endpoints

1.Users
POST /users -> Create a user  
GET /users ->Get all users  
PUT /users/:id-> Update a user  
DELETE /users/:id -> Delete a user  

Example request:
{
  "name": "Saly",
  "email": "saly@gmail.com"
}

2. Posts
POST /posts → Create a post  
GET /posts → Get all posts  
PUT /posts/:id → Update a post  
DELETE /posts/:id → Delete a post  

Example request:
{
  "title": "My first post",
  "content": "Hello world",
  "userId": 3
}

- Relationship

- One User can have many Posts  
- Each Post belongs to one User  
