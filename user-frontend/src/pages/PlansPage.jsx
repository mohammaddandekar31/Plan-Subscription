import PlanCard from '../components/plan/PlanCard'

function PlansPage({ plans, onSelectPlan }) {
  return (
    <section>
      <header className="plans-brand">
        <span className="plans-brand-logo">▲</span>
        <h1>PJSOFTTECH</h1>
      </header>

      <div className="pricing-grid">
        {plans.map((plan) => (
          <PlanCard key={plan.id} plan={plan} onSelect={() => onSelectPlan(plan.id)} />
        ))}
      </div>
    </section>
  )
}

export default PlansPage
