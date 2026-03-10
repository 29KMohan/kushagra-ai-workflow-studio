import { useState } from "react";
import { BaseNode } from "../components/BaseNode";

export const InputNode = ({ id, data }) => {
  const [name, setName] = useState(
    data?.inputName || id.replace("customInput-", "input_")
  );
  const [type, setType] = useState("Text");

  return (
    <BaseNode id={id} title="Input" outputs={[{ id: "value" }]}>
      <div className="node-field-group">
        <label className="node-label">Name</label>
        <input
          className="node-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="node-field-group">
        <label className="node-label">Type</label>
        <select
          className="node-select"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option>Text</option>
          <option>File</option>
        </select>
      </div>
    </BaseNode>
  );
};