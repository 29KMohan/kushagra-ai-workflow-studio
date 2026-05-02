import "./styles/nodes.css";
import { PipelineToolbar } from "./toolbar";
import { PipelineUI } from "./ui";
import { useStore } from "./store";
import { submitPipeline } from "./submit";

function App() {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);

  return (
    <div className="app-container">
      <PipelineToolbar />
      <h2>Kushagra AI Workflow Studio</h2>
      <PipelineUI />

      <div className="submit-wrapper">
        <button
          className="submit-btn"
          onClick={() => submitPipeline(nodes, edges)}
        >
          Analyze Workflow
        </button>
      </div>
    </div>
  );
}

export default App;
