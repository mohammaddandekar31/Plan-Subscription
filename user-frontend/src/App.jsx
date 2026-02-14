import { useMemo, useState } from 'react'
import './App.css'
import { plans, durations, gstPercent } from './data/mockData'
import { createReceipt, downloadReceiptFromStorage } from './utils/receipt'
import PlansPage from './pages/PlansPage'
import PricingSummaryPage from './pages/PricingSummaryPage'
import PaymentPage from './pages/PaymentPage'

function App() {
  const [screen, setScreen] = useState('plans')
  const [selectedPlanId, setSelectedPlanId] = useState(plans[0].id)
  const [selectedDuration, setSelectedDuration] = useState(durations[1].months)
  const [purchaseDone, setPurchaseDone] = useState(false)

  const selectedPlan = useMemo(
    () => plans.find((plan) => plan.id === selectedPlanId) || plans[0],
    [selectedPlanId],
  )

  const durationOption = useMemo(
    () => durations.find((duration) => duration.months === selectedDuration) || durations[1],
    [selectedDuration],
  )

  const effectiveMonthlyPrice = selectedPlan.price * (1 - durationOption.discount / 100)
  const originalPrice = durationOption.months * selectedPlan.price
  const durationDiscount = (originalPrice * durationOption.discount) / 100
  const discountedPrice = originalPrice - durationDiscount
  const gstAmount = (discountedPrice * gstPercent) / 100
  const totalPayable = discountedPrice + gstAmount
  const durationsWithPrice = durations.map((duration) => ({
    ...duration,
    price: selectedPlan.price * (1 - duration.discount / 100),
  }))

  const pricing = {
    monthlyPrice: effectiveMonthlyPrice,
    months: durationOption.months,
    discountPercent: durationOption.discount,
    originalPrice,
    durationDiscount,
    discountedPrice,
    gstPercent,
    gstAmount,
    totalPayable,
  }

  const handleBuyPlan = ({ paymentMode, transactionId }) => {
    createReceipt({
      planName: selectedPlan.name,
      paymentMode,
      transactionId,
      pricing,
    })
    setPurchaseDone(true)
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
