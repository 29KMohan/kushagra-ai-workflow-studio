import { BaseNode } from "../components/BaseNode";
import { useState } from "react";

export const ApiNode = ({ id }) => {
  const [url, setUrl] = useState("");

  return (
    <BaseNode
      id={id}
      title="API"
      inputs={[{ id: "trigger" }]}
      outputs={[{ id: "response" }]}
    >
      <div className="node-field">
        <label>Endpoint URL</label>
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://api.example.com"
        />
      </div>
    </BaseNode>
  );
};