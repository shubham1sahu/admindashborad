package com.rtrom.admin.controller;

import com.rtrom.admin.dto.AssignWalkInRequest;
import com.rtrom.admin.model.Reservation;
import com.rtrom.admin.service.AdminControlService;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/reservations")
public class ReservationController {
    private final AdminControlService adminControlService;

    public ReservationController(AdminControlService adminControlService) {
        this.adminControlService = adminControlService;
    }

    @GetMapping
    public List<Reservation> getReservationsByDate(@RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        return adminControlService.getReservationsByDate(date);
    }

    @PutMapping("/{id}/confirm")
    public Reservation confirmReservation(@PathVariable("id") Long reservationId) {
        return adminControlService.confirmReservation(reservationId);
    }

    @PutMapping("/{id}/reject")
    public Reservation rejectReservation(@PathVariable("id") Long reservationId) {
        return adminControlService.rejectReservation(reservationId);
    }

    @PutMapping("/{id}/cancel")
    public Reservation cancelReservation(@PathVariable("id") Long reservationId) {
        return adminControlService.cancelReservation(reservationId);
    }

    @PostMapping("/walk-in")
    public Reservation assignWalkIn(@Valid @RequestBody AssignWalkInRequest request) {
        return adminControlService.assignWalkIn(request);
    }
}
