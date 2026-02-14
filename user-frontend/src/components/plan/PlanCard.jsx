function PlanCard({ plan, onSelect }) {
  return (
    <article className="plan-card" style={{ borderColor: plan.accent }}>
      <header className="plan-head" style={{ background: plan.panel }}>
        <div className="plan-tag">
          <span className="plan-tag-icon" style={{ background: plan.accent }}>
            {plan.id === 'basic' ? 'B' : plan.id === 'premium' ? 'P' : 'M'}
          </span>
          <h3 style={{ color: plan.accent }}>{plan.name}</h3>
        </div>
        <div className="plan-price">
          <span className="old-price">Rs {plan.oldPrice}</span>
          <strong style={{ color: plan.accent }}>Rs {plan.price}</strong> /User/Student
        </div>
      </header>

      <button className="select-plan-btn" style={{ background: plan.accent }} onClick={onSelect}>
        Select Plan
      </button>

      <section className="plan-section">
        <h4 style={{ color: plan.accent }}>Systems Included</h4>
        <ul style={{ background: plan.panel }}>
          {plan.systems.map((item) => (
            <li key={item}>* {item}</li>
          ))}
        </ul>
      </section>
    </article>
  )
}

export default PlanCard
