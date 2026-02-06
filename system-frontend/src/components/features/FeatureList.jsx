import FeatureItem from "./FeatureItem";

export default function FeatureList({ items, onDeleteItem }) {
  return (
    <div className="space-y-2">
      {items.map((item, index) => (
        <FeatureItem
          key={item.id}
          name={item.name}
          onDelete={() => onDeleteItem(index)}
        />
      ))}
    </div>
  );
}
