import React, { useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    houseType: "",
    budget: "",
  });

  const [showResults, setShowResults] = useState(false);

  const improvements = [
    { title: "Modular Kitchen Upgrade", cost: 120000, valueIncrease: "8%" },
    { title: "LED Lighting Upgrade", cost: 20000, valueIncrease: "2%" },
    { title: "Bathroom Renovation", cost: 50000, valueIncrease: "5%" },
    { title: "Solar Panels Installation", cost: 300000, valueIncrease: "12%" },
    { title: "False Ceiling Installation", cost: 70000, valueIncrease: "4%" },
    { title: "Exterior Repainting", cost: 40000, valueIncrease: "3%" },
    { title: "Smart Door Lock System", cost: 15000, valueIncrease: "2%" },
    { title: "Balcony Gardening Setup", cost: 10000, valueIncrease: "1%" },
    { title: "Waterproofing Treatment", cost: 60000, valueIncrease: "4%" },
    { title: "Modern Wardrobe Installation", cost: 80000, valueIncrease: "5%" },
    { title: "Granite Flooring Upgrade", cost: 150000, valueIncrease: "9%" },
    { title: "Home Automation Basic Setup", cost: 100000, valueIncrease: "7%" },
    { title: "Modular TV Unit Installation", cost: 30000, valueIncrease: "2%" },
    { title: "Energy Efficient Windows", cost: 90000, valueIncrease: "6%" },
    { title: "Rainwater Harvesting System", cost: 50000, valueIncrease: "4%" }
  ];

  const filteredImprovements = improvements.filter(
    (item) => item.cost <= formData.budget
  );

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowResults(true);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🏠 HomeValue+ Platform</h1>
      <p style={styles.subtitle}>
        Smart Property Value Enhancement System for Indian Middle-Class Homes
      </p>

      <div style={styles.card}>
        <h2>Enter Property Details</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            type="text"
            name="location"
            placeholder="Location"
            value={formData.location}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <select
            name="houseType"
            value={formData.houseType}
            onChange={handleChange}
            style={styles.input}
            required
          >
            <option value="">Select House Type</option>
            <option value="1BHK">1BHK</option>
            <option value="2BHK">2BHK</option>
            <option value="3BHK">3BHK</option>
            <option value="Independent House">Independent House</option>
          </select>

          <input
            type="number"
            name="budget"
            placeholder="Enter Budget in ₹"
            value={formData.budget}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <button type="submit" style={styles.button}>
            Get Suggestions
          </button>
        </form>
      </div>

      {showResults && (
        <div style={{ marginTop: "30px" }}>
          <h2>
            Recommendations for {formData.name} in {formData.location}
          </h2>

          {filteredImprovements.length > 0 ? (
            filteredImprovements.map((item, index) => (
              <div key={index} style={styles.resultCard}>
                <h3>{item.title}</h3>
                <p><strong>Estimated Cost:</strong> ₹{item.cost}</p>
                <p><strong>Expected Value Increase:</strong> {item.valueIncrease}</p>
              </div>
            ))
          ) : (
            <p style={{ marginTop: "20px" }}>
              No improvements available within your budget.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "40px",
    minHeight: "100vh",
    background: "linear-gradient(to right, #e3f2fd, #ffffff)",
    fontFamily: "Arial, sans-serif",
  },
  title: {
    fontSize: "36px",
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "18px",
    marginBottom: "30px",
    color: "#555",
  },
  card: {
    backgroundColor: "#ffffff",
    padding: "30px",
    borderRadius: "10px",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
    display: "inline-block",
  },
  input: {
    padding: "10px",
    width: "250px",
    margin: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    display: "block",
  },
  button: {
    padding: "10px 20px",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "#1976d2",
    color: "white",
    cursor: "pointer",
    marginTop: "10px",
  },
  resultCard: {
    backgroundColor: "white",
    padding: "20px",
    margin: "15px auto",
    width: "320px",
    borderRadius: "8px",
    boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
  },
};

export default App;