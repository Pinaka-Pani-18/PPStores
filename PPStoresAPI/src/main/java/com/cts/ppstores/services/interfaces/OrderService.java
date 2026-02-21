package com.cts.ppstores.services.interfaces;

import com.cts.ppstores.dtos.OrderRequest;
import com.cts.ppstores.dtos.Response;

public interface OrderService {
    Response placeOrder(OrderRequest orderRequest);
    Response updateOrderStatus(Long orderId, String status);
    Response getOrderById(Long id);
    Response getAllOrdersByUser();
    Response getAllOrders();
}