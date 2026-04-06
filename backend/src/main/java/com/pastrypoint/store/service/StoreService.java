package com.pastrypoint.store.service;
import com.pastrypoint.product.entity.Product;
import com.pastrypoint.product.repository.ProductRepository;
import com.pastrypoint.store.dto.*;
import com.pastrypoint.store.entity.*;
import com.pastrypoint.store.repository.*;
import java.util.*;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class StoreService {
    private final StoreRepository storeRepo;
    private final StoreCategoryRepository catRepo;
    private final ProductRepository productRepo;

    public StoreService(StoreRepository sr, StoreCategoryRepository cr, ProductRepository pr) {
        this.storeRepo=sr; this.catRepo=cr; this.productRepo=pr;
    }

    @Transactional(readOnly=true)
    public List<StoreSummaryResponse> getStores() {
        return storeRepo.findAll().stream().sorted(Comparator.comparing(Store::getName)).map(this::toSummary).toList();
    }

    @Transactional(readOnly=true)
    public StoreDetailResponse getStoreBySlug(String slug) {
        Store store = getStoreEntity(slug);
        List<StoreCategory> cats = catRepo.findAllByStoreOrderBySortOrderAsc(store);
        List<Product> products = productRepo.findAllByStoreAndAvailableTrueOrderByCategorySortOrderAscNameAsc(store);
        List<CategorySectionResponse> sections = cats.stream()
                .map(c -> new CategorySectionResponse(c.getId(), c.getName(), c.getSortOrder(),
                        products.stream().filter(p -> p.getCategory().getId().equals(c.getId()))
                                .map(this::toProductResponse).toList()))
                .filter(s -> !s.products().isEmpty()).toList();
        return new StoreDetailResponse(store.getId(),store.getSlug(),store.getName(),store.getSubtitle(),
                store.getDescription(),store.getDistanceLabel(),store.getEtaLabel(),store.getAddressText(),
                store.getRating(),store.getDeliveryFee(),store.getMinimumOrder(),store.isOpen(),
                store.getAccentColor(),store.getUpiHandle(),sections);
    }

    @Transactional(readOnly=true)
    public Store getStoreEntity(String slug) {
        return storeRepo.findBySlug(slug).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND,"Store not found."));
    }

    @Transactional(readOnly=true)
    public Store getStoreEntity(Long id) {
        return storeRepo.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND,"Store not found."));
    }

    private StoreSummaryResponse toSummary(Store s) {
        return new StoreSummaryResponse(s.getId(),s.getSlug(),s.getName(),s.getSubtitle(),s.getDistanceLabel(),s.getEtaLabel(),s.getRating(),s.getDeliveryFee(),s.isOpen(),s.getAccentColor());
    }
    private ProductResponse toProductResponse(Product p) {
        return new ProductResponse(p.getId(),p.getName(),p.getDescription(),p.getPrice(),p.getImageUrl(),p.isVeg(),p.isBestseller(),p.isAvailable(),p.getCategory().getName());
    }
}
