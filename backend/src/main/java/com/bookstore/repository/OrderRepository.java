package com.bookstore.repository;

import com.bookstore.model.Order;
import org.springframework.data.jdbc.repository.query.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface OrderRepository extends CrudRepository<Order, Long> {

    @Query("SELECT * FROM ORDERS WHERE session_id = :sessionId ORDER BY created_at DESC")
    List<Order> findBySessionId(@Param("sessionId") String sessionId);
}
