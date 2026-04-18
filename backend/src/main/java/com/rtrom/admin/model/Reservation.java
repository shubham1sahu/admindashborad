package com.rtrom.admin.model;

import java.time.LocalDate;
import java.time.LocalTime;

public record Reservation(
        Long reservationId,
        Long userId,
        Long tableId,
        LocalDate reservationDate,
        LocalTime startTime,
        LocalTime endTime,
        Integer guestCount,
        ReservationStatus status,
        String specialRequests
) {
    public Reservation withStatus(ReservationStatus newStatus) {
        return new Reservation(reservationId, userId, tableId, reservationDate, startTime, endTime, guestCount, newStatus, specialRequests);
    }

    public Reservation withTableId(Long newTableId) {
        return new Reservation(reservationId, userId, newTableId, reservationDate, startTime, endTime, guestCount, status, specialRequests);
    }
}
