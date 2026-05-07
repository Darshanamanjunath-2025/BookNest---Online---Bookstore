package com.bookstore.controller;

import com.bookstore.model.CartItem;
import com.bookstore.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = "*")
public class CartController {

    @Autowired
    private CartService cartService;

    /** GET /api/cart?sessionId=xxx — Get user's cart */
    @GetMapping
    public ResponseEntity<List<CartItem>> getCart(@RequestParam String sessionId) {
        return ResponseEntity.ok(cartService.getCart(sessionId));
    }

    /** POST /api/cart — Add book to cart */
    @PostMapping
    public ResponseEntity<CartItem> addToCart(@RequestBody Map<String, Object> payload) {
        String sessionId = (String) payload.get("sessionId");
        Long bookId = Long.parseLong(payload.get("bookId").toString());
        int quantity = payload.containsKey("quantity")
                ? Integer.parseInt(payload.get("quantity").toString()) : 1;
        try {
            return ResponseEntity.ok(cartService.addToCart(sessionId, bookId, quantity));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    /** DELETE /api/cart/:id — Remove item from cart */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> removeFromCart(@PathVariable Long id) {
        cartService.removeFromCart(id);
        return ResponseEntity.noContent().build();
    }

    /** DELETE /api/cart/clear?sessionId=xxx — Clear entire cart */
    @DeleteMapping("/clear")
    public ResponseEntity<Void> clearCart(@RequestParam String sessionId) {
        cartService.clearCart(sessionId);
        return ResponseEntity.noContent().build();
    }

    /** GET /api/cart/count?sessionId=xxx — Get cart item count */
    @GetMapping("/count")
    public ResponseEntity<Map<String, Integer>> getCartCount(@RequestParam String sessionId) {
        return ResponseEntity.ok(Map.of("count", cartService.getCartCount(sessionId)));
    }
}
