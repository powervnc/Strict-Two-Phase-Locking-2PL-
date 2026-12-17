import { useState } from "react";

export default function AddressStep({ form, updateForm, next, back }) {
  const [error, setError] = useState("");

  const isValidZip = (zip) => /^\d{5}$/.test(zip);

  const handleNext = () => {
    if (!form.street || !form.city || !form.postal_code || !form.country) {
      setError("All address fields are required");
      return;
    }

    if (!isValidZip(form.postal_code)) {
      setError("ZIP code must be exactly 5 digits");
      return;
    }

    setError("");
    next();
  };

  return (
    <div className="box">
      <h3 className="outlined-text">Address</h3>

      <label className="label">Street</label>
      <input
        className="input-full"
        value={form.street}
        onChange={e => updateForm({ street: e.target.value })}
      />

      <label className="label">City</label>
      <input
        className="input-full"
        value={form.city}
        onChange={e => updateForm({ city: e.target.value })}
      />

      <label className="label">Country</label>
      <input
        className="input-full"
        value={form.country}
        onChange={e => updateForm({ country: e.target.value })}
      />

      <label className="label">ZIP</label>
      <input
        className="input-full"
        value={form.postal_code}
        onChange={e => updateForm({ postal_code: e.target.value })}
        placeholder="e.g. 12345"
      />

      {error && <div className="error">{error}</div>}

      <div className="button-group">
        <button onClick={back}>Back</button>
        <button onClick={handleNext}>Next</button>
      </div>
    </div>
  );
}
