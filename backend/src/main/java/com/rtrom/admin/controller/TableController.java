package com.rtrom.admin.controller;

import com.rtrom.admin.dto.FloorOccupancyResponse;
import com.rtrom.admin.dto.UpdateTableStatusRequest;
import com.rtrom.admin.model.RestaurantTable;
import com.rtrom.admin.service.AdminControlService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/tables")
public class TableController {
    private final AdminControlService adminControlService;

    public TableController(AdminControlService adminControlService) {
        this.adminControlService = adminControlService;
    }

    @GetMapping
    public List<RestaurantTable> getAllTables() {
        return adminControlService.getAllTables();
    }

    @PutMapping("/{id}/status")
    public RestaurantTable updateStatus(@PathVariable("id") Long tableId, @Valid @RequestBody UpdateTableStatusRequest request) {
        return adminControlService.updateTableStatus(tableId, request.status());
    }

    @GetMapping("/occupancy")
    public FloorOccupancyResponse getFloorOccupancy() {
        return adminControlService.getFloorOccupancy();
    }
}
