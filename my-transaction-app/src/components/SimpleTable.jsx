

export default function SimpleTable({
  data,
  title,
  type,
  onCancelOrder,
  onChangeAddressOrder,
  onUpdateOrderPayment,
}) {
  if (!data.length) return <p style={{ fontStyle: "italic" }}>No {title}</p>;

  let cols;
  switch (type) {
    case "addresses":
      cols = ["country", "city", "street", "postal_code"];
      break;
    case "orders":
      cols = ["product_type", "unit_price", "quantity", "total_amount", "created_at", "status"];
      break;
    case "payments":
      cols = ["order_id", "method", "amount", "created_at"];
      break;
    default:
      cols = Object.keys(data[0]).filter(k => k !== "id");
  }

  cols = cols.filter(c => c in data[0]);

  return (
    <table
      style={{
        width: "100%",
        borderCollapse: "collapse",
        marginBottom: "10px",
        fontFamily: "Arial, sans-serif",
        maxWidth: "100%",
        margin: "0 auto",
      }}
    >
      <thead>
        <tr>
          {cols.map(k => (
            <th
              key={k}
              style={{
                border: "1px solid #0d0d0d",
                padding: "8px",
                backgroundColor: "#e9ebeb",
                textAlign: "left",
                color: "black",
              }}
            >
              {k.charAt(0).toUpperCase() + k.slice(1).replace(/_/g, " ")}
            </th>
          ))}

          {(type === "orders" || type === "addresses") && (
            <th
              style={{
                border: "1px solid #0d0d0d",
                padding: "8px",
                backgroundColor: "#e9ebeb",
                textAlign: "left",
                color: "black",
              }}
            >
              Action
            </th>
          )}
        </tr>
      </thead>

      <tbody>
        {data.map((row, i) => (
          <tr
            key={i}
            style={{ backgroundColor: i % 2 === 0 ? "#1976d2" : "#949494" }}
          >
            {cols.map((k, j) => (
              <td
                key={j}
                style={{
                  border: "1px solid #001296",
                  padding: "8px",
                  color: "#fff",
                }}
              >
                {row[k]}
              </td>
            ))}

            {type === "orders" && (
              <td style={{ border: "1px solid #1976d2", padding: "8px" }}>
                {row.status !== "canceled" ? (
                  <>
                    <button
                      onClick={() =>
                        onUpdateOrderPayment && onUpdateOrderPayment(row)
                      }
                      style={{
                        padding: "8px",
                        width: "90%",
                        background: "#0d47a1",
                        color: "white",
                        border: "none",
                        borderRadius: 4,
                        cursor: "pointer",
                        marginBottom: "6px",
                      }}
                    >
                      Update
                    </button>

                    <button
                      onClick={() => onCancelOrder && onCancelOrder(row.id)}
                      style={{
                        padding: "8px",
                        width: "90%",
                        background: "red",
                        color: "white",
                        border: "none",
                        borderRadius: 4,
                        cursor: "pointer",
                      }}
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <span style={{ color: "#ccc" }}>—</span>
                )}
              </td>
            )}

            {type === "addresses" && (
              <td style={{ border: "1px solid #1976d2", padding: "8px" }}>
                <button
                  onClick={() =>
                    onChangeAddressOrder && onChangeAddressOrder(row)
                  }
                  style={{
                    padding: "10px 8px",
                    width: "90%",
                    background: "#0d47a1",
                    color: "white",
                    border: "none",
                    borderRadius: 4,
                    cursor: "pointer",
                  }}
                >
                  Change & Order
                </button>
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
