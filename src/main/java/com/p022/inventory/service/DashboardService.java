package com.p022.inventory.service;

import com.p022.inventory.dto.DashboardResponse;

/**
 * Service interface defining business logic operations for the Dashboard API.
 */
public interface DashboardService {

    DashboardResponse getDashboardSummary();
}
