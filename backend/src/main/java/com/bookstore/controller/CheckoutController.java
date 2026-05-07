package com.bookstore.controller;

import com.bookstore.model.Order;
import com.bookstore.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/checkout")
@CrossOrigin(origins = "*")
public class CheckoutController {

    @Autowired
    private OrderService orderService;

    /** POST /api/checkout — Place an order */
    @PostMapping
    public ResponseEntity<Order> checkout(@RequestBody Map<String, String> payload) {
        String sessionId = payload.get("sessionId");
        try {
            Order order = orderService.checkout(sessionId);
            return ResponseEntity.ok(order);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    /** GET /api/checkout/orders?sessionId=xxx — Get order history */
    @GetMapping("/orders")
    public ResponseEntity<List<Order>> getOrders(@RequestParam String sessionId) {
        return ResponseEntity.ok(orderService.getOrderHistory(sessionId));
    }

    /** GET /api/checkout/orders/:id — Get specific order */
    @GetMapping("/orders/{id}")
    public ResponseEntity<Order> getOrder(@PathVariable Long id) {
        try {
            return ResponseEntity.ok(orderService.getOrderById(id));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
}
