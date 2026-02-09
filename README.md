PART 1 — Database Design (Core Emphasis)
Required Tables
Design a relational database containing at least the following tables:
1. Users
Fields should include:
·	id
·	full_name
·	email
·	password_hash
·	role (admin, student, subscriber)
·	created_at
2. Books
Fields should include:
·	id
·	title
·	description
·	cover_image_url
·	price
·	is_free (boolean)
·	created_at
3. Chapters
Fields should include:
·	id
·	book_id (foreign key)
·	title
·	content
·	order_number
4. Purchases
Fields should include:
·	id
·	user_id (foreign key)
·	book_id (foreign key)
·	amount_paid
·	payment_reference
·	created_at
5. Subscriptions (Optional but Recommended)
Fields may include:
·	id
·	user_id
·	plan_name
·	start_date
·	end_date
·	status
Database Requirements
You must:
·	Define primary keys and foreign keys
·	Include timestamps where appropriate
·	Draw an ER Diagram showing relationships
PART 2 — API Endpoint Design (Core Emphasis)
You must design RESTful endpoints for the following modules:
1. Authentication
·	POST /api/auth/register
·	POST /api/auth/login
·	GET /api/auth/profile
Authentication should use JWT.
2. Books
·	GET /api/books → list all books
·	GET /api/books/{id} → view a single book
·	POST /api/books → create book (admin only)
·	PUT /api/books/{id} → update book (admin only)
·	DELETE /api/books/{id} → delete book (admin only)
3. Chapters
·	GET /api/books/{bookId}/chapters
·	GET /api/chapters/{id}
·	POST /api/chapters (admin only)
·	PUT /api/chapters/{id} (admin only)
·	DELETE /api/chapters/{id} (admin only)
4. Purchases & Monetization
·	POST /api/purchases → buy a book
·	GET /api/users/{id}/purchases → user purchase history
·	GET /api/books/{id}/access → check if user can read
5. Subscriptions (If Implemented)
·	POST /api/subscriptions
·	GET /api/subscriptions/me
·	PUT /api/subscriptions/cancel
PART 3 — Access Control Rules
You must enforce:
·	Only admins can create or delete books
·	Only purchasing users or subscribers can read premium chapters
·	Free books are accessible to all authenticated users
PART 4 — Technical Requirements
You are expected to implement only the core foundational security and API concepts.
You should:
·	Use API Keys to protect basic endpoints
·	Use bcrypt for secure password hashing
·	Implement simple authentication flow (register and login)
·	Structure the project with clear folders (routes, controllers, models)
·	Use environment variables for secrets
Bonus (Extra Credit)
Those who want to go further may:
·	Implement JWT (JSON Web Token) authentication
·	Protect premium endpoints using JWT middleware
·	Add token expiration and refresh logic
The focus is correct database design and clean API endpoint structure.
PART 5 — Deliverables
You must submit:
1.	Database schema diagram (ERD)
2.	List of API endpoints
3.	Sample request and response JSON
4.	GitHub repository with code
5.	Short documentation explaining the design
Bonus Challenges (Optional)
·	Add search and filtering for books
·	Implement rate limiting
·	Add API documentation using Swagger/OpenAPI
Evaluation Criteria
You will be graded based on:
·	Database design quality
·	Correct RESTful endpoint structure
·	Security implementation
·	Code organization and readability
·	Completeness of documentation
End of Assignment
This assignment simulates a real‑world legal digital publishing system, preparing you for professional backend development projects.

# BackEnd_major_project_1
