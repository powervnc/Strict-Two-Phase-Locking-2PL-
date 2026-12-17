// import { useNavigate, useParams } from "react-router-dom";
// import { runTransaction } from "../api.js";
// import { v4 as uuidv4 } from "uuid";
// import OrderStep from "./steps/OrderStep.jsx";
// import PaymentStep from "./steps/PaymentStep.jsx";
// import { useState } from "react";

// export default function AddOrderPage() {
//   const { customerId } = useParams();
//   const navigate = useNavigate();
//   const [step, setStep] = useState(0);

//   const [form, setForm] = useState({
//     product_type: "",
//     quantity: 1,
//     unit_price: 0,
//     total_amount: 0,
//     payment_method: "CASH",
//   });

//   const updateForm = (updates) => setForm(prev => ({ ...prev, ...updates }));
//   const next = () => setStep(prev => prev + 1);
//   const back = () => setStep(prev => prev - 1);

//   const handleAddOrder = async () => {
//     const orderId = uuidv4();
//     const transactionId = uuidv4();
//     const logId = uuidv4();
//     const paymentId = uuidv4();
//     const payload = {
//       customerId: customerId,
//       logId: logId,
//       paymentId: paymentId,

//       order: {
//         id: orderId,
//         customer_id: customerId,
//         product_type: form.product_type,
//         quantity: parseInt(form.quantity),
//         unit_price: parseFloat(form.unit_price),
//         total_amount: parseFloat(form.total_amount),
//         status: "active"
//       },
//       bank_transaction: {
//         id: transactionId,
//         order_id: orderId,
//         amount: parseFloat(form.total_amount),
//         method: form.payment_method
//       },
//       adminId: "admin1"
//     };

//     try {
//       const res = await runTransaction(2, payload); 
//       if (res?.status === "COMMIT") {
//         navigate("/dashboard"); 
//       } else {
//         alert(`Transaction failed: ${res?.message || "Unknown error"}`);
//       }
//     } catch (err) {
//       console.error(err);
//       alert(`Transaction failed: ${err.message || "Unknown error"}`);
//     }
//   };

//   const steps = [
//     <OrderStep key="order" form={form} updateForm={updateForm} next={next} back={back} />,
//     <PaymentStep key="payment" form={form} updateForm={updateForm} back={back} submit={handleAddOrder} />
//   ];

//   return (
//     <div style={{ padding: 20, maxWidth: 500, margin: "0 auto" }}>
//       <h1>Add Order for Customer {customerId}</h1>
//       {steps[step]}
//     </div>
//   );
// }


import { useNavigate, useParams, useLocation } from "react-router-dom";
import { runTransaction } from "../api.js";
import { v4 as uuidv4 } from "uuid";
import OrderStep from "./steps/OrderStep.jsx";
import PaymentStep from "./steps/PaymentStep.jsx";
import { useState } from "react";

export default function AddOrderPage() {
  const { customerId } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();

  
   const addressId = state?.addressId;
   console.log(addressId);

  const [step, setStep] = useState(0);

  const [form, setForm] = useState({
    product_type: "SMALL_BOX",
    quantity: 1,
    unit_price: 10,
    total_amount: 10,
    payment_method: "CASH",
  });

  const updateForm = (updates) =>
    setForm(prev => ({ ...prev, ...updates }));

  const next = () => setStep(s => Math.min(s + 1, 1));
  const back = () => setStep(s => Math.max(s - 1, 0)); // ✅ FIXED

  const handleAddOrder = async () => {
    const orderId = uuidv4();
    const bankTxId = uuidv4();
    const logId = uuidv4();

    console.log(addressId)
    const payload = {
      logId : logId,
      customerId : customerId,
      orderId: orderId,
      adminId: "admin1",
      order: {
        id: orderId,
        customer_id: customerId,
        address_id: addressId, 
        product_type: form.product_type,
        quantity: Number(form.quantity),
        unit_price: Number(form.unit_price),
        total_amount: Number(form.total_amount),
        status: "active"
      },
      bank_transaction: {
        id: bankTxId,
        order_id: orderId,
        amount: Number(form.total_amount),
        method: form.payment_method
      },
    };

    try {
      const res = await runTransaction(2, payload);
      if (res?.status === "COMMIT") {
        navigate("/");
      } else {
        alert("Transaction failed");
      }
    } catch (err) {
      console.error(err);
      alert("Transaction failed");
    }
  };

  return (
    <div style={{ padding: 20, maxWidth: 500, margin: "0 auto" }}>
      <h1>Add Order</h1>

      {step === 0 && (
        <OrderStep
          form={form}
          updateForm={updateForm}
          next={next}
        />
      )}

      {step === 1 && (
        <PaymentStep
          form={form}
          updateForm={updateForm}
          back={back}
          submit={handleAddOrder}
        />
      )}
    </div>
  );
}
