 function InvoiceTable({
  items,
  setItems,
}) {

  const handleItemChange = (
    index,
    field,
    value
  ) => {

    const updatedItems = [...items];

    updatedItems[index][field] =
      field === "description"
        ? value
        : Number(value);

    setItems(updatedItems);
  };

  const addItem = () => {
    setItems([
      ...items,
      {
        description: "",
        quantity: 1,
        rate: 0,
      },
    ]);
  };

  const deleteItem = (index) => {

    const filtered =
      items.filter((_, i) =>
        i !== index
      );

    setItems(filtered);
  };

  return (
    <>

      <table className="w-full border">

        <thead className="bg-gray-200">

          <tr>
            <th className="border p-3">
              Description
            </th>

            <th className="border p-3">
              Qty
            </th>

            <th className="border p-3">
              Rate
            </th>

            <th className="border p-3">
              Amount
            </th>

            <th className="border p-3">
              Action
            </th>
          </tr>

        </thead>

        <tbody>

          {items.map((item, index) => (

            <tr key={index}>

              <td className="border p-2">

                <input
                  type="text"
                  value={item.description}
                  onChange={(e) =>
                    handleItemChange(
                      index,
                      "description",
                      e.target.value
                    )
                  }
                  className="w-full border p-2 rounded"
                />

              </td>

              <td className="border p-2">

                <input
                  type="number"
                  value={item.quantity}
                  onChange={(e) =>
                    handleItemChange(
                      index,
                      "quantity",
                      e.target.value
                    )
                  }
                  className="w-full border p-2 rounded"
                />

              </td>

              <td className="border p-2">

                <input
                  type="number"
                  value={item.rate}
                  onChange={(e) =>
                    handleItemChange(
                      index,
                      "rate",
                      e.target.value
                    )
                  }
                  className="w-full border p-2 rounded"
                />

              </td>

              <td className="border p-2 text-center">
                ₹{item.quantity * item.rate}
              </td>

              <td className="border p-2 text-center">

                <button
                  onClick={() =>
                    deleteItem(index)
                  }
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

      <button
        onClick={addItem}
        className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
      >
        Add Item
      </button>

    </>
  );
}
export default InvoiceTable;