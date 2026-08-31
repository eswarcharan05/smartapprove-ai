import { useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    businessName: "",
    industry: "",
    location: "",
    investment: "",
    employees: "",
    businessStage: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await fetch("http://localhost:8080/api/businesses", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          investment: Number(formData.investment),
          employees: Number(formData.employees),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to create business");
      }
      const data = await response.json();
      console.log(data);
      setMessage(`Business created successfully! ID: ${data.id}`);
      setFormData({
        businessName: "",
        industry: "",
        location: "",
        investment: "",
        employees: "",
        businessStage: "",
      });
    } catch (error) {
      console.error(error);
      setMessage("Failed to create business");
    }
  };

  return (
    <div>
      <h1>SmartApprove AI</h1>

      <h2>Business Registration</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Business Name</label>
          <br />
          <input
            type="text"
            name="businessName"
            value={formData.businessName}
            onChange={handleChange}
            required
          />
        </div>

        <br />

        <div>
          <label>Industry</label>
          <br />
          <input
            type="text"
            name="industry"
            value={formData.industry}
            onChange={handleChange}
            required
          />
        </div>

        <br />

        <div>
          <label>Location</label>
          <br />
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
          />
        </div>

        <br />

        <div>
          <label>Investment</label>
          <br />
          <input
            type="number"
            name="investment"
            value={formData.investment}
            onChange={handleChange}
            required
          />
        </div>

        <br />

        <div>
          <label>Employees</label>
          <br />
          <input
            type="number"
            name="employees"
            value={formData.employees}
            onChange={handleChange}
            required
          />
        </div>

        <br />

        <div>
          <label>Business Stage</label>
          <br />
          <select
            name="businessStage"
            value={formData.businessStage}
            onChange={handleChange}
            required
          >
            <option value="">Select Stage</option>
            <option value="New Business">New Business</option>
            <option value="Expansion">Expansion</option>
            <option value="Operating">Operating</option>
          </select>
        </div>

        <br />

        <button type="submit">Register Business</button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

export default App;