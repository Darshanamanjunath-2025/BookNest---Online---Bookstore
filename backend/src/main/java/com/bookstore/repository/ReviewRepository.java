package com.bookstore.repository;

import com.bookstore.model.Review;
import org.springframework.data.jdbc.repository.query.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ReviewRepository extends CrudRepository<Review, Long> {

    @Query("SELECT * FROM REVIEWS WHERE book_id = :bookId ORDER BY created_at DESC")
    List<Review> findByBookId(@Param("bookId") Long bookId);
}
