Build a RESTful API using Node.js (Express) TYPESCRIPT and PostgreSQL PORT 5435 with the following endpoints:
 
Required Functionality
POST /register — register a user (store password securely with bcrypt)
POST /login — login a user and return a JWT
POST /items — add a grocery item (name, quantity, store)
GET /items — list all grocery items for the logged-in user
PUT /items/:id — update a grocery item
DELETE /items/:id — delete a grocery item
Technical Requirements
Use JWT for auth (Authorization: Bearer <token>)
Store user & items in PostgreSQL using raw SQL or a query builder (e.g., Knex)
Write a SQL migration to initialize the schema
Include input validation
Add a README with instructions to run the app
Bonus (Python Add-On):
Write a Python script (can be Jupyter Notebook or CLI) that:
Connects to the DB
Queries the most frequently added grocery item across all users
Outputs a bar chart of the top 5 items using matplotlib or plotly