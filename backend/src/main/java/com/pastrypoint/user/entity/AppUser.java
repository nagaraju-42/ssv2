package com.pastrypoint.user.entity;
import jakarta.persistence.*;
import lombok.*;
@Entity @Table(name="app_users")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class AppUser {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false) private String fullName;
    @Column(nullable=false,unique=true) private String email;
    @Column(nullable=false) private String password;
    @Column(nullable=false) private String phoneNumber;
    @Enumerated(EnumType.STRING) @Column(nullable=false) private UserRole role;
    @Column(nullable=false) private boolean active;
    private String badgeLabel;
}
