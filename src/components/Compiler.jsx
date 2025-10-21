// src/components/Compiler.jsx
import React, { useState } from "react";
import axios from "axios";
import Editor from "@monaco-editor/react";

const Compiler = () => {
  const [code, setCode] = useState(
    'import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int a = sc.nextInt();\n        int b = sc.nextInt();\n        System.out.println("Sum is: " + (a + b));\n    }\n}'
  );
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [theme, setTheme] = useState("vs-dark");
  const [input, setInput] = useState("");

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  const runCode = async () => {
    setLoading(true);
    setOutput("");
    try {
      const res = await axios.post(`${API_BASE_URL}/run`, {
        code,
        input: input.trim() + "\n", // ensures Scanner reads properly
      });
      setOutput(res.data);
    } catch (err) {
      setOutput(err.response ? err.response.data : err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#1e1e1e] text-white flex flex-col">
      {/* Header */}
      <header className="w-full flex justify-between items-center px-8 py-4 bg-[#252526] border-b border-gray-700">
        <h1 className="text-2xl font-bold tracking-wide">
          🚀 <span className="text-blue-400">JavAI</span> Compiler
        </h1>
        <div className="flex items-center gap-4">
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            className="bg-gray-800 border border-gray-600 px-3 py-1 rounded-md"
          >
            <option value="vs-dark">Dark</option>
            <option value="light">Light</option>
            <option value="hc-black">High Contrast</option>
          </select>
          <button
            onClick={runCode}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-md font-semibold shadow-md"
          >
            {loading ? "Running..." : "▶ Run Code"}
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="flex flex-col md:flex-row flex-grow p-4 gap-4">
        {/* Code Editor */}
        <div className="flex-1 bg-[#1e1e1e] rounded-lg shadow-lg overflow-hidden border border-gray-700">
          <Editor
            height="75vh"
            defaultLanguage="java"
            value={code}
            theme={theme}
            onChange={(value) => setCode(value || "")}
            options={{
              fontSize: 14,
              minimap: { enabled: false },
              automaticLayout: true,
              scrollBeyondLastLine: false,
            }}
          />
        </div>

        {/* Side Panel */}
        <div className="md:w-1/3 flex flex-col gap-4">
          {/* Input Box */}
          <div className="bg-[#1e1e1e] rounded-lg border border-gray-700 p-3 text-gray-300 font-mono">
            <h2 className="text-lg font-semibold mb-2 text-gray-300">
              Program Input:
            </h2>
            <textarea
              className="w-full h-24 bg-black text-gray-100 p-2 rounded-md resize-none focus:outline-none"
              placeholder="Type inputs here (e.g., 12↵8)"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            ></textarea>
          </div>

          {/* Output Panel */}
          <div className="bg-black rounded-lg shadow-inner p-4 font-mono text-green-400 overflow-auto border border-gray-700 flex-1">
            <h2 className="text-lg font-semibold mb-2 text-gray-300">Output:</h2>
            <pre className="whitespace-pre-wrap">
              {output || "Run code to see output..."}
            </pre>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center py-2 text-sm text-gray-500 border-t border-gray-700">
        © 2025 JavAI — Built with 💻 React & Spring Boot
      </footer>
    </div>
  );
};

export default Compiler;
