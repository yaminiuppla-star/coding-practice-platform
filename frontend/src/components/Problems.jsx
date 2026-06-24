import React, { useEffect, useState } from "react";

function ProblemsPage() {
const [problems, setProblems] = useState([]);
const [language, setLanguage] = useState("Java");
const [codes, setCodes] = useState({});
const [outputs, setOutputs] = useState({});

useEffect(() => {
fetch("http://localhost:5000/api/problems")
.then((res) => res.json())
.then((data) => {
setProblems(data);
})
.catch((err) => console.log(err));
}, []);

const runCode = async (problemId) => {
try {
const response = await fetch("http://localhost:5000/run", {
method: "POST",
headers: {
"Content-Type": "application/json",
},
body: JSON.stringify({
code: codes[problemId] || "",
}),
});

const data = await response.json();

setOutputs({
  ...outputs,
  [problemId]: data.message,
});

} catch (error) {
setOutputs({
...outputs,
[problemId]: "Server Error",
});
}
};

return (
<div style={{ padding: "20px" }}>
<h1>Coding Problems</h1>

  {problems.map((problem) => (
    <div
      key={problem._id}
      style={{
        border: "1px solid #ccc",
        padding: "15px",
        marginBottom: "20px",
        borderRadius: "10px",
      }}
    >
      <h2>{problem.title}</h2>

      <p>{problem.description}</p>

      <p>
        <b>Difficulty:</b> {problem.difficulty}
      </p>

      <p>
        <b>Sample Input:</b> {problem.sampleInput}
      </p>

      <p>
        <b>Sample Output:</b> {problem.sampleOutput}
      </p>

      <p>
        <b>Solution Hint:</b> {problem.solution}
      </p>

      <hr />

      <h3>Select Language</h3>

      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
      >
        <option>Java</option>
        <option>Python</option>
        <option>C</option>
        <option>C++</option>
        <option>JavaScript</option>
      </select>

      <br />
      <br />

      <textarea
        rows="10"
        placeholder="Write your code here..."
        value={codes[problem._id] || ""}
        onChange={(e) =>
          setCodes({
            ...codes,
            [problem._id]: e.target.value,
          })
        }
        style={{
          width: "100%",
          padding: "10px",
        }}
      />

      <br />
      <br />

      <button onClick={() => runCode(problem._id)}>
        Run Code
      </button>

      <h3>Output</h3>

      <div
  style={{
    background: "#ffffff",
    color: "#000000",
    padding: "10px",
    borderRadius: "5px",
    minHeight: "50px",
    fontWeight: "bold",
  }}
>
  {outputs[problem._id]}
</div>
    </div>
  ))}
</div>

);
}

export default ProblemsPage;