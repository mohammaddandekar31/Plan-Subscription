const API_BASE = 'http://localhost:62443'

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })

  if (!response.ok) {
    let message = `Request failed: ${response.status}`
    try {
      const body = await response.json()
      if (body?.message) {
        message = body.message
      }
    } catch {
      // no-op
    }
    throw new Error(message)
  }

  return response.json()
}

export function fetchUserPlans() {
  return request('/api/user/plans')
}

export function fetchDurations() {
  return request('/api/user/durations')
}

export function fetchPricing(planId, months) {
  return request(`/api/user/plans/${planId}/pricing?months=${months}`)
}

export function buyPlan(payload) {
  return request('/api/user/purchases', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function fetchSystemsCatalog() {
  return request('/api/system/get')
}
