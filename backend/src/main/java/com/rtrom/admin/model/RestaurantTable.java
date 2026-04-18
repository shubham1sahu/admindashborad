package com.rtrom.admin.model;

import java.time.LocalDateTime;

public record RestaurantTable(
        Long tableId,
        String tableNumber,
        Integer capacity,
        TableStatus status,
        String location,
        Integer floorNumber,
        LocalDateTime createdDate
) {
    public RestaurantTable withStatus(TableStatus newStatus) {
        return new RestaurantTable(tableId, tableNumber, capacity, newStatus, location, floorNumber, createdDate);
    }
}
