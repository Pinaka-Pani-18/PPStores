package com.cts.ppstores.services.implementations;

import com.cts.ppstores.services.interfaces.PaymentService;
import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class PaymentServiceImpl implements PaymentService {

    @Value("${razorpay.key}")
    private String keyId;

    @Value("${razorpay.secret}")
    private String secret;

    public String createOrder(double amount) throws Exception {
        RazorpayClient razorpayClient = new RazorpayClient(keyId,secret);
        JSONObject orderRequest  = new JSONObject();
        orderRequest.put("amount", amount *100);
        orderRequest.put("currency","INR");
        orderRequest.put("receipt", "order_receipt_123");

        Order order = razorpayClient.orders.create(orderRequest);
        return order.toString();
    }
}
