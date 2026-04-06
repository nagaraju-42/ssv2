package com.pastrypoint.store.controller;
import com.pastrypoint.common.response.ApiResponse;
import com.pastrypoint.store.dto.*;
import com.pastrypoint.store.service.StoreService;
import java.util.List;
import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/stores")
public class StoreController {
    private final StoreService svc;
    public StoreController(StoreService svc) { this.svc=svc; }
    @GetMapping         public ApiResponse<List<StoreSummaryResponse>> getStores()             { return new ApiResponse<>(true,"Stores.",svc.getStores()); }
    @GetMapping("/{s}") public ApiResponse<StoreDetailResponse> getStore(@PathVariable String s){ return new ApiResponse<>(true,"Store.",svc.getStoreBySlug(s)); }
}
