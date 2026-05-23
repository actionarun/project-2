


function ClientForm({
  client,
  setClient,
}) {

  const handleChange = (e) => {
    setClient({
      ...client,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="grid md:grid-cols-2 gap-4 mb-6">

      <input
        type="text"
        name="name"
        placeholder="Client Name"
        value={client.name}
        onChange={handleChange}
        className="border p-3 rounded"
      />

      <input
        type="text"
        name="invoiceNumber"
        placeholder="Invoice Number"
        value={client.invoiceNumber}
        onChange={handleChange}
        className="border p-3 rounded"
      />

      <textarea
        name="address"
        placeholder="Client Address"
        value={client.address}
        onChange={handleChange}
        className="border p-3 rounded"
      />

      <input
        type="date"
        name="date"
        value={client.date}
        onChange={handleChange}
        className="border p-3 rounded"
      />

    </div>
  );
}

export default ClientForm;