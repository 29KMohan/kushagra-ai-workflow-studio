import { submitPipeline } from "../submit";

export const SubmitButton = () => {
  return (
    <div style={{ padding: 20 }}>
      <button
        onClick={submitPipeline}
        style={{
          padding: "10px 20px",
          borderRadius: "8px",
          border: "none",
          background: "#3b82f6",
          color: "white",
          fontWeight: 600,
          cursor: "pointer",
        }}
      >
        Submit Pipeline
      </button>
    </div>
  );
};