package com.rtrom.admin.service;

import com.rtrom.admin.dto.AssignWalkInRequest;
import com.rtrom.admin.dto.FloorOccupancyResponse;
import com.rtrom.admin.model.Reservation;
import com.rtrom.admin.model.ReservationStatus;
import com.rtrom.admin.model.RestaurantTable;
import com.rtrom.admin.model.TableStatus;
import jakarta.annotation.PostConstruct;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;
import java.util.stream.Collectors;

import static org.springframework.http.HttpStatus.BAD_REQUEST;
import static org.springframework.http.HttpStatus.NOT_FOUND;

@Service
public class AdminControlService {
    private final Map<Long, RestaurantTable> tables = new ConcurrentHashMap<>();
    private final Map<Long, Reservation> reservations = new ConcurrentHashMap<>();

    private final AtomicLong reservationIdSequence = new AtomicLong(1000L);

    @PostConstruct
    void seedData() {
        tables.put(1L, new RestaurantTable(1L, "T-01", 2, TableStatus.AVAILABLE, "Window", 1, LocalDateTime.now().minusDays(30)));
        tables.put(2L, new RestaurantTable(2L, "T-02", 4, TableStatus.RESERVED, "Center", 1, LocalDateTime.now().minusDays(28)));
        tables.put(3L, new RestaurantTable(3L, "T-03", 6, TableStatus.OCCUPIED, "Patio", 1, LocalDateTime.now().minusDays(28)));
        tables.put(4L, new RestaurantTable(4L, "T-11", 4, TableStatus.AVAILABLE, "Balcony", 2, LocalDateTime.now().minusDays(20)));
        tables.put(5L, new RestaurantTable(5L, "T-12", 2, TableStatus.RESERVED, "Balcony", 2, LocalDateTime.now().minusDays(20)));

        reservations.put(101L, new Reservation(101L, 2001L, 2L, LocalDate.now(), LocalTime.of(18, 0), LocalTime.of(19, 30), 4, ReservationStatus.PENDING, "Birthday cake"));
        reservations.put(102L, new Reservation(102L, 2002L, 5L, LocalDate.now(), LocalTime.of(20, 0), LocalTime.of(21, 30), 2, ReservationStatus.CONFIRMED, "Window side"));
        reservations.put(103L, new Reservation(103L, 2003L, 3L, LocalDate.now().plusDays(1), LocalTime.of(12, 0), LocalTime.of(13, 0), 5, ReservationStatus.PENDING, "High chair"));
    }

    public List<RestaurantTable> getAllTables() {
        return tables.values().stream()
                .sorted(Comparator.comparing(RestaurantTable::tableId))
                .toList();
    }

    public List<Reservation> getReservationsByDate(LocalDate date) {
        return reservations.values().stream()
                .filter(r -> r.reservationDate().isEqual(date))
                .sorted(Comparator.comparing(Reservation::startTime))
                .toList();
    }

    public Reservation confirmReservation(Long reservationId) {
        Reservation reservation = getReservationOrThrow(reservationId);
        if (reservation.status() == ReservationStatus.CANCELLED) {
            throw new ResponseStatusException(BAD_REQUEST, "Cancelled reservation cannot be confirmed.");
        }

        Reservation updated = reservation.withStatus(ReservationStatus.CONFIRMED);
        reservations.put(reservationId, updated);
        updateTableStatus(reservation.tableId(), TableStatus.RESERVED);
        return updated;
    }

    public Reservation rejectReservation(Long reservationId) {
        Reservation reservation = getReservationOrThrow(reservationId);
        Reservation updated = reservation.withStatus(ReservationStatus.REJECTED);
        reservations.put(reservationId, updated);
        updateTableStatus(reservation.tableId(), TableStatus.AVAILABLE);
        return updated;
    }

    public Reservation cancelReservation(Long reservationId) {
        Reservation reservation = getReservationOrThrow(reservationId);
        Reservation updated = reservation.withStatus(ReservationStatus.CANCELLED);
        reservations.put(reservationId, updated);
        updateTableStatus(reservation.tableId(), TableStatus.AVAILABLE);
        return updated;
    }

    public RestaurantTable updateTableStatus(Long tableId, TableStatus status) {
        RestaurantTable table = getTableOrThrow(tableId);
        RestaurantTable updated = table.withStatus(status);
        tables.put(tableId, updated);
        return updated;
    }

    public Reservation assignWalkIn(AssignWalkInRequest request) {
        RestaurantTable table = getTableOrThrow(request.tableId());
        if (table.capacity() < request.guestCount()) {
            throw new ResponseStatusException(BAD_REQUEST, "Guest count exceeds table capacity.");
        }

        boolean overlaps = reservations.values().stream()
                .filter(r -> r.tableId().equals(request.tableId()))
                .filter(r -> r.reservationDate().isEqual(request.reservationDate()))
                .filter(r -> r.status() != ReservationStatus.CANCELLED && r.status() != ReservationStatus.REJECTED)
                .anyMatch(r -> overlaps(request.startTime(), request.endTime(), r.startTime(), r.endTime()));

        if (overlaps) {
            throw new ResponseStatusException(BAD_REQUEST, "Table is not available for requested slot.");
        }

        long reservationId = reservationIdSequence.incrementAndGet();
        Reservation reservation = new Reservation(
                reservationId,
                0L,
                request.tableId(),
                request.reservationDate(),
                request.startTime(),
                request.endTime(),
                request.guestCount(),
                ReservationStatus.CONFIRMED,
                "Walk-in: " + request.customerName() + (request.specialRequests() == null ? "" : " | " + request.specialRequests())
        );
        reservations.put(reservationId, reservation);
        updateTableStatus(request.tableId(), TableStatus.OCCUPIED);
        return reservation;
    }

    public FloorOccupancyResponse getFloorOccupancy() {
        List<RestaurantTable> sortedTables = getAllTables();
        Map<Integer, List<RestaurantTable>> floors = sortedTables.stream()
                .collect(Collectors.groupingBy(RestaurantTable::floorNumber));

        int total = sortedTables.size();
        int available = (int) sortedTables.stream().filter(t -> t.status() == TableStatus.AVAILABLE).count();
        int reserved = (int) sortedTables.stream().filter(t -> t.status() == TableStatus.RESERVED).count();
        int occupied = (int) sortedTables.stream().filter(t -> t.status() == TableStatus.OCCUPIED).count();

        return new FloorOccupancyResponse(
                LocalDateTime.now().toString(),
                floors,
                new FloorOccupancyResponse.OccupancySummary(total, available, reserved, occupied)
        );
    }

    private Reservation getReservationOrThrow(Long reservationId) {
        Reservation reservation = reservations.get(reservationId);
        if (reservation == null) {
            throw new ResponseStatusException(NOT_FOUND, "Reservation not found: " + reservationId);
        }
        return reservation;
    }

    private RestaurantTable getTableOrThrow(Long tableId) {
        RestaurantTable table = tables.get(tableId);
        if (table == null) {
            throw new ResponseStatusException(NOT_FOUND, "Table not found: " + tableId);
        }
        return table;
    }

    private boolean overlaps(LocalTime requestedStart, LocalTime requestedEnd, LocalTime existingStart, LocalTime existingEnd) {
        return requestedStart.isBefore(existingEnd) && requestedEnd.isAfter(existingStart);
    }
}
