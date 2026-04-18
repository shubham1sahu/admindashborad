package com.rtrom.admin.dto;

import com.rtrom.admin.model.RestaurantTable;

import java.util.List;
import java.util.Map;

public record FloorOccupancyResponse(
        String generatedAt,
        Map<Integer, List<RestaurantTable>> floors,
        OccupancySummary summary
) {
    public record OccupancySummary(int total, int available, int reserved, int occupied) {}
}
