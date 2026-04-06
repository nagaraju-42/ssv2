package com.pastrypoint.store.dto;
import java.util.List;
public record CategorySectionResponse(Long id,String name,Integer sortOrder,List<ProductResponse> products) {}
