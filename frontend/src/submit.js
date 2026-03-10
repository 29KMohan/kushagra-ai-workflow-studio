import { useStore } from "./store";

export const submitPipeline = async () => {
  const { nodes, edges } = useStore.getState();

  try {
    const response = await fetch("http://127.0.0.1:8000/pipelines/parse", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ nodes, edges }),
    });

    const result = await response.json();

    alert(
      `Nodes: ${result.num_nodes}\nEdges: ${result.num_edges}\nIs DAG: ${result.is_dag}`
    );
  } catch (error) {
    alert("Error connecting to backend");
    console.error(error);
  }
};

export const SubmitButton = () => {
  return (
    <div className="submit-wrapper">
      <button className="submit-btn" onClick={submitPipeline}>
        Submit Pipeline
      </button>
    </div>
  );
};