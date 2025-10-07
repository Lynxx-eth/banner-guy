import { useState } from "react";
import PromptInput from "../PromptInput";

export default function PromptInputExample() {
  const [prompt, setPrompt] = useState("");

  return (
    <div className="p-8">
      <PromptInput value={prompt} onChange={setPrompt} />
    </div>
  );
}
