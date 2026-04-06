package com.pastrypoint.seed;

import com.pastrypoint.order.entity.*;
import com.pastrypoint.order.repository.*;
import com.pastrypoint.payment.entity.*;
import com.pastrypoint.product.entity.Product;
import com.pastrypoint.product.repository.ProductRepository;
import com.pastrypoint.store.entity.*;
import com.pastrypoint.store.repository.*;
import com.pastrypoint.user.entity.*;
import com.pastrypoint.user.repository.AppUserRepository;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.List;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class SeedData implements CommandLineRunner {

    private static final Logger LOG = LoggerFactory.getLogger(SeedData.class);
    private final AppUserRepository userRepo;
    private final StoreRepository storeRepo;
    private final StoreCategoryRepository catRepo;
    private final ProductRepository productRepo;
    private final BakeryOrderRepository orderRepo;
    private final OrderItemRepository itemRepo;

    public SeedData(AppUserRepository ur, StoreRepository sr, StoreCategoryRepository cr,
                    ProductRepository pr, BakeryOrderRepository or, OrderItemRepository ir) {
        userRepo=ur; storeRepo=sr; catRepo=cr; productRepo=pr; orderRepo=or; itemRepo=ir;
    }

    @Override
    public void run(String... args) {
        if (storeRepo.count() > 0 || userRepo.count() > 0) {
            LOG.info("Seed data already present, skipping.");
            return;
        }

        // ── Users ──────────────────────────────────────────────────────────
        AppUser admin    = saveUser("Campus Admin",   "admin@pastrypoint.local",    "pastry123","9000000001", UserRole.ADMIN,    "Platform admin");
        AppUser owner    = saveUser("Rithik Owner",   "owner@pastrypoint.local",    "pastry123","9000000002", UserRole.OWNER,    "Sweet Crust owner");
        AppUser rider1   = saveUser("Akhil Rider",    "rider1@pastrypoint.local",   "pastry123","9000000003", UserRole.RIDER,    "Evening delivery");
        AppUser rider2   = saveUser("Pooja Rider",    "rider2@pastrypoint.local",   "pastry123","9000000004", UserRole.RIDER,    "Campus express");
        AppUser customer = saveUser("Naga Customer",  "customer@pastrypoint.local", "pastry123","9000000005", UserRole.CUSTOMER, "Hostel Block A");

        // ── Stores ─────────────────────────────────────────────────────────
        Store sweet = saveStore("sweet-crust","Sweet Crust Bakery",
                "Fast campus bakes, puffs, pastries, and hostel combos",
                "A bakery-focused ordering experience for students who want quick snacks, pastry boxes, and short waiting times.",
                "700 m away","15–20 mins","Near college main gate, beside stationery lane",
                bd("20"),"80","4.7","#a85122","sweetcrust@upi");

        Store oven = saveStore("oven-street","Oven Street",
                "Cakes, buns, coffee, and student-friendly party boxes",
                "Built for quick takeaway, birthday slices, and small campus celebrations with simple delivery handling.",
                "1.2 km away","20–25 mins","Market road, opposite bus stop",
                bd("30"),"100","4.6","#8d4e32","ovenstreet@upi");

        // ── Sweet Crust categories & products ──────────────────────────────
        StoreCategory sc1 = saveCategory(sweet,"Pastries",1);
        StoreCategory sc2 = saveCategory(sweet,"Snacks",2);
        StoreCategory sc3 = saveCategory(sweet,"Drinks",3);
        StoreCategory sc4 = saveCategory(sweet,"Combo Boxes",4);

        Product blackForest  = saveProd(sweet,sc1,"Black Forest Pastry","Soft chocolate sponge with cream and cherry topping.",90,true,true);
        Product redVelvet    = saveProd(sweet,sc1,"Red Velvet Jar","Layered velvet sponge with cream cheese frosting.",110,true,true);
        Product blueberry    = saveProd(sweet,sc1,"Blueberry Cheesecake Cup","Creamy cheesecake with berry compote.",125,true,false);
        Product chocoMousse  = saveProd(sweet,sc1,"Chocolate Mousse Cup","Rich mousse with crunchy cookie base.",95,true,false);
        Product vegPuff      = saveProd(sweet,sc2,"Veg Puff","Buttery puff with spicy potato filling.",30,true,true);
        Product paneerPuff   = saveProd(sweet,sc2,"Paneer Puff","Flaky puff with creamy paneer filling.",45,true,false);
        Product cornSandwich = saveProd(sweet,sc2,"Corn Cheese Sandwich","Toasted with corn, cheese, and herbs.",70,true,false);
        Product brownieShake = saveProd(sweet,sc3,"Brownie Shake","Cold chocolate shake blended with brownie chunks.",99,true,true);
        Product coldCoffee   = saveProd(sweet,sc3,"Cold Coffee","Frothy iced coffee for quick study breaks.",65,true,false);
        Product studyBox     = saveProd(sweet,sc4,"Study Night Combo","Two puffs, one pastry, and one cold coffee.",199,true,true);

        // ── Oven Street categories & products ──────────────────────────────
        StoreCategory os1 = saveCategory(oven,"Cake Slices",1);
        StoreCategory os2 = saveCategory(oven,"Savory Bites",2);
        StoreCategory os3 = saveCategory(oven,"Beverages",3);
        StoreCategory os4 = saveCategory(oven,"Celebration Packs",4);

        Product truffleSlice = saveProd(oven,os1,"Truffle Slice","Dense chocolate slice with dark ganache.",95,true,true);
        Product mangoSlice   = saveProd(oven,os1,"Mango Fresh Cream Slice","Fresh cream slice with mango topping.",100,true,false);
        Product rainbowCup   = saveProd(oven,os1,"Rainbow Cupcake","Colorful cupcake for birthday add-ons.",60,true,false);
        Product paneerRoll   = saveProd(oven,os2,"Paneer Roll","Toasted roll stuffed with spicy paneer masala.",55,true,true);
        Product garlicBread  = saveProd(oven,os2,"Cheesy Garlic Bread","Baked garlic bread with melted cheese.",85,true,false);
        Product aluBurger    = saveProd(oven,os2,"Aloo Tikki Burger","Quick snack burger for evening cravings.",75,true,false);
        Product mojito       = saveProd(oven,os3,"Mint Mojito","Chilled mint drink with lemon fizz.",70,true,false);
        Product latte        = saveProd(oven,os3,"Iced Latte","Cold latte with smooth coffee finish.",90,true,true);
        Product partyBox     = saveProd(oven,os4,"Mini Party Box","Four pastries and two savory bites.",349,true,true);
        Product birthdayPack = saveProd(oven,os4,"Birthday Slice Pack","Six cake slices for hostel celebrations.",499,true,false);

        // ── Seed orders ────────────────────────────────────────────────────
        createOrder("PP-1001",sweet,rider1,"Naga","9000000005","customer@pastrypoint.local",
                "Hostel A, Room 214","Call after reaching gate",
                OrderType.DELIVERY,OrderSource.APP,OrderStatus.OUT_FOR_DELIVERY,
                PaymentMethod.MANUAL_UPI,PaymentStatus.PAID,LocalDateTime.now().minusMinutes(18),
                List.of(new Line(blackForest,1),new Line(vegPuff,2)));

        createOrder("PP-1002",sweet,null,"Anusha","9000000011",null,
                sweet.getAddressText(),"Table 3",
                OrderType.DINE_IN,OrderSource.KIOSK,OrderStatus.PREPARING,
                PaymentMethod.MANUAL_UPI,PaymentStatus.PAID,LocalDateTime.now().minusMinutes(10),
                List.of(new Line(studyBox,1),new Line(coldCoffee,1)));

        createOrder("PP-1003",oven,rider2,"Teja","9000000012","teja@pastrypoint.local",
                "Hostel C, Ground Floor","Leave at hostel desk",
                OrderType.DELIVERY,OrderSource.APP,OrderStatus.PICKED_UP,
                PaymentMethod.RAZORPAY,PaymentStatus.PAID,LocalDateTime.now().minusMinutes(26),
                List.of(new Line(truffleSlice,2),new Line(mojito,1)));

        createOrder("PP-1004",oven,null,"Workshop Group","9000000013",null,
                oven.getAddressText(),"Pickup at 6 PM",
                OrderType.PICKUP,OrderSource.APP,OrderStatus.READY_FOR_PICKUP,
                PaymentMethod.COD,PaymentStatus.COD_PENDING,LocalDateTime.now().minusMinutes(35),
                List.of(new Line(partyBox,1),new Line(birthdayPack,1)));

        LOG.info("✅ Seeded {} users, {} stores, {} products, {} starter orders",
                userRepo.count(), storeRepo.count(), productRepo.count(), orderRepo.count());
    }

    private AppUser saveUser(String name,String email,String pwd,String phone,UserRole role,String badge) {
        return userRepo.save(AppUser.builder().fullName(name).email(email).password(pwd).phoneNumber(phone).role(role).active(true).badgeLabel(badge).build());
    }

    private Store saveStore(String slug,String name,String subtitle,String desc,String dist,String eta,
                             String addr,BigDecimal fee,String min,String rating,String color,String upi) {
        return storeRepo.save(Store.builder().slug(slug).name(name).subtitle(subtitle).description(desc)
                .distanceLabel(dist).etaLabel(eta).addressText(addr).deliveryFee(fee)
                .minimumOrder(bd(min)).rating(bd(rating)).open(true).accentColor(color).upiHandle(upi).build());
    }

    private StoreCategory saveCategory(Store s,String name,int order) {
        return catRepo.save(StoreCategory.builder().store(s).name(name).sortOrder(order).build());
    }

    private Product saveProd(Store s,StoreCategory c,String name,String desc,int price,boolean veg,boolean best) {
        return productRepo.save(Product.builder().store(s).category(c).name(name).description(desc)
                .price(bd(String.valueOf(price))).veg(veg).bestseller(best).available(true).build());
    }

    private void createOrder(String code,Store store,AppUser rider,String custName,String custPhone,
                              String custEmail,String addr,String note,OrderType type,OrderSource src,
                              OrderStatus status,PaymentMethod pm,PaymentStatus ps,LocalDateTime placedAt,
                              List<Line> lines) {
        BigDecimal subtotal = lines.stream()
                .map(l -> l.product().getPrice().multiply(BigDecimal.valueOf(l.qty())))
                .reduce(BigDecimal.ZERO,BigDecimal::add).setScale(2,RoundingMode.HALF_UP);
        BigDecimal fee = type==OrderType.DELIVERY ? store.getDeliveryFee() : BigDecimal.ZERO.setScale(2,RoundingMode.HALF_UP);
        BigDecimal total = subtotal.add(fee).setScale(2,RoundingMode.HALF_UP);

        BakeryOrder order = orderRepo.save(BakeryOrder.builder()
                .orderCode(code).store(store).assignedRider(rider)
                .customerName(custName).customerPhone(custPhone).customerEmail(custEmail)
                .deliveryAddress(addr).deliveryInstructions(note).notes(src==OrderSource.KIOSK?"Guest kiosk order":"App order")
                .orderType(type).orderSource(src).status(status)
                .paymentMethod(pm).paymentStatus(ps)
                .subtotal(subtotal).deliveryFee(fee).totalAmount(total).placedAt(placedAt).build());

        itemRepo.saveAll(lines.stream().map(l -> OrderItem.builder()
                .order(order).product(l.product()).productName(l.product().getName())
                .quantity(l.qty()).unitPrice(l.product().getPrice())
                .lineTotal(l.product().getPrice().multiply(BigDecimal.valueOf(l.qty())).setScale(2,RoundingMode.HALF_UP))
                .build()).toList());
    }

    private BigDecimal bd(String v) { return new BigDecimal(v).setScale(2,RoundingMode.HALF_UP); }
    private record Line(Product product, int qty) {}
}
