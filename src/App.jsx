import { useRef, useState } from "react";

import Header from "./components/Header";
import ClientForm from "./components/ClientForm";
import InvoiceTable from "./components/InvoiceTable";
import Totals from "./components/Totals";
import PDFButton from "./components/PDFButton";

 function App() {

  const invoiceRef = useRef();

  const [client, setClient] = useState({
    name: "",
    address: "",
    invoiceNumber: "",
    date: "",
  });

  const [items, setItems] = useState([
    {
      description: "",
      quantity: 1,
      rate: 0,
    },
  ]);

  const taxRate = 18;

  const subtotal = items.reduce(
    (acc, item) =>
      acc + item.quantity * item.rate,
    0
  );

  const tax =
    (subtotal * taxRate) / 100;

  const total = subtotal + tax;

  return (
    <div className="min-h-screen bg-gray-100 p-5">

      <div className="max-w-5xl mx-auto bg-white p-6 rounded-lg">

        <div ref={invoiceRef}>

          <Header />

          <ClientForm
            client={client}
            setClient={setClient}
          />

          <InvoiceTable
            items={items}
            setItems={setItems}
          />

          <Totals
            subtotal={subtotal}
            tax={tax}
            total={total}
            taxRate={taxRate}
          />

        </div>

        <PDFButton invoiceRef={invoiceRef} />

      </div>

    </div>
  );
}
export default App;