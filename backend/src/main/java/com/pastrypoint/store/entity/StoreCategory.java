package com.pastrypoint.store.entity;
import jakarta.persistence.*;
import lombok.*;
@Entity @Table(name="store_categories")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class StoreCategory {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false) private String name;
    @Column(nullable=false) private Integer sortOrder;
    @ManyToOne(fetch=FetchType.EAGER,optional=false) @JoinColumn(name="store_id") private Store store;
}
