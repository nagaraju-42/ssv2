package com.pastrypoint.store.entity;
import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
@Entity @Table(name="stores")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Store {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false,unique=true) private String slug;
    @Column(nullable=false) private String name;
    @Column(nullable=false) private String subtitle;
    @Column(nullable=false,length=800) private String description;
    @Column(nullable=false) private String distanceLabel;
    @Column(nullable=false) private String etaLabel;
    @Column(nullable=false) private String addressText;
    @Column(nullable=false,precision=10,scale=2) private BigDecimal deliveryFee;
    @Column(nullable=false,precision=10,scale=2) private BigDecimal minimumOrder;
    @Column(nullable=false,precision=3,scale=1)  private BigDecimal rating;
    @Column(nullable=false) private boolean open;
    @Column(nullable=false) private String accentColor;
    @Column(nullable=false) private String upiHandle;
}
