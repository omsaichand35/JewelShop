package com.maisonluxe.backend.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "Orders")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Order {

    @Id
    private String id;

    @Column(name = "user_id", nullable = false)
    private String userId;

    @Column(name = "customer_name", nullable = false)
    private String customerName;

    @Column(name = "customer_email", nullable = false)
    private String customerEmail;

    @Column(name = "customer_mobile", nullable = false)
    private String customerMobile;

    @Column(nullable = false, precision = 18, scale = 2)
    private BigDecimal total;

    @Column(columnDefinition = "NVARCHAR(MAX)", nullable = false)
    private String address;

    @Column(name = "payment_method", nullable = false)
    private String paymentMethod; // "card", "wire", "cod"

    @Column(nullable = false)
    private String status; // "Pending", "Approved", "Packed", "Delivered", "Cancelled"

    @Column(name = "date_placed", nullable = false)
    private String date; // String display (e.g., "June 29, 2026")

    @OneToMany(cascade = CascadeType.ALL, fetch = FetchType.LAZY, orphanRemoval = true)
    @JoinColumn(name = "order_id")
    private List<OrderItem> items = new ArrayList<>();
}
