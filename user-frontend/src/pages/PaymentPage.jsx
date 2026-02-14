import PaymentForm from '../components/payment/PaymentForm'
import PricingSummaryMini from '../components/payment/PricingSummaryMini'

function PaymentPage({ accentColor, pricing, onBack, onBuyPlan, purchaseDone, onDownloadReceipt }) {
  return (
    <section className="page-card payment-page payment-themed" style={{ '--payment-accent': accentColor }}>
      <h2>Payment Information</h2>

      <PaymentForm onSubmit={onBuyPlan} />
      <PricingSummaryMini pricing={pricing} />

      <div className="payment-actions">
        <button className="secondary-btn" onClick={onBack}>
          Back
        </button>
        {purchaseDone && (
          <button className="primary-btn" onClick={onDownloadReceipt}>
            Download Receipt
          </button>
        )}
      </div>
    </section>
  )
}

export default PaymentPage
