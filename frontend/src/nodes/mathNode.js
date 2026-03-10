import { BaseNode } from "../components/BaseNode";

export const MathNode = ({ id }) => {
  return (
    <BaseNode
      id={id}
      title="Math"
      inputs={[
        { id: "a" },
        { id: "b" },
      ]}
      outputs={[{ id: "result" }]}
    >
      <div style={{ fontSize: 12, color: "#64748b" }}>
        Performs mathematical operation
      </div>
    </BaseNode>
  );
};