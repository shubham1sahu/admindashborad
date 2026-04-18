package com.rtrom.admin.dto;

import com.rtrom.admin.model.TableStatus;
import jakarta.validation.constraints.NotNull;

public record UpdateTableStatusRequest(@NotNull TableStatus status) {}
