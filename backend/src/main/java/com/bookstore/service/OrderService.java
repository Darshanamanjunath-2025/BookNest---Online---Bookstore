package com.bookstore.service;

import com.bookstore.model.CartItem;
import com.bookstore.model.Order;
import com.bookstore.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private CartService cartService;

    public Order checkout(String sessionId) {
        List<CartItem> cartItems = cartService.getCart(sessionId);
        if (cartItems.isEmpty()) {
            throw new RuntimeException("Cart is empty");
        }

        double total = cartService.getCartTotal(sessionId);
        Order order = new Order(sessionId, total);
        Order savedOrder = orderRepository.save(order);

        // Clear cart after successful order
        cartService.clearCart(sessionId);

        return savedOrder;
    }

    public List<Order> getOrderHistory(String sessionId) {
        return orderRepository.findBySessionId(sessionId);
    }

    public Order getOrderById(Long id) {
        return orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found: " + id));
    }
}
