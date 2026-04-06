package com.pastrypoint.store.dto;
import java.math.BigDecimal;
public record ProductResponse(Long id,String name,String description,BigDecimal price,String imageUrl,boolean veg,boolean bestseller,boolean available,String categoryName) {}
