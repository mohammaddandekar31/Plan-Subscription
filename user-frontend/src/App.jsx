import { useEffect, useMemo, useState } from 'react'
import './App.css'
import { fetchDurations, fetchPricing, fetchUserPlans, buyPlan, fetchSystemsCatalog } from './api/userApi'
import { createReceipt, downloadReceiptFromStorage } from './utils/receipt'
import PlansPage from './pages/PlansPage'
import PricingSummaryPage from './pages/PricingSummaryPage'
import PaymentPage from './pages/PaymentPage'

const planColors = {
  basic: { accent: '#2d7df5', panel: '#eaf2ff' },
  premium: { accent: '#9852f0', panel: '#f3ebff' },
  business: { accent: '#ff7f1f', panel: '#fff5e8' },
}

function normalizeSystem(system) {
  return {
    id: system.id,
    name: system.name,
    features: (system.features || []).map((feature) => feature.name).filter(Boolean),
    additionalFeatures: (system.additionalFeatures || [])
      .map((feature) => feature.name)
      .filter(Boolean),
  }
}

function toUiPlan(plan, index, systemCatalog = []) {
  const key = String(plan.name || '').toLowerCase()
  const palette = planColors[key] || Object.values(planColors)[index % 3]
  const includedSystemNames = (plan.systems || [])
    .map((system) => (typeof system === 'string' ? system : system?.name))
    .filter(Boolean)

  const systemDetails = systemCatalog.filter((system) => includedSystemNames.includes(system.name))

  return {
    ...plan,
    id: plan.id,
    price: plan.offerPrice ?? 0,
    oldPrice: plan.actualPrice ?? plan.offerPrice ?? 0,
    systems: includedSystemNames,
    systemDetails,
    accent: palette.accent,
    panel: palette.panel,
    type: key || `plan-${plan.id}`,
  }
}

function normalizePricing(pricing) {
  return {
    monthlyPrice: pricing.baseMonthlyPrice,
    months: pricing.months,
    discountPercent: pricing.discountPercent,
    originalPrice: pricing.originalPrice,
    durationDiscount: pricing.durationDiscount,
    discountedPrice: pricing.discountedPrice,
    gstPercent: pricing.gstPercent,
    gstAmount: pricing.gstAmount,
    totalPayable: pricing.totalPayable,
  }
}

function App() {
  const [screen, setScreen] = useState('plans')
  const [plans, setPlans] = useState([])
  const [durations, setDurations] = useState([])
  const [selectedPlanId, setSelectedPlanId] = useState(null)
  const [selectedDuration, setSelectedDuration] = useState(null)
  const [pricing, setPricing] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [purchaseDone, setPurchaseDone] = useState(false)

  const selectedPlan = useMemo(
    () => plans.find((plan) => plan.id === selectedPlanId) || plans[0] || null,
    [plans, selectedPlanId],
  )

  const durationsWithPrice = useMemo(() => {
    if (!selectedPlan) return []
    return durations.map((duration) => ({
      months: duration.months,
      discount: duration.discountPercent,
      price: selectedPlan.price * (1 - duration.discountPercent / 100),
    }))
  }, [durations, selectedPlan])

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true)
        const [planData, durationData, systemData] = await Promise.all([
          fetchUserPlans(),
          fetchDurations(),
          fetchSystemsCatalog(),
        ])
        const normalizedSystems = systemData.map(normalizeSystem)
        const normalizedPlans = planData.map((plan, index) => toUiPlan(plan, index, normalizedSystems))
        setPlans(normalizedPlans)
        setDurations(durationData)
        if (normalizedPlans.length > 0) {
          setSelectedPlanId(normalizedPlans[0].id)
        }
        if (durationData.length > 0) {
          setSelectedDuration(durationData[0].months)
        }
      } catch (err) {
        setError(err.message || 'Failed to load plans')
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  useEffect(() => {
    const syncPlans = async () => {
      try {
        const [planData, systemData] = await Promise.all([fetchUserPlans(), fetchSystemsCatalog()])
        const normalizedSystems = systemData.map(normalizeSystem)
        setPlans(planData.map((plan, index) => toUiPlan(plan, index, normalizedSystems)))
      } catch {
        // keep last known plans if background sync fails
      }
    }

    const intervalId = setInterval(syncPlans, 5000)
    return () => clearInterval(intervalId)
  }, [])

  useEffect(() => {
    if (!plans.length) {
      setSelectedPlanId(null)
      return
    }

    const exists = plans.some((plan) => plan.id === selectedPlanId)
    if (!exists) {
      setSelectedPlanId(plans[0].id)
      setPurchaseDone(false)
    }
  }, [plans, selectedPlanId])

  useEffect(() => {
    const loadPricing = async () => {
      if (!selectedPlanId || !selectedDuration) return
      try {
        const result = await fetchPricing(selectedPlanId, selectedDuration)
        setPricing(normalizePricing(result))
      } catch (err) {
        setError(err.message || 'Failed to load pricing')
      }
    }
    loadPricing()
  }, [selectedPlanId, selectedDuration])

  const handleBuyPlan = async ({ paymentMode, transactionId }) => {
    if (!selectedPlanId || !selectedDuration) return
    const purchase = await buyPlan({
      planId: selectedPlanId,
      months: selectedDuration,
      paymentMode,
      transactionId,
    })
    createReceipt({
      ...purchase,
      pricing: normalizePricing(purchase.pricing),
    })
    setPurchaseDone(true)
  }

  if (loading) {
    return <main className="app-shell">Loading plans...</main>
  }

  if (error) {
    return <main className="app-shell">Error: {error}</main>
  }

  if (!selectedPlan || !pricing) {
    return <main className="app-shell">No plans available.</main>
  }

  return (
    <main className="app-shell">
      {screen === 'plans' && (
        <PlansPage
          plans={plans}
          onSelectPlan={(planId) => {
            setSelectedPlanId(planId)
            setPurchaseDone(false)
            setScreen('summary')
          }}
        />
      )}

      {screen === 'summary' && (
        <PricingSummaryPage
          planName={selectedPlan.name}
          accentColor={selectedPlan.accent}
          durations={durationsWithPrice}
          selectedDuration={selectedDuration}
          onChangeDuration={setSelectedDuration}
          pricing={pricing}
          onBack={() => setScreen('plans')}
          onProceed={() => setScreen('payment')}
          proceedLabel="Proceed to Buy the Plan"
        />
      )}

      {screen === 'payment' && (
        <PaymentPage
          accentColor={selectedPlan.accent}
          pricing={pricing}
          onBack={() => setScreen('summary')}
          onBuyPlan={handleBuyPlan}
          purchaseDone={purchaseDone}
          onDownloadReceipt={downloadReceiptFromStorage}
        />
      )}
    </main>
  )
}

export default App
