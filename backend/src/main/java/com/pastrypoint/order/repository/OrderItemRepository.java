package com.pastrypoint.order.repository;
import com.pastrypoint.order.entity.*;
import java.util.List;
import org.springframework.data.jpa.repository.*;
public interface OrderItemRepository extends JpaRepository<OrderItem,Long> {
    @EntityGraph(attributePaths={"product"})
    List<OrderItem> findAllByOrderOrderByIdAsc(BakeryOrder order);
}
