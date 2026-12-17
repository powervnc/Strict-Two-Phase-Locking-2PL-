import { useState } from "react";

const PRODUCTS = {
  SMALL_BOX: 10,
  MEDIUM_BOX: 30,
  LARGE_BOX: 50
};

export default function OrderStep({ form, updateForm, next, back }) {
  const [error, setError] = useState("");

  const updateProduct = (type) => {
    const price = PRODUCTS[type];
    updateForm({
      product_type: type,
      unit_price: price,
      total_amount: price * form.quantity
    });
  };

  const updateQuantity = (qty) => {
    updateForm({
      quantity: qty,
      total_amount: qty * form.unit_price
    });
  };

  const handleNext = () => {
    if (!form.product_type) {
      setError("Please select a product");
      return;
    }

    if (!Number.isInteger(form.quantity) || form.quantity < 1) {
      setError("Quantity must be a positive number");
      return;
    }

    if (form.total_amount <= 0) {
      setError("Total amount must be greater than zero");
      return;
    }

    setError("");
    next();
  };

  return (
    <div className="box">
      <h3 className="outlined-text">Order</h3>

      <label className="label">Product</label>
      <select
        className="input-full"
        value={form.product_type}
        onChange={e => updateProduct(e.target.value)}
      >
        <option value="SMALL_BOX">Small Box</option>
        <option value="MEDIUM_BOX">Medium Box</option>
        <option value="LARGE_BOX">Large Box</option>
      </select>

      <label className="label">Quantity</label>
      <input
        className="input-full"
        type="number"
        min="1"
        value={form.quantity}
        onChange={e => updateQuantity(Number(e.target.value))}
      />

      <p className="outlined-text">
        <b>Total:</b> ${form.total_amount}
      </p>

      {error && <div className="error">{error}</div>}

      <div className="button-group">
        <button onClick={back}>Back</button>
        <button onClick={handleNext}>Next</button>
      </div>
    </div>
  );
}
