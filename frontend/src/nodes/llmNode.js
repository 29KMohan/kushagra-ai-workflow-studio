import { BaseNode } from "../components/BaseNode";

export const LLMNode = ({ id }) => {
  return (
    <BaseNode
      id={id}
      title="LLM"
      inputs={[{ id: "system" }, { id: "prompt" }]}
      outputs={[{ id: "response" }]}
    >
      <div style={{ fontSize: 13, color: "#64748b" }}>
        Large Language Model Processor
      </div>
    </BaseNode>
  );
};