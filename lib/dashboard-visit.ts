let hasVisitedDashboardInMemory = false

export function markDashboardVisited() {
  hasVisitedDashboardInMemory = true
}

export function resetDashboardVisitedForTesting() {
  hasVisitedDashboardInMemory = false
}

export function hasVisitedDashboard() {
  return hasVisitedDashboardInMemory
}
