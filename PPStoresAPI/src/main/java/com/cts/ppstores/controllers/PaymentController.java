package com.cts.ppstores.controllers;

import com.cts.ppstores.services.interfaces.PaymentService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/payment")
@Slf4j
public class PaymentController {

    @Autowired
    private PaymentService paymentService;

    @PostMapping("/createOrder/{amount}")
    public String createOrder(@PathVariable double amount){
        try {
            return paymentService.createOrder(amount);
        } catch (Exception e) {
            log.error("Error creating order: {}", e.getMessage(), e);
            return "Error creating order: " + e.getMessage();
        }
    }
}
