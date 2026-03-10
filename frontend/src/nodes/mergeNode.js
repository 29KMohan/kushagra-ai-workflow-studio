import { BaseNode } from "../components/BaseNode";

export const MergeNode = ({ id }) => {
  return (
    <BaseNode
      id={id}
      title="Merge"
      inputs={[{ id: "input1" }, { id: "input2" }]}
      outputs={[{ id: "merged_output" }]}
    >
      <div style={{ fontSize: 12, color: "#64748b" }}>
        Combines multiple inputs
      </div>
    </BaseNode>
  );
};