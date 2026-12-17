import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { runTransaction } from "../api.js";
import CustomerTable from "../components/CustomerTable.jsx";
import SimpleTable from "../components/SimpleTable.jsx";
import StatusBar from "../components/StatusBar.jsx";
import { v4 as uuidv4 } from "uuid";

export default function Dashboard() {
  const [customers, setCustomers] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [orders, setOrders] = useState([]);
  const [payments, setPayments] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  

  const navigate = useNavigate();

  async function loadAllData() {
    const data = await runTransaction(0);
    setCustomers(data.updatedTables.customers || []);
    setAddresses(data.updatedTables.addresses || []);
    setOrders(data.updatedTables.orders || []);
    setPayments(data.updatedTables.bank_transactions || []);
  }

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const data = await runTransaction(0);
        if (!alive) return;
        setCustomers(data.updatedTables.customers || []);
        setAddresses(data.updatedTables.addresses || []);
        setOrders(data.updatedTables.orders || []);
        setPayments(data.updatedTables.bank_transactions || []);
      } catch (e) {
        console.error(e);
      }
    })();

    return () => { alive = false; };
  }, []);

  const filteredAddresses = addresses.filter(a => a.customer_id === selectedCustomer?.id);
  const filteredOrders = orders.filter(o => o.customer_id === selectedCustomer?.id);
  const filteredPayments = payments.filter(p => filteredOrders.some(o => o.id === p.order_id));

  return (
    <div style={{ padding: 10, fontFamily: "Arial", width: "1400px", margin: "0 auto" }}>
      <h1>Transactional Dashboard</h1>
      {/* <StatusBar status={status} /> */}

      <button
        style={{ marginBottom: 20 }}
        onClick={() => navigate("/add-customer")}
      >
        Add Customer
      </button>

      <CustomerTable
        customers={customers}
        selectedCustomer={selectedCustomer}
        onSelectCustomer={setSelectedCustomer}
        onAddOrder={(customer) => {
          const customerAddresses = addresses.filter(a => a.customer_id === customer.id);
          navigate(`/add-order/${customer.id}`, { state: { addressId: customerAddresses[0].id } });
        }}
      />

      {selectedCustomer && (
        <>
          <h3>Addresses</h3>
          <SimpleTable data={filteredAddresses} title="Personal Address" type="addresses" 
            onChangeAddressOrder={(address) => {
                navigate(`/update-address/${address.id}`,
                    { 
                        state: { selectedCustomer } 
                    }
                );
        }}/>

          <h3>Orders</h3>
          <SimpleTable
            data={filteredOrders}
            title="The Orders of the Client"
            type="orders"
            onCancelOrder={async (order_id) => {
              const payment = payments.find(p => p.order_id === order_id);
              const paymentId = payment?.id;
              const logId = uuidv4();
              const payload = {
                customerId: selectedCustomer.id,
                orderId: order_id,
                logId: logId,
                order: { status: "canceled" },
                adminId: "admin1",
                paymentId
              };
              await runTransaction(4, payload);
              loadAllData();
            }}
             onUpdateOrderPayment={(order) => {
                    const payment = payments.find(p => p.order_id === order.id);
                    navigate(`/update-order/${order.id}`, {
                        state: {
                            customerId: selectedCustomer.id,
                            paymentId: payment?.id,
                            order
                        }
                    });
                 }}
          />

          <h3>Payments</h3>
          <SimpleTable data={filteredPayments} title="Payments of the Client" type="payments" />
        </>
      )}
    </div>
  );
}
