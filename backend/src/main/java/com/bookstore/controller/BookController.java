package com.bookstore.controller;

import com.bookstore.model.Book;
import com.bookstore.model.Review;
import com.bookstore.repository.ReviewRepository;
import com.bookstore.service.BookService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/books")
@CrossOrigin(origins = "*")
public class BookController {

    @Autowired
    private BookService bookService;

    @Autowired
    private ReviewRepository reviewRepository;

    /** GET /api/books — Fetch all books (with optional search & category filter) */
    @GetMapping
    public ResponseEntity<List<Book>> getAllBooks(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String category) {

        if (search != null && !search.isBlank()) {
            return ResponseEntity.ok(bookService.searchBooks(search));
        }
        if (category != null && !category.isBlank()) {
            return ResponseEntity.ok(bookService.getBooksByCategory(category));
        }
        return ResponseEntity.ok(bookService.getAllBooks());
    }

    /** GET /api/books/:id — Fetch book details */
    @GetMapping("/{id}")
    public ResponseEntity<Book> getBook(@PathVariable Long id) {
        return bookService.getBookById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /** POST /api/books — Create book (admin) */
    @PostMapping
    public ResponseEntity<Book> createBook(@Valid @RequestBody Book book) {
        return ResponseEntity.ok(bookService.saveBook(book));
    }

    /** PUT /api/books/:id — Update book (admin) */
    @PutMapping("/{id}")
    public ResponseEntity<Book> updateBook(@PathVariable Long id,
                                           @Valid @RequestBody Book book) {
        try {
            return ResponseEntity.ok(bookService.updateBook(id, book));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    /** DELETE /api/books/:id — Delete book (admin) */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBook(@PathVariable Long id) {
        bookService.deleteBook(id);
        return ResponseEntity.noContent().build();
    }

    /** GET /api/books/:id/reviews — Fetch reviews for a book */
    @GetMapping("/{id}/reviews")
    public ResponseEntity<List<Review>> getBookReviews(@PathVariable Long id) {
        return ResponseEntity.ok(reviewRepository.findByBookId(id));
    }

    /** POST /api/books/:id/reviews — Add a review to a book */
    @PostMapping("/{id}/reviews")
    public ResponseEntity<Review> addReview(@PathVariable Long id, @Valid @RequestBody Review review) {
        review.setBookId(id);
        return ResponseEntity.ok(reviewRepository.save(review));
    }
}
