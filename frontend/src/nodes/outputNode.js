import { useState } from "react";
import { BaseNode } from "../components/BaseNode";

export const OutputNode = ({ id, data }) => {
  const [name, setName] = useState(
    data?.outputName || id.replace("customOutput-", "output_")
  );
  const [type, setType] = useState("Text");

  return (
    <BaseNode id={id} title="Output" inputs={[{ id: "value" }]}>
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
          <option>Image</option>
        </select>
      </div>
    </BaseNode>
  );
};