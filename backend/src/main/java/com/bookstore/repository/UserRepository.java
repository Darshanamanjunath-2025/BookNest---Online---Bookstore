package com.bookstore.repository;

import com.bookstore.model.User;
import org.springframework.data.jdbc.repository.query.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface UserRepository extends CrudRepository<User, Long> {

    @Query("SELECT * FROM APP_USERS WHERE username = :username")
    Optional<User> findByUsername(@Param("username") String username);

    @Query("SELECT * FROM APP_USERS WHERE email = :email")
    Optional<User> findByEmail(@Param("email") String email);

    @Query("SELECT COUNT(*) FROM APP_USERS WHERE username = :username OR email = :email")
    int existsByUsernameOrEmail(@Param("username") String username,
                                @Param("email") String email);
}
