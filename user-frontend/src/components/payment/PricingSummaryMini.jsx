function PricingSummaryMini({ pricing }) {
  return (
    <section className="pricing-mini">
      <h3>Pricing Summary</h3>
      <div className="mini-grid">
        <div className="mini-box">Base Amount: Rs {pricing.discountedPrice.toFixed(2)}</div>
        <div className="mini-box">GST: {pricing.gstPercent}%</div>
        <div className="mini-box">GST Amount: Rs {pricing.gstAmount.toFixed(2)}</div>
        <div className="mini-box">Total: Rs {pricing.totalPayable.toFixed(2)}</div>
      </div>
    </section>
  )
}

export default PricingSummaryMini
