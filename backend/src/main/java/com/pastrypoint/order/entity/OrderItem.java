package com.pastrypoint.order.entity;
import com.pastrypoint.product.entity.Product;
import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
@Entity @Table(name="order_items")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class OrderItem {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @ManyToOne(fetch=FetchType.LAZY,optional=false) @JoinColumn(name="order_id") private BakeryOrder order;
    @ManyToOne(fetch=FetchType.EAGER,optional=false) @JoinColumn(name="product_id") private Product product;
    @Column(nullable=false) private String productName;
    @Column(nullable=false) private Integer quantity;
    @Column(nullable=false,precision=10,scale=2) private BigDecimal unitPrice;
    @Column(nullable=false,precision=10,scale=2) private BigDecimal lineTotal;
}
