import { BaseNode } from "../components/BaseNode";
import { useState, useEffect } from "react";
import { useStore } from "../store";

export const DelayNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);

  const [seconds, setSeconds] = useState(data?.seconds || 1);

  // Sync to global store whenever seconds change
  useEffect(() => {
    updateNodeField(id, "seconds", Number(seconds));
  }, [seconds, id, updateNodeField]);

  return (
    <BaseNode
      id={id}
      title="Delay"
      inputs={[{ id: "input" }]}
      outputs={[{ id: "delayed_output" }]}
    >
      <div className="node-field-group">
        <label className="node-label">Delay (seconds)</label>

        <input
          type="number"
          value={seconds}
          min="1"
          onChange={(e) => setSeconds(Number(e.target.value))}
          onWheel={(e) => e.target.blur()}
          className="node-input"
        />
      </div>
    </BaseNode>
  );
};