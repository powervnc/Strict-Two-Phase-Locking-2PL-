import { useNavigate, useLocation, useParams } from "react-router-dom";
import { runTransaction } from "../api.js";
import { v4 as uuidv4 } from "uuid";
import AddressStep from "./steps/AdressStep.jsx";
import OrderStep from "./steps/OrderStep.jsx";
import PaymentStep from "./steps/PaymentStep.jsx";
import { useState } from "react";

export default function ChangeAddressOrderPage() {
  const { addressId: currentAddressId } = useParams();

  console.log("Current address: " + currentAddressId)
  const { state } = useLocation();
  const navigate = useNavigate();

  const customerId = state?.selectedCustomer.id;

  const [step, setStep] = useState(0);

  
  const [form, setForm] = useState({
    street: "",
    city: "",
    postal_code: "",
    country: "",
    product_type: "SMALL_BOX",
    quantity: 1,
    unit_price: 10,
    total_amount: 10,
    payment_method: "CASH",
  });

  const updateForm = (updates) => setForm(prev => ({ ...prev, ...updates }));
  const next = () => setStep(s => Math.min(s + 1, 2));
  const back = () => setStep(s => Math.max(s - 1, 0));

  const handleSubmit = async () => {
    const orderId = uuidv4();
    const bankTxId = uuidv4();
    const logId = uuidv4();

    const addressData = {
      // id: currentAddressId,
      street: form.street,
      city: form.city,
      postal_code: form.postal_code,
      country: form.country
    };

    const orderData = {
      id: orderId,
      customer_id: customerId,
      address_id: currentAddressId,
      product_type: form.product_type,
      quantity: Number(form.quantity),
      unit_price: Number(form.unit_price),
      total_amount: Number(form.total_amount),
      status: "active",
    };

    const paymentData = {
      id: bankTxId,
      order_id: orderId,
      amount: Number(form.total_amount),
      method: form.payment_method,
    };

    const payload = {
      customerId,
      logId,
      orderId,
      addressId: currentAddressId,
      order: orderData,
      address: addressData,
      bank_transaction: paymentData,
      adminId: "admin1",
    };
    console.log("PAYLOAD: "+ payload.addressId);

    try {
      const res = await runTransaction(5, payload);
      if (res?.status === "COMMIT") {
        navigate("/", { replace: true });
      } else {
        alert("Transaction failed");
      }
    } catch (err) {
      console.error(err);
      alert("Transaction failed");
    }
  };

  const steps = [
    <AddressStep key="address" form={form} updateForm={updateForm} next={next} />,
    <OrderStep key="order" form={form} updateForm={updateForm} next={next} back={back} />,
    <PaymentStep key="payment" form={form} updateForm={updateForm} back={back} submit={handleSubmit} />,
  ];

  return (
    <div style={{ padding: 20, maxWidth: 500, margin: "0 auto" }}>
      <h1>Change Address & Place New Order</h1>
      {steps[step]}
    </div>
  );
}
