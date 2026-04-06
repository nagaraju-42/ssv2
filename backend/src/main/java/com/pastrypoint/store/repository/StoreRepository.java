package com.pastrypoint.store.repository;
import com.pastrypoint.store.entity.Store;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
public interface StoreRepository extends JpaRepository<Store,Long> {
    Optional<Store> findBySlug(String slug);
}
