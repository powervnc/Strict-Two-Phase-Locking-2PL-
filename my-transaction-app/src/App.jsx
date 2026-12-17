import { Routes, Route } from "react-router-dom";
import Dashboard from "./components/Dashboard.jsx";
import AddPage from "./components/AddPage.jsx";
import AddOrderPage from "./components/AddOrderPage.jsx"
import ChangeAddressOrderPage from "./components/ChangeAddressOrderPage.jsx";
import UpdateOrderPaymentPage from "./components/Up.jsx";


export default function App() {
  return (
    <Routes>
      <Route 
        path="/" 
        element={<Dashboard />} 
      />
      <Route 
        path="/add-customer"
        element={<AddPage />}
      />
      {/* <Route path="/add-order/:customerId/:addressId" element={<AddOrderPage />} /> */}
      <Route 
        path="/add-order/:customerId" 
        element={<AddOrderPage />} />
      <Route
        path="/update-address/:addressId"
        element={<ChangeAddressOrderPage />}
      />
      <Route 
        path="/update-order/:orderId" 
        element={<UpdateOrderPaymentPage />}
      />

      
    </Routes>
  );
}

