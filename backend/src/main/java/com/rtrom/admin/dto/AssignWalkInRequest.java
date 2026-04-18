package com.rtrom.admin.dto;

import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;
import java.time.LocalTime;

public record AssignWalkInRequest(
        @NotBlank String customerName,
        @NotNull Long tableId,
        @NotNull @FutureOrPresent LocalDate reservationDate,
        @NotNull LocalTime startTime,
        @NotNull LocalTime endTime,
        @NotNull @Min(1) Integer guestCount,
        String specialRequests
) {}
