import { useEffect, useState } from "react";

export default function DualListSelector({
  availableItems = [],
  selectedItems = [],
  onChange,
  itemKey = "id",
  itemLabel = "name",
}) {
  const [available, setAvailable] = useState([]);
  const [selected, setSelected] = useState([]);

  useEffect(() => {
    setSelected(selectedItems || []);

    const selectedIds = new Set(
      (selectedItems || []).map((i) => i[itemKey])
    );

    setAvailable(
      (availableItems || []).filter(
        (i) => !selectedIds.has(i[itemKey])
      )
    );
  }, [availableItems, selectedItems]);

  return (
    <div className="grid grid-cols-2 gap-4 mb-6">
      <div>
        <h4 className="font-semibold mb-2">Available</h4>
        <div className="border rounded p-2 min-h-[140px]">
          {available.map((item) => (
            <div
              key={item[itemKey]}
              className="cursor-pointer p-2 mb-1 rounded bg-gray-50 hover:bg-blue-50"
              onClick={() => onChange([...selected, item])}
            >
              {item[itemLabel]}
            </div>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-semibold mb-2">Selected</h4>
        <div className="border rounded p-2 min-h-[140px]">
          {selected.map((item) => (
            <div
              key={item[itemKey]}
              className="cursor-pointer p-2 mb-1 rounded bg-blue-100 hover:bg-blue-200"
              onClick={() =>
                onChange(
                  selected.filter(
                    (i) => i[itemKey] !== item[itemKey]
                  )
                )
              }
            >
              {item[itemLabel]}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
