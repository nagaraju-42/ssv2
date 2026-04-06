package com.pastrypoint.product.repository;
import com.pastrypoint.product.entity.Product;
import com.pastrypoint.store.entity.Store;
import java.util.*;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;
@Repository
public interface ProductRepository extends JpaRepository<Product,Long> {
    @EntityGraph(attributePaths={"category"})
    List<Product> findAllByStoreAndAvailableTrueOrderByCategorySortOrderAscNameAsc(Store store);
    @EntityGraph(attributePaths={"category"})
    Optional<Product> findByIdAndStore(Long id, Store store);
}
