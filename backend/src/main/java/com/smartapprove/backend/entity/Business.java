package com.smartapprove.backend.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.Data;

@Data
@Entity
@Table(name = "businesses")
public class Business {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @NotBlank
    private String businessName;
    @NotBlank
    private String industry;
    private String location;
    @NotNull
    private Double investment;
    private Integer employees;
    private String businessStage;

}