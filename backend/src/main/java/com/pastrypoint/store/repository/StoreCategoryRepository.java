package com.pastrypoint.store.repository;
import com.pastrypoint.store.entity.*;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
public interface StoreCategoryRepository extends JpaRepository<StoreCategory,Long> {
    List<StoreCategory> findAllByStoreOrderBySortOrderAsc(Store store);
}
