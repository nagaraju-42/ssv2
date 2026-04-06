package com.pastrypoint.order.entity;
import com.pastrypoint.payment.entity.*;
import com.pastrypoint.store.entity.Store;
import com.pastrypoint.user.entity.AppUser;
import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
@Entity @Table(name="bakery_orders")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class BakeryOrder {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false,unique=true) private String orderCode;
    @ManyToOne(fetch=FetchType.EAGER,optional=false) @JoinColumn(name="store_id") private Store store;
    @ManyToOne(fetch=FetchType.EAGER) @JoinColumn(name="rider_id") private AppUser assignedRider;
    @Column(nullable=false) private String customerName;
    @Column(nullable=false) private String customerPhone;
    private String customerEmail;
    @Column(nullable=false,length=800) private String deliveryAddress;
    @Column(length=500) private String deliveryInstructions;
    @Enumerated(EnumType.STRING) @Column(nullable=false) private OrderType orderType;
    @Enumerated(EnumType.STRING) @Column(nullable=false) private OrderSource orderSource;
    @Enumerated(EnumType.STRING) @Column(nullable=false) private OrderStatus status;
    @Enumerated(EnumType.STRING) @Column(nullable=false) private PaymentMethod paymentMethod;
    @Enumerated(EnumType.STRING) @Column(nullable=false) private PaymentStatus paymentStatus;
    @Column(nullable=false,precision=10,scale=2) private BigDecimal subtotal;
    @Column(nullable=false,precision=10,scale=2) private BigDecimal deliveryFee;
    @Column(nullable=false,precision=10,scale=2) private BigDecimal totalAmount;
    @Column(nullable=false) private LocalDateTime placedAt;
    @Column(length=500) private String notes;
}
