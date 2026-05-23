 function Totals({
  subtotal,
  tax,
  total,
  taxRate,
}) {

  return (
    <div className="mt-8 flex justify-end">

      <div className="w-full md:w-1/3">

        <div className="flex justify-between py-2">
          <span>Subtotal:</span>
          <span>₹{subtotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between py-2">
          <span>Tax ({taxRate}%):</span>
          <span>₹{tax.toFixed(2)}</span>
        </div>

        <div className="flex justify-between py-2 text-xl font-bold">
          <span>Total:</span>
          <span>₹{total.toFixed(2)}</span>
        </div>

      </div>

    </div>
  );
}
export default Totals;