import DualListSelector from "../features/DualListSelector";

export default function SystemFeatureSelector({
  items = [],
  selected = [],
  onChange,
}) {
  // 🔥 NORMALIZE FEATURES LIKE ADDITIONAL FEATURES
  const normalizedItems = items.map((f) => ({
    id: f.id,
    name: f.name ?? "",
  }));

  const normalizedSelected = selected.map((f) => ({
    id: f.id,
    name: f.name ?? "",
  }));

  return (
    <DualListSelector
      availableItems={normalizedItems}
      selectedItems={normalizedSelected}
      onChange={onChange}
      itemKey="id"
      itemLabel="name"
    />
  );
}
