import jsPDF from "jspdf";
import html2canvas from "html2canvas";

 function PDFButton({
  invoiceRef,
}) {

  const downloadPDF = async () => {

    const input = invoiceRef.current;

    const canvas =
      await html2canvas(input, {
        logging: false,
      });

    const imgData =
      canvas.toDataURL("image/png");

    const pdf = new jsPDF();

    const imgWidth = 190;

    const imgHeight =
      (canvas.height * imgWidth) /
      canvas.width;

    pdf.addImage(
      imgData,
      "PNG",
      10,
      10,
      imgWidth,
      imgHeight
    );

    pdf.save("invoice.pdf");
  };

  return (
    <div className="text-center mt-6">

      <button
        onClick={downloadPDF}
        className="bg-green-600 text-white px-6 py-3 rounded"
      >
        Download PDF
      </button>

    </div>
  );
}

export default PDFButton;