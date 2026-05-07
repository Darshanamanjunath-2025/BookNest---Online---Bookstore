package com.bookstore.repository;

import com.bookstore.model.CartItem;
import org.springframework.data.jdbc.repository.query.Modifying;
import org.springframework.data.jdbc.repository.query.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface CartRepository extends CrudRepository<CartItem, Long> {

    @Query("SELECT * FROM CART_ITEMS WHERE session_id = :sessionId")
    List<CartItem> findBySessionId(@Param("sessionId") String sessionId);

    @Query("SELECT * FROM CART_ITEMS WHERE session_id = :sessionId AND book_id = :bookId")
    Optional<CartItem> findBySessionIdAndBookId(@Param("sessionId") String sessionId,
                                                @Param("bookId") Long bookId);

    @Modifying
    @Query("DELETE FROM CART_ITEMS WHERE session_id = :sessionId")
    void deleteBySessionId(@Param("sessionId") String sessionId);

    @Query("SELECT COUNT(*) FROM CART_ITEMS WHERE session_id = :sessionId")
    int countBySessionId(@Param("sessionId") String sessionId);
}
