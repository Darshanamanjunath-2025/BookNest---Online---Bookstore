package com.bookstore.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.relational.core.mapping.Table;

@Table("CART_ITEMS")
public class CartItem {

    @Id
    private Long id;
    private String sessionId;
    private Long bookId;
    private int quantity;

    // Transient (not persisted) — populated from book
    private transient Book book;

    public CartItem() {}

    public CartItem(String sessionId, Long bookId, int quantity) {
        this.sessionId = sessionId;
        this.bookId = bookId;
        this.quantity = quantity;
    }

    // Getters & Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getSessionId() { return sessionId; }
    public void setSessionId(String sessionId) { this.sessionId = sessionId; }

    public Long getBookId() { return bookId; }
    public void setBookId(Long bookId) { this.bookId = bookId; }

    public int getQuantity() { return quantity; }
    public void setQuantity(int quantity) { this.quantity = quantity; }

    public Book getBook() { return book; }
    public void setBook(Book book) { this.book = book; }
}
