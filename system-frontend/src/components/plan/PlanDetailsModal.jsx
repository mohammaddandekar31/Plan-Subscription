import Modal from "../common/Modal";

export default function PlanDetailsModal({ open, onClose, plan }) {
  if (!open) return null;

  return (
    <Modal open={open} onClose={onClose} title="Plan Details">
      <div className="space-y-4">
        {plan?.systems?.length > 0 ? (
  plan.systems.map((system) => (
    <div key={system.id} style={{ marginBottom: "16px" }}>
      <h4>{system.name}</h4>

      <h5>Features</h5>
      {system.features?.length > 0 ? (
        <ul>
          {system.features.map((f, i) => (
            <li key={i}>{f}</li>
          ))}
        </ul>
      ) : (
        <p>No features</p>
      )}

      <h5>Additional Features</h5>
      {system.additionalFeatures?.length > 0 ? (
        <ul>
          {system.additionalFeatures.map((af, i) => (
            <li key={i}>{af}</li>
          ))}
        </ul>
      ) : (
        <p>No additional features</p>
      )}
    </div>
  ))
) : (
  <p>No systems found</p>
)}


      </div>
    </Modal>
  );
}
