package com.pastrypoint.store.dto;
import java.math.BigDecimal;
public record StoreSummaryResponse(Long id,String slug,String name,String subtitle,String distanceLabel,String etaLabel,BigDecimal rating,BigDecimal deliveryFee,boolean open,String accentColor) {}
