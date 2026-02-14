import PlanCard from '../components/plan/PlanCard'

function PlansPage({ plans, onSelectPlan }) {
  return (
    <section className="pricing-grid">
      {plans.map((plan) => (
        <PlanCard key={plan.id} plan={plan} onSelect={() => onSelectPlan(plan.id)} />
      ))}
    </section>
  )
}

export default PlansPage
