import React, { useState } from "react";
import axios from "axios";

function ROICalculator() {
  const [form, setForm] = useState({
    scenario_name: "",
    monthly_invoice_volume: "",
    num_ap_staff: "",
    avg_hours_per_invoice: "",
    hourly_wage: "",
    error_rate_manual: "",
    error_cost: "",
    time_horizon_months: "",
    one_time_implementation_cost: "",
  });
  const [results, setResults] = useState(null);
  const [email, setEmail] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const simulate = async () => {
    const res = await axios.post("http://localhost:5000/simulate", form);
    setResults(res.data);
  };

  const saveScenario = async () => {
    await axios.post("http://localhost:5000/scenarios", {
      ...form,
      results,
    });
    alert("Scenario saved!");
  };

  const downloadReport = async () => {
    if (!email) return alert("Enter your email first!");
    const res = await axios.post(
      "http://localhost:5000/report/generate",
      { email, data: results },
      { responseType: "blob" }
    );

    const url = window.URL.createObjectURL(new Blob([res.data]));
    const a = document.createElement("a");
    a.href = url;
    a.download = "ROI_Report.pdf";
    a.click();
  };

  return (
    <div style={{ padding: "30px", maxWidth: "600px", margin: "auto" }}>
      <h2>📊 Invoicing ROI Simulator</h2>
      {Object.keys(form).map((key) => (
        <div key={key}>
          <label>{key.replace(/_/g, " ")}: </label>
          <input
            type="number"
            name={key}
            value={form[key]}
            onChange={handleChange}
            style={{ margin: "5px" }}
          />
        </div>
      ))}
      <button onClick={simulate}>Simulate</button>

      {results && (
        <div style={{ marginTop: "20px" }}>
          <h3>Results:</h3>
          {Object.entries(results).map(([k, v]) => (
            <p key={k}>
              {k}: <b>{v}</b>
            </p>
          ))}
          <button onClick={saveScenario}>Save Scenario</button>
          <div>
            <input
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button onClick={downloadReport}>Download Report</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ROICalculator;
