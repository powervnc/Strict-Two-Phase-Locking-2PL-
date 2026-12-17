
import { useState, useEffect } from "react";

const COMPANY_ADDRESSES = [
  { id: "comp1", label: "Warehouse 1", street: "123 Main St", city: "CityA", zip: "10001" },
  { id: "comp2", label: "Warehouse 2", street: "456 Second St", city: "CityB", zip: "20002" },
];

export default function OrderForm({ customer, customerAddresses, onAddOrder }) {
  const [form, setForm] = useState({
    item: "",
    quantity: 1,
    amount: 0,
    addressId: "",
  });

  const [availableAddresses, setAvailableAddresses] = useState([]);

  useEffect(() => {
    if (!customer) return;

    const personal = (customerAddresses || []).map(a => ({
      id: a.id,
      label: `${a.street}, ${a.city}, ${a.zip} (Personal)`,
      type: "personal"
    }));

    const company = COMPANY_ADDRESSES.map(a => ({
      id: a.id,
      label: `${a.label} (${a.street}, ${a.city}, ${a.zip})`,
      type: "company"
    }));

   
    requestAnimationFrame(() => {
      setAvailableAddresses([...personal, ...company]);
    });
  }, [customer, customerAddresses]);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    if (!form.item || !form.addressId) {
      alert("Please select an item and address");
      return;
    }
    onAddOrder({
      ...form,
      quantity: parseInt(form.quantity),
      amount: parseFloat(form.amount)
    });
    setForm({ item: "", quantity: 1, amount: 0, addressId: "" });
  };

  if (!customer) return null; 

  return (
    <div style={{ marginTop: 20, border: "1px solid #ddd", padding: 20, borderRadius: 8 }}>
      <h3>Add Order for {customer.name}</h3>

      <div style={{ marginBottom: 10 }}>
        <label>
          Item:
          <select name="item" value={form.item} onChange={handleChange} style={{ marginLeft: 10 }}>
            <option value="">-- Select Item --</option>
            <option value="Small Box">Small Box</option>
            <option value="Medium Box">Medium Box</option>
            <option value="Big Box">Big Box</option>
          </select>
        </label>
      </div>

      <div style={{ marginBottom: 10 }}>
        <label>
          Quantity:
          <input
            type="number"
            name="quantity"
            min="1"
            value={form.quantity}
            onChange={handleChange}
            style={{ marginLeft: 10, width: 60 }}
          />
        </label>
      </div>

      <div style={{ marginBottom: 10 }}>
        <label>
          Amount:
          <input
            type="number"
            name="amount"
            value={form.amount}
            onChange={handleChange}
            style={{ marginLeft: 10, width: 100 }}
          />
        </label>
      </div>

      <div style={{ marginBottom: 10 }}>
        <label>
          Address:
          <select
            name="addressId"
            value={form.addressId}
            onChange={handleChange}
            style={{ marginLeft: 10, width: 400 }}
          >
            <option value="">-- Select Address --</option>
            {availableAddresses.map(a => (
              <option key={a.id} value={a.id}>{a.label}</option>
            ))}
          </select>
        </label>
      </div>

      <button
        onClick={handleSubmit}
        style={{ background: "#1976d2", color: "white", padding: "5px 15px", borderRadius: 4 }}
      >
        Add Order
      </button>
    </div>
  );
}
