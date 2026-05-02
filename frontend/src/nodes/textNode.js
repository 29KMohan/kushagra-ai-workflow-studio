import { useState, useEffect, useRef } from "react";
import { BaseNode } from "../components/BaseNode";

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || "");
  const [variables, setVariables] = useState([]);
  const textareaRef = useRef(null);

  // ✅ Auto Resize Logic
  const autoResize = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = textarea.scrollHeight + "px";
    }
  };

  // ✅ Detect {{variable}}
  useEffect(() => {
    const regex = /{{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*}}/g;
    const matches = [...text.matchAll(regex)];
    const uniqueVars = [...new Set(matches.map((m) => m[1]))];
    setVariables(uniqueVars);
  }, [text]);

  useEffect(() => {
    autoResize();
  }, [text]);

  return (
    <BaseNode
      id={id}
      title="Text"
      inputs={
        variables.length > 0
          ? variables.map((v) => ({ id: v }))
          : [{ id: "input" }]
      }
      outputs={[{ id: "output" }]}
    >
      <div className="node-field-group">
        <label className="node-label">Text</label>
        <textarea
          ref={textareaRef}
          className="node-textarea"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type text... use {{variable}}"
          rows={1}
        />
      </div>
    </BaseNode>
  );
};
