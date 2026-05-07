# 📚 BookVerse — Online Bookstore

A full-stack online bookstore built with **Java Spring Boot** (backend) and **HTML/CSS/JavaScript** (frontend).

---

## 🏗️ Project Structure

```
bookstore/
├── backend/                   ← Spring Boot REST API
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/bookstore/
│       │   ├── BookstoreApplication.java
│       │   ├── config/SecurityConfig.java
│       │   ├── controller/
│       │   │   ├── BookController.java
│       │   │   ├── CartController.java
│       │   │   ├── CheckoutController.java
│       │   │   └── AuthController.java
│       │   ├── model/
│       │   │   ├── Book.java
│       │   │   ├── CartItem.java
│       │   │   ├── Order.java
│       │   │   └── User.java
│       │   ├── repository/
│       │   │   ├── BookRepository.java
│       │   │   ├── CartRepository.java
│       │   │   ├── OrderRepository.java
│       │   │   └── UserRepository.java
│       │   └── service/
│       │       ├── BookService.java
│       │       ├── CartService.java
│       │       ├── OrderService.java
│       │       └── UserService.java
│       └── resources/
│           ├── application.properties
│           ├── schema.sql         ← DB schema auto-created
│           └── data.sql           ← 12 seed books
└── frontend/
    ├── index.html
    ├── style.css
    └── app.js
```

---

## 🚀 Running the Project

### Prerequisites
- Java 17+
- Maven 3.8+
- Any modern browser

---

### Step 1 — Start the Backend

```bash
cd backend
mvn spring-boot:run
```

The API will start at **http://localhost:8080**

> H2 Console (DB viewer): http://localhost:8080/h2-console  
> JDBC URL: `jdbc:h2:mem:bookstoredb`  
> Username: `sa` | Password: *(empty)*

---

### Step 2 — Open the Frontend

Simply open `frontend/index.html` in your browser:

```
Double-click frontend/index.html
```

Or serve it with Python:
```bash
cd frontend
python -m http.server 3000
# then open http://localhost:3000
```

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/books` | Fetch all books |
| `GET` | `/api/books?search=java` | Search books |
| `GET` | `/api/books?category=Java` | Filter by category |
| `GET` | `/api/books/{id}` | Get book details |
| `POST` | `/api/books` | Create book |
| `PUT` | `/api/books/{id}` | Update book |
| `DELETE` | `/api/books/{id}` | Delete book |
| `GET` | `/api/cart?sessionId=xxx` | Get user's cart |
| `POST` | `/api/cart` | Add to cart |
| `DELETE` | `/api/cart/{id}` | Remove from cart |
| `DELETE` | `/api/cart/clear?sessionId=xxx` | Clear entire cart |
| `POST` | `/api/checkout` | Place an order |
| `GET` | `/api/checkout/orders?sessionId=xxx` | Order history |
| `POST` | `/api/auth/register` | Register user |
| `POST` | `/api/auth/login` | Login user |

---

## ✨ Features

- 📖 **Homepage** — Browse 12 pre-loaded books with categories
- 🔍 **Search** — Real-time search by title or author
- 🏷️ **Category Filter** — Filter by Programming, Java, JavaScript, etc.
- 📄 **Book Details** — Description, price, stock status
- 🛒 **Cart** — Add, remove, update quantity, view total
- ✅ **Checkout** — Place order with confirmation page
- 👤 **User Auth** — Register / Login / Logout
- 🗄️ **H2 Database** — Embedded, no setup required

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, Vanilla JS |
| Backend | Java 17, Spring Boot 3, Spring Web MVC |
| Data Access | Spring Data JDBC |
| Database | H2 In-Memory (schema + data auto-loaded) |
| Security | Spring Security (CORS configured) |
| Build | Maven |
