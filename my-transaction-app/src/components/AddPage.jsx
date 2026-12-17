import CustomerWizard from "./CustomerWizard.jsx";
import { useNavigate } from "react-router-dom";
import { runTransaction } from "../api.js";
import { v4 as uuidv4 } from "uuid";

export default function AddPage() {
  const navigate = useNavigate();

  const handleAddCustomer = async (form) => {
    const customerId = uuidv4();
    const addressId = uuidv4();
    const orderId = uuidv4();
    const transactionId = uuidv4();

    const payload = {
      customerId,
      customer: { id: customerId, name: form.name, email: form.email },
      address: {
        id: addressId,
        customer_id: customerId,
        street: form.street,
        city: form.city,
        zip: form.zip,
        country: form.country,
        postal_code : form.postal_code
      },
      order: {
        id: orderId,
        customer_id: customerId,
        address_id: addressId,
        product_type: form.product_type,        
        quantity: parseInt(form.quantity),
        unit_price: parseFloat(form.unit_price),
        total_amount: parseFloat(form.total_amount),
        status: "active"
      },
      bank_transaction: {
        id: transactionId,
        order_id: orderId,
        amount: parseFloat(form.total_amount),
        method: form.payment_method,
      },
      adminId: "admin1"
    };

    try {
      const res = await runTransaction(1, payload);

      if (res?.status === "COMMIT") {
        navigate("/");
      } else {
        alert(`Transaction failed: ${res?.message || "Unknown error"}`);
      }
    } catch (err) {
      console.error(err);
      alert(`Transaction failed: ${err.message || "Unknown error"}`);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Add New Customer</h1>
      <CustomerWizard onAddCustomer={handleAddCustomer} />
    </div>
  );
}
