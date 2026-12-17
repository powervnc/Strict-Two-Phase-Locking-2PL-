export default function PaymentStep({ form, updateForm, back, submit }) {
  return (
    <div className="box">
      <h3>Payment</h3>

      <label className="label">Payment Method</label>
      <select
        className="input-full"
        value={form.payment_method}
        onChange={e => updateForm({ payment_method: e.target.value })}
      >
        <option value="CASH">Cash</option>
        <option value="CARD">Card</option>
        <option value="BANK_TRANSFER">Bank Transfer</option>
      </select>

      <p><strong>Amount:</strong> ${form.total_amount}</p>

      <div className="button-group">
        <button onClick={back}>Back</button>
        <button onClick={submit}>FINISH</button>
      </div>
    </div>
  );
}
