-- Books table
CREATE TABLE IF NOT EXISTS books (
    id         BIGINT AUTO_INCREMENT PRIMARY KEY,
    title      VARCHAR(255) NOT NULL,
    author     VARCHAR(255) NOT NULL,
    price      DOUBLE NOT NULL,
    description TEXT,
    category   VARCHAR(100),
    cover_url  VARCHAR(500),
    stock      INT DEFAULT 10
);

-- Cart table
CREATE TABLE IF NOT EXISTS cart_items (
    id       BIGINT AUTO_INCREMENT PRIMARY KEY,
    session_id VARCHAR(100) NOT NULL,
    book_id  BIGINT NOT NULL,
    quantity INT DEFAULT 1,
    FOREIGN KEY (book_id) REFERENCES books(id) ON DELETE CASCADE
);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    session_id  VARCHAR(100) NOT NULL,
    total_price DOUBLE NOT NULL,
    status      VARCHAR(50) DEFAULT 'CONFIRMED',
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Order items
CREATE TABLE IF NOT EXISTS order_items (
    id       BIGINT AUTO_INCREMENT PRIMARY KEY,
    order_id BIGINT NOT NULL,
    book_id  BIGINT NOT NULL,
    quantity INT NOT NULL,
    price    DOUBLE NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id),
    FOREIGN KEY (book_id) REFERENCES books(id)
);

-- Users table (optional auth)
CREATE TABLE IF NOT EXISTS app_users (
    id       BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    email    VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role     VARCHAR(50) DEFAULT 'USER'
);

-- Reviews table
CREATE TABLE IF NOT EXISTS reviews (
    id            BIGINT AUTO_INCREMENT PRIMARY KEY,
    book_id       BIGINT NOT NULL,
    reviewer_name VARCHAR(100) NOT NULL,
    rating        INT NOT NULL,
    comment       TEXT NOT NULL,
    created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (book_id) REFERENCES books(id) ON DELETE CASCADE
);
