import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { CartContext } from "../context/CartContext";
import { OrderContext } from "../context/OrderContext";
function Payment() {
  const navigate = useNavigate();

  const { cart, clearCart } = useContext(CartContext);

  const { addOrder } = useContext(OrderContext);
  const [paymentMethod, setPaymentMethod] = useState("upi");

  const [upiId, setUpiId] = useState("");

  const [card, setCard] = useState({
    number: "",
    name: "",
    expiry: "",
    cvv: "",
  });

  const handleCardChange = (e) => {
    const { name, value } = e.target;

    setCard({
      ...card,
      [name]: value,
    });
  };

  const handlePayment = (e) => {
    e.preventDefault();

    // =========================
    // UPI PAYMENT
    // =========================
    if (paymentMethod === "upi") {
      if (!upiId.trim()) {
        toast.error("Please enter UPI ID");
        return;
      }

      toast.success("UPI Payment Successful 🎉");
    }

    // =========================
    // CARD PAYMENT
    // =========================
    if (paymentMethod === "card") {
      if (
        !card.number.trim() ||
        !card.name.trim() ||
        !card.expiry.trim() ||
        !card.cvv.trim()
      ) {
        toast.error("Please fill all card details");
        return;
      }

      toast.success("Card Payment Successful 🎉");
    }

    // =========================
    // COD
    // =========================
    if (paymentMethod === "cod") {
      toast.success("Order placed with Cash on Delivery 🎉");
    }

    // Go to Order Success page
    setTimeout(() => {
      navigate("/order-success");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-6">

      <div className="max-w-4xl mx-auto">

        {/* =========================
            HEADING
        ========================== */}

        <h1 className="text-5xl font-bold text-gray-900 text-center">
          Payment
        </h1>

        <p className="text-gray-500 text-center mt-3 mb-10">
          Choose your preferred payment method
        </p>


        {/* =========================
            PAYMENT CARD
        ========================== */}

        <div className="bg-white rounded-2xl shadow-lg p-8">

          <h2 className="text-2xl font-bold mb-6">
            Select Payment Method
          </h2>


          {/* =========================
              PAYMENT OPTIONS
          ========================== */}

          <div className="grid md:grid-cols-3 gap-5">

            {/* UPI */}

            <button
              type="button"
              onClick={() => setPaymentMethod("upi")}
              className={`border-2 rounded-xl p-6 text-left transition ${
                paymentMethod === "upi"
                  ? "border-blue-600 bg-blue-50"
                  : "border-gray-200 hover:border-blue-300"
              }`}
            >
              <h3 className="text-xl font-bold">
                UPI
              </h3>

              <p className="text-gray-500 mt-2">
                Google Pay, PhonePe, Paytm
              </p>
            </button>


            {/* CARD */}

            <button
              type="button"
              onClick={() => setPaymentMethod("card")}
              className={`border-2 rounded-xl p-6 text-left transition ${
                paymentMethod === "card"
                  ? "border-blue-600 bg-blue-50"
                  : "border-gray-200 hover:border-blue-300"
              }`}
            >
              <h3 className="text-xl font-bold">
                Card
              </h3>

              <p className="text-gray-500 mt-2">
                Credit / Debit Card
              </p>
            </button>


            {/* COD */}

            <button
              type="button"
              onClick={() => setPaymentMethod("cod")}
              className={`border-2 rounded-xl p-6 text-left transition ${
                paymentMethod === "cod"
                  ? "border-blue-600 bg-blue-50"
                  : "border-gray-200 hover:border-blue-300"
              }`}
            >
              <h3 className="text-xl font-bold">
                COD
              </h3>

              <p className="text-gray-500 mt-2">
                Cash on Delivery
              </p>
            </button>

          </div>


          {/* =========================
              UPI FORM
          ========================== */}

          {paymentMethod === "upi" && (
            <div className="mt-8">

              <h2 className="text-2xl font-bold mb-5">
                UPI Payment
              </h2>

              <label className="block font-semibold text-gray-700 mb-2">
                UPI ID
              </label>
              <input
                type="text"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                placeholder="example@upi"
                className="w-full border border-gray-300 rounded-xl px-4 py-4 outline-none focus:ring-2 focus:ring-blue-500"
              />

              <p className="text-sm text-gray-500 mt-2">
                Example: nitesh@upi
              </p>

            </div>
          )}


          {/* =========================
              CARD FORM
          ========================== */}

          {paymentMethod === "card" && (
            <div className="mt-8">

              <h2 className="text-2xl font-bold mb-5">
                Card Details
              </h2>


              {/* Card Number */}

              <div className="mb-5">

                <label className="block font-semibold text-gray-700 mb-2">
                  Card Number
                </label>

                <input
                  type="text"
                  name="number"
                  value={card.number}
                  onChange={handleCardChange}
                  placeholder="1234 5678 9012 3456"
                  maxLength="19"
                  className="w-full border border-gray-300 rounded-xl px-4 py-4 outline-none focus:ring-2 focus:ring-blue-500"
                />

              </div>


              {/* Card Holder */}

              <div className="mb-5">

                <label className="block font-semibold text-gray-700 mb-2">
                  Card Holder Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={card.name}
                  onChange={handleCardChange}
                  placeholder="Enter card holder name"
                  className="w-full border border-gray-300 rounded-xl px-4 py-4 outline-none focus:ring-2 focus:ring-blue-500"
                />

              </div>


              {/* Expiry + CVV */}

              <div className="grid md:grid-cols-2 gap-5">

                <div>

                  <label className="block font-semibold text-gray-700 mb-2">
                    Expiry Date
                  </label>

                  <input
                    type="text"
                    name="expiry"
                    value={card.expiry}
                    onChange={handleCardChange}
                    placeholder="MM/YY"
                    maxLength="5"
                    className="w-full border border-gray-300 rounded-xl px-4 py-4 outline-none focus:ring-2 focus:ring-blue-500"
                  />

                </div>


                <div>

                  <label className="block font-semibold text-gray-700 mb-2">
                    CVV
                  </label>

                  <input
                    type="password"
                    name="cvv"
                    value={card.cvv}
                    onChange={handleCardChange}
                    placeholder="123"
                    maxLength="3"
                    className="w-full border border-gray-300 rounded-xl px-4 py-4 outline-none focus:ring-2 focus:ring-blue-500"
                  />

                </div>

              </div>

            </div>
          )}


          {/* =========================
              COD SECTION
          ========================== */}

          {paymentMethod === "cod" && (
            <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-xl p-6">

              <h2 className="text-2xl font-bold text-gray-900">
                Cash on Delivery
              </h2>

              <p className="text-gray-600 mt-3">
                You can pay in cash when your order is delivered
                to your address.
              </p>

              <p className="text-green-600 font-semibold mt-4">
                No payment required now.
              </p>

            </div>
          )}


          {/* =========================
              PAY / PLACE ORDER BUTTON
          ========================== */}

          <button
            onClick={handlePayment}
            className="w-full mt-8 bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-bold text-lg transition"
          >
            {paymentMethod === "cod"
              ? "Place Order"
              : "Pay Now"}
          </button>

        </div>

      </div>

    </div>
  );
}

export default Payment;