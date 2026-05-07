package com.bookstore.repository;

import com.bookstore.model.Book;
import org.springframework.data.jdbc.repository.query.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface BookRepository extends CrudRepository<Book, Long> {

    @Query("SELECT * FROM BOOKS WHERE LOWER(title) LIKE LOWER(CONCAT('%', :keyword, '%')) " +
           "OR LOWER(author) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<Book> searchByKeyword(@Param("keyword") String keyword);

    @Query("SELECT * FROM BOOKS WHERE category = :category")
    List<Book> findByCategory(@Param("category") String category);

    @Query("SELECT * FROM BOOKS ORDER BY id DESC LIMIT :limit")
    List<Book> findLatest(@Param("limit") int limit);
}
