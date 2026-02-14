function DurationCard({ option, selected, onClick }) {
  return (
    <button className={selected ? 'duration-card active' : 'duration-card'} onClick={onClick}>
      <strong>{option.months} Months</strong>
      <span>Rs {option.price.toFixed(2)} / Month</span>
      <small>{option.discount > 0 ? `(${option.discount}% OFF)` : '(No Discount)'}</small>
    </button>
  )
}

export default DurationCard
