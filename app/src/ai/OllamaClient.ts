type OllamaResponse = {
    response: string;
  };
  
  export async function callOllama(prompt: string): Promise<string> {
    const res = await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "gemma3:1b",
        prompt,
        stream: false,
      }),
    });
  
    if (!res.ok) {
      throw new Error("Ollama request failed");
    }
  
    const data: OllamaResponse = await res.json();
    return data.response;
  }
  