export default function CustomerTable({ customers, selectedCustomer, onSelectCustomer, onAddOrder }) {
  return (
    <table
      style={{
        width: "100%",
        borderCollapse: "collapse",
        fontFamily: "Arial, sans-serif",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        borderRadius: "8px",
        overflow: "hidden"
      }}
    >
      <thead style={{ backgroundColor: "#1976d2", color: "#fff" }}>
        <tr>
          <th style={{ padding: "12px", textAlign: "left" }}>ID</th>
          <th style={{ padding: "12px", textAlign: "left" }}>Name</th>
          <th style={{ padding: "12px", textAlign: "left" }}>Email</th>
          <th style={{ padding: "12px", textAlign: "left" }}>Action</th>
        </tr>
      </thead>
      <tbody>
        {customers.map((c, index) => {
          const isSelected = selectedCustomer?.id === c.id;
          const bgColor = isSelected
            ? "#e3f2fd"
            : index % 2 === 0
            ? "#fafafa"
            : "#fff";

          return (
            <tr
              key={c.id}
              onClick={() => onSelectCustomer(c)}
              style={{
                backgroundColor: bgColor,
                cursor: "pointer",
                transition: "background-color 0.2s"
              }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = isSelected ? "#d0e6fb" : "#f1f5f9")}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = bgColor)}
            >
              <td style={{ padding: "12px", color: "#0d1b2a" }}>{c.id}</td>
              <td style={{ padding: "12px", color: "#0d1b2a" }}>{c.name}</td>
              <td style={{ padding: "12px", color: "#0d1b2a" }}>{c.email}</td>
              <td style={{ padding: "12px" }}>
                <button
                  style={{
                    padding: "6px 12px",
                    background: "#1976d2",
                    color: "white",
                    border: "none",
                    borderRadius: 4,
                    cursor: "pointer"
                  }}
                  onClick={(e) => {
                    e.stopPropagation(); 
                    onAddOrder && onAddOrder(c);
                  }}
                >
                  Add Order
                </button>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
