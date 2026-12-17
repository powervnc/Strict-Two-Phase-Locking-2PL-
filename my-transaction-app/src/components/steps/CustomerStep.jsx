import { useState } from "react";

export default function CustomerStep({ form, updateForm, next }) {
  const [error, setError] = useState("");

  const isValidEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleNext = () => {
    if (!form.name || !form.email) {
      setError("Name and email are required");
      return;
    }

    if (!isValidEmail(form.email)) {
      setError("Please enter a valid email address");
      return;
    }

    setError("");
    next();
  };

  return (
    <div className="box">
      <h3 className="outlined-text">Customer</h3>

      <label className="label">Name</label>
      <input
        className="input-full"
        value={form.name}
        onChange={e => updateForm({ name: e.target.value })}
        placeholder="Name"
      />

      <label className="label">Email</label>
      <input
        className="input-full"
        value={form.email}
        onChange={e => updateForm({ email: e.target.value })}
        placeholder="email@example.com"
      />

      {error && <div className="error">{error}</div>}

      <div className="button-group">
        <button onClick={handleNext}>Next</button>
      </div>
    </div>
  );
}
