package com.pastrypoint.store.dto;
import java.math.BigDecimal;
import java.util.List;
public record StoreDetailResponse(Long id,String slug,String name,String subtitle,String description,String distanceLabel,String etaLabel,String addressText,BigDecimal rating,BigDecimal deliveryFee,BigDecimal minimumOrder,boolean open,String accentColor,String upiHandle,List<CategorySectionResponse> categories) {}
