package com.bookstore.service;

import com.bookstore.model.Book;
import com.bookstore.model.CartItem;
import com.bookstore.repository.BookRepository;
import com.bookstore.repository.CartRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class CartService {

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private BookRepository bookRepository;

    public List<CartItem> getCart(String sessionId) {
        List<CartItem> items = cartRepository.findBySessionId(sessionId);
        // Enrich with book details
        items.forEach(item -> {
            bookRepository.findById(item.getBookId()).ifPresent(item::setBook);
        });
        return items;
    }

    public CartItem addToCart(String sessionId, Long bookId, int quantity) {
        // Check book exists
        Book book = bookRepository.findById(bookId)
                .orElseThrow(() -> new RuntimeException("Book not found: " + bookId));

        // Check if already in cart — increment quantity
        Optional<CartItem> existing = cartRepository.findBySessionIdAndBookId(sessionId, bookId);
        if (existing.isPresent()) {
            CartItem item = existing.get();
            item.setQuantity(item.getQuantity() + quantity);
            CartItem saved = cartRepository.save(item);
            saved.setBook(book);
            return saved;
        }

        CartItem newItem = new CartItem(sessionId, bookId, quantity);
        CartItem saved = cartRepository.save(newItem);
        saved.setBook(book);
        return saved;
    }

    public void removeFromCart(Long cartItemId) {
        cartRepository.deleteById(cartItemId);
    }

    public void clearCart(String sessionId) {
        cartRepository.deleteBySessionId(sessionId);
    }

    public double getCartTotal(String sessionId) {
        return getCart(sessionId).stream()
                .mapToDouble(item -> {
                    if (item.getBook() != null) {
                        return item.getBook().getPrice() * item.getQuantity();
                    }
                    return 0;
                }).sum();
    }

    public int getCartCount(String sessionId) {
        return cartRepository.countBySessionId(sessionId);
    }
}
