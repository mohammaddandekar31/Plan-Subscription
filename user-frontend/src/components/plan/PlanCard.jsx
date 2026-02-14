import { useMemo, useState } from 'react'

function PlanCard({ plan, onSelect }) {
  const [showFeatures, setShowFeatures] = useState(false)
  const branchText =
    plan.branches == null
      ? 'N/A'
      : Number(plan.branches) === 1
        ? '1 Branch'
        : `${plan.branches} Branches`
  const features = useMemo(
    () =>
      Array.from(
        new Set((plan.systemDetails || []).flatMap((system) => system.features || []).filter(Boolean)),
      ),
    [plan.systemDetails],
  )
  const additionalFeatures = useMemo(
    () =>
      Array.from(
        new Set(
          (plan.systemDetails || [])
            .flatMap((system) => system.additionalFeatures || [])
            .filter(Boolean),
        ),
      ),
    [plan.systemDetails],
  )

  return (
    <article className="plan-card" style={{ borderColor: plan.accent }}>
      <header className="plan-head" style={{ background: plan.panel }}>
        <div className="plan-tag">
          <span className="plan-tag-icon" style={{ background: plan.accent }}>
            {plan.type === 'basic' ? 'B' : plan.type === 'premium' ? 'P' : 'M'}
          </span>
          <h3 style={{ color: plan.accent }}>{plan.name}</h3>
        </div>
        <div className="plan-price">
          <span className="old-price">Rs {plan.oldPrice}</span>
          <strong style={{ color: plan.accent }}>Rs {plan.price}</strong>
        </div>
        <div className="plan-branches" style={{ color: plan.accent }}>
          Branches: {branchText}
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

        <button
          className="show-features-btn"
          style={{ borderColor: plan.accent, color: plan.accent }}
          onClick={() => setShowFeatures((value) => !value)}
        >
          {showFeatures ? 'Hide Features' : 'Show Features'} {showFeatures ? '▴' : '▾'}
        </button>

        {showFeatures && (
          <div className="plan-dropdown-details">
            <div>
              <h5>Features</h5>
              <ul>
                {features.length ? (
                  features.map((feature) => <li key={feature}>✓ {feature}</li>)
                ) : (
                  <li>No features</li>
                )}
              </ul>
            </div>
            <div>
              <h5>Additional Features</h5>
              <ul>
                {additionalFeatures.length ? (
                  additionalFeatures.map((feature) => <li key={feature}>✓ {feature}</li>)
                ) : (
                  <li>No additional features</li>
                )}
              </ul>
            </div>
          </div>
        )}
      </section>
    </article>
  )
}

export default PlanCard
