import DurationCard from '../components/plan/DurationCard'

function PricingSummaryPage({
  planName,
  accentColor,
  durations,
  selectedDuration,
  onChangeDuration,
  pricing,
  onBack,
  onProceed,
  proceedLabel,
}) {
  return (
    <section className="page-card summary-themed" style={{ '--summary-accent': accentColor }}>
      <header className="summary-title">
        <h2>{planName} Plan Pricing Summary</h2>
      </header>

      <div className="duration-row">
        {durations.map((option) => (
          <DurationCard
            key={option.months}
            option={option}
            selected={selectedDuration === option.months}
            onClick={() => onChangeDuration(option.months)}
          />
        ))}
      </div>

      <section className="price-breakdown">
        <div>
          <p>Base Monthly Plan Price:</p>
          <strong>Rs {pricing.monthlyPrice.toFixed(2)} / Month</strong>
        </div>
        <div>
          <p>Selected Duration (Month):</p>
          <strong>{pricing.months} months</strong>
        </div>
        <div>
          <p>Original Price:</p>
          <strong>Rs {pricing.originalPrice.toFixed(2)}</strong>
        </div>
        <div>
          <p>Duration Discount ({pricing.discountPercent}%):</p>
          <strong className="discount">-Rs {pricing.durationDiscount.toFixed(2)}</strong>
        </div>
        <div>
          <p>Discounted Price:</p>
          <strong>Rs {pricing.discountedPrice.toFixed(2)}</strong>
        </div>
        <div>
          <p>GST ({pricing.gstPercent}%):</p>
          <strong>Rs {pricing.gstAmount.toFixed(2)}</strong>
        </div>
        <div className="total-line">
          <p>Total Payable Amount (Including GST)</p>
          <strong>Rs {pricing.totalPayable.toFixed(2)}</strong>
        </div>
      </section>

      <footer className="summary-footer">
        <button className="secondary-btn" onClick={onBack}>
          Back
        </button>
        <button className="primary-btn summary-proceed" onClick={onProceed}>
          {proceedLabel}
        </button>
      </footer>
    </section>
  )
}

export default PricingSummaryPage
