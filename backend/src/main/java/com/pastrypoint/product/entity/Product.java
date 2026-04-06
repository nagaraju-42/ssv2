package com.pastrypoint.product.entity;
import com.pastrypoint.store.entity.*;
import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
@Entity @Table(name="products")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Product {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @ManyToOne(fetch=FetchType.EAGER,optional=false) @JoinColumn(name="store_id") private Store store;
    @ManyToOne(fetch=FetchType.EAGER,optional=false) @JoinColumn(name="category_id") private StoreCategory category;
    @Column(nullable=false) private String name;
    @Column(nullable=false,length=500) private String description;
    @Column(nullable=false,precision=10,scale=2) private BigDecimal price;
    private String imageUrl;
    @Column(nullable=false) private boolean veg;
    @Column(nullable=false) private boolean bestseller;
    @Column(nullable=false) private boolean available;
}
