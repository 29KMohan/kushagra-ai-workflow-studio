import { BaseNode } from "../components/BaseNode";

export const ConditionNode = ({ id }) => {
  return (
    <BaseNode
      id={id}
      title="Condition"
      inputs={[
        { id: "condition" },
        { id: "true_branch" },
        { id: "false_branch" },
      ]}
      outputs={[{ id: "result" }]}
    >
      <div style={{ fontSize: 12, color: "#64748b" }}>
        Evaluates condition and routes logic
      </div>
    </BaseNode>
  );
};