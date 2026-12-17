import { useState } from "react";
import CustomerStep from "./steps/CustomerStep";
import AddressStep from "./steps/AdressStep";
import OrderStep from "./steps/OrderStep";
import PaymentStep from "./steps/PaymentStep";
import "./CustomerWizard.css";

export default function CustomerWizard({ onAddCustomer }) {
  const [step, setStep] = useState(1);

  const [form, setForm] = useState({
    name: "",
    email: "",

    street: "",
    city: "",
    postal_code: "",
    country: "",

    product_type: "SMALL_BOX",
    quantity: 1,
    unit_price: 10,
    total_amount: 10,
    payment_method: "CASH"
  });

  const updateForm = (patch) =>
    setForm(prev => ({ ...prev, ...patch }));
  console.log(form)
  const next = () => setStep(s => s + 1);
  const back = () => setStep(s => s - 1);

  const submit = () => onAddCustomer(form);

  return (
    <div className="customer-wizard">
      {step === 1 && <CustomerStep form={form} updateForm={updateForm} next={next} />}
      {step === 2 && <AddressStep form={form} updateForm={updateForm} next={next} back={back} />}
      {step === 3 && <OrderStep form={form} updateForm={updateForm} next={next} back={back} />}
      {step === 4 && <PaymentStep form={form} back={back} updateForm={updateForm} submit={submit}  />}
    </div>
  );
}
