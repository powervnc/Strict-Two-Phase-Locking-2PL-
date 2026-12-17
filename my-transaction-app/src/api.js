export async function runTransaction(useCaseId, payload = {}) {
  try {
    const res = await fetch(`/api/transactions/run/${useCaseId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await res.json(); 
    console.log(data);
    return data;
  } catch (err) {
    console.error(err);
    return null;
  }
}
