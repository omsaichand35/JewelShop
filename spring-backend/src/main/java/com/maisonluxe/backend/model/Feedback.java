package com.maisonluxe.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "Feedback")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Feedback {

    @Id
    private String id;

    @Column(name = "customer_name", nullable = false)
    private String customerName;

    @Column(name = "customer_email", nullable = false)
    private String customerEmail;

    @Column(nullable = false)
    private Integer rating;

    @Column(columnDefinition = "NVARCHAR(MAX)", nullable = false)
    private String review;

    @Column(name = "image_url", columnDefinition = "NVARCHAR(MAX)")
    private String imageUrl;

    @Column(columnDefinition = "NVARCHAR(MAX)")
    private String suggestions;

    @Column(nullable = false)
    private String status = "Pending"; // "Pending", "Approved", "Rejected"

    @Column(columnDefinition = "NVARCHAR(MAX)")
    private String reply;

    @Column(name = "date_submitted", nullable = false)
    private String date; // String display (e.g., "June 29, 2026")
}
