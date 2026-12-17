import { useNavigate, useLocation, useParams } from "react-router-dom";
import { useState } from "react";
import { runTransaction } from "../api";
import { v4 as uuidv4 } from "uuid";
import OrderStep from "./steps/OrderStep";
import PaymentStep from "./steps/PaymentStep";

export default function UpdateOrderPaymentPage() {
  const { orderId } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();

  const { customerId, paymentId, order } = state;
  
  console.log("PAYMENT ID:" + paymentId);
  const [step, setStep] = useState(0);

  const [form, setForm] = useState({
    product_type: order.product_type,
    quantity: order.quantity,
    unit_price: order.unit_price,
    total_amount: order.total_amount,
    payment_method: "Cash"
  });

  const updateForm = (u) => setForm(p => ({ ...p, ...u }));
  const next = () => setStep(s => s + 1);
  const back = () => setStep(s => s - 1);

  const handleSubmit = async () => {
    const logId = uuidv4();

    const payload = {
      customerId,
      orderId,
      paymentId,
      logId,
      order: {
        id: orderId,
        product_type: form.product_type,
        quantity: Number(form.quantity),
        unit_price: Number(form.unit_price),
        total_amount: Number(form.total_amount)
      },
      bank_transaction: {
        id: paymentId,
        method: form.payment_method,
        amount: Number(form.total_amount)
      },
      adminId: "admin1"
    };

    const res = await runTransaction(3, payload);
    if (res?.status === "COMMIT") {
      navigate("/", { replace: true });
    } else {
      alert("Transaction failed");
    }
  };

  const steps = [
    <OrderStep
      key="order"
      form={form}
      updateForm={updateForm}
      next={next}
    />,
    <PaymentStep
      key="payment"
      form={form}
      updateForm={updateForm}
      back={back}
      submit={handleSubmit}
    />
  ];

  return (
    <div style={{ padding: 20, maxWidth: 500, margin: "0 auto" }}>
      <h1>Update Order & Payment</h1>
      {steps[step]}
    </div>
  );
}
