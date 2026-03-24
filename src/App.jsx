import React, { useState, useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
export default function BudgetPMApp() {
  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem("projects");
    return saved ? JSON.parse(saved) : [];
  });

  const [name, setName] = useState("");
  const [budget, setBudget] = useState("");

  useEffect(() => {
    localStorage.setItem("projects", JSON.stringify(projects));
  }, [projects]);

  const addProject = () => {
    if (!name || !budget) return;
    setProjects([
      ...projects,
      { id: Date.now(), name, budget: Number(budget), spent: 0 }
    ]);
    setName("");
    setBudget("");
  };

  const addExpense = (id, amount) => {
    setProjects(projects.map(p =>
      p.id === id ? { ...p, spent: p.spent + Number(amount) } : p
    ));
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "flex-start",
      paddingTop: "50px",
      fontFamily: "Arial"
    }}>
      <h1>Budget Project Manager</h1>

      <div style={{ marginBottom: "30px", display: "flex", gap: "10px" }}>
        <input
          placeholder="Project Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: "8px", borderRadius: "6px" }}
        />
        <input
          placeholder="Budget"
          type="number"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          style={{ padding: "8px", borderRadius: "6px" }}
        />
        <button
          onClick={addProject}
          style={{
            padding: "8px 12px",
            borderRadius: "6px",
            backgroundColor: "#4CAF50",
            color: "white",
            border: "none",
            cursor: "pointer"
          }}
        >
          Add Project
        </button>
      </div>

      {projects.map(project => (
        <div
          key={project.id}
          style={{
            width: "300px",
            marginBottom: "20px",
            padding: "15px",
            borderRadius: "10px",
            backgroundColor: "#1e1e1e",
            color: "white",
            boxShadow: "0 4px 10px rgba(0,0,0,0.3)"
          }}
        >
          <h2>{project.name}</h2>
          <p>Budget: ${project.budget}</p>
          <p>Spent: ${project.spent}</p>
          <p>Remaining: ${project.budget - project.spent}</p>

          <div style={{
            width: "100%",
            backgroundColor: "#444",
            borderRadius: "5px",
            height: "10px",
            marginTop: "10px"
          }}>
            <div style={{
              width: `${(project.spent / project.budget) * 100}%`,
              backgroundColor: project.spent > project.budget ? "red" : "#4CAF50",
              height: "100%",
              borderRadius: "5px"
            }}></div>
          </div>

          <input
            type="number"
            placeholder="Add Expense"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                addExpense(project.id, e.target.value);
                e.target.value = "";
              }
            }}
          />
        </div>
      ))}
      <div style={{ width: "600px", marginTop: "40px" }}>
  <h2>Spending Overview</h2>

  <ResponsiveContainer width="100%" height={300}>
    <BarChart data={projects}>
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Bar dataKey="spent" />
    </BarChart>
  </ResponsiveContainer>
</div>
    </div>
  );
}