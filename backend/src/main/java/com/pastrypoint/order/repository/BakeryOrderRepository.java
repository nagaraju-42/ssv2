package com.pastrypoint.order.repository;
import com.pastrypoint.order.entity.*;
import com.pastrypoint.store.entity.Store;
import com.pastrypoint.user.entity.AppUser;
import java.util.List;
import org.springframework.data.jpa.repository.*;
public interface BakeryOrderRepository extends JpaRepository<BakeryOrder,Long> {
    @EntityGraph(attributePaths={"store","assignedRider"}) List<BakeryOrder> findAllByOrderByPlacedAtDesc();
    @EntityGraph(attributePaths={"store","assignedRider"}) List<BakeryOrder> findAllByCustomerPhoneOrderByPlacedAtDesc(String phone);
    @EntityGraph(attributePaths={"store","assignedRider"}) List<BakeryOrder> findAllByStoreOrderByPlacedAtDesc(Store store);
    @EntityGraph(attributePaths={"store","assignedRider"}) List<BakeryOrder> findAllByAssignedRiderOrderByPlacedAtDesc(AppUser rider);
    long countByStatus(OrderStatus status);
    long countByStoreAndStatus(Store store, OrderStatus status);
}
