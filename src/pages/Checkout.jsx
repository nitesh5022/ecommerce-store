import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

function Checkout() {
  const navigate = useNavigate();

  const [address, setAddress] = useState({
    name: "",
    mobile: "",
    address: "",
    city: "",
    pincode: "",
    state: "",
    payment: "",
  });

  // =========================
  // Handle Input Change
  // =========================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setAddress((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =========================
  // Handle Submit
  // =========================

  const handleSubmit = (e) => {
    e.preventDefault();

    // Name
    if (!address.name.trim()) {
      toast.error("Please enter your name");
      return;
    }

    // Mobile
    if (!address.mobile.trim()) {
      toast.error("Please enter your mobile number");
      return;
    }

    if (!/^[0-9]{10}$/.test(address.mobile)) {
      toast.error("Please enter a valid 10 digit mobile number");
      return;
    }

    // Address
    if (!address.address.trim()) {
      toast.error("Please enter your address");
      return;
    }

    // City
    if (!address.city.trim()) {
      toast.error("Please enter your city");
      return;
    }

    // Pincode
    if (!address.pincode.trim()) {
      toast.error("Please enter your pincode");
      return;
    }

    if (!/^[0-9]{6}$/.test(address.pincode)) {
      toast.error("Please enter a valid 6 digit pincode");
      return;
    }

    // State
    if (!address.state) {
      toast.error("Please select your state");
      return;
    }

    // Payment
    if (!address.payment) {
      toast.error("Please select a payment method");
      return;
    }

    // =========================
    // Address Saved
    // =========================

    console.log("Delivery Address:", address);

    toast.success("Address Saved Successfully! 🎉");

    // =========================
    // Go To Payment Page
    // =========================

    setTimeout(() => {
      navigate("/payment", {
        state: {
          address,
        },
      });
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-6">

      <div className="max-w-5xl mx-auto">

        {/* =========================
            PAGE HEADING
        ========================== */}

        <div className="text-center mb-10">

          <h1 className="text-5xl font-bold text-gray-900">
            Checkout
          </h1>

          <p className="text-gray-500 text-lg mt-3">
            Complete your order
          </p>

        </div>


        {/* =========================
            MAIN FORM
        ========================== */}

        <div className="bg-white rounded-2xl shadow-lg p-8">

          <form
            onSubmit={handleSubmit}
            className="space-y-8"
          >

            {/* =========================
                DELIVERY ADDRESS
            ========================== */}

            <div>

              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Delivery Address
              </h2>


              {/* Full Name */}

              <div className="mb-6">

                <label className="block font-semibold text-gray-700 mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={address.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full border border-gray-300 rounded-xl px-4 py-4 outline-none focus:ring-2 focus:ring-blue-500"
                />

              </div>


              {/* Mobile */}

              <div className="mb-6">

                <label className="block font-semibold text-gray-700 mb-2">
                  Mobile Number
                </label>

                <input
                  type="tel"
                  name="mobile"
                  value={address.mobile}
                  onChange={handleChange}
                  placeholder="Enter 10 digit mobile number"
                  maxLength="10"
                  className="w-full border border-gray-300 rounded-xl px-4 py-4 outline-none focus:ring-2 focus:ring-blue-500"
                />

              </div>


              {/* Address */}

              <div className="mb-6">

                <label className="block font-semibold text-gray-700 mb-2">
                  Address
                </label>

                <textarea
                  name="address"
                  value={address.address}
                  onChange={handleChange}
                  rows="4"
                  placeholder="House No, Street, Area"
                  className="w-full border border-gray-300 rounded-xl px-4 py-4 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />

              </div>


              {/* City + Pincode */}

              <div className="grid md:grid-cols-2 gap-5 mb-6">

                {/* City */}

                <div>

                  <label className="block font-semibold text-gray-700 mb-2">
                    City
                  </label>

                  <input
                    type="text"
                    name="city"
                    value={address.city}
                    onChange={handleChange}
                    placeholder="Enter city"
                    className="w-full border border-gray-300 rounded-xl px-4 py-4 outline-none focus:ring-2 focus:ring-blue-500"
                  />

                </div>


                {/* Pincode */}

                <div>

                  <label className="block font-semibold text-gray-700 mb-2">
                    Pincode
                  </label>

                  <input
                    type="text"
                    name="pincode"
                    value={address.pincode}
                    onChange={handleChange}
                    placeholder="Enter 6 digit pincode"
                    maxLength="6"
                    className="w-full border border-gray-300 rounded-xl px-4 py-4 outline-none focus:ring-2 focus:ring-blue-500"
                  />

                </div>

              </div>


              {/* State */}

              <div>

                <label className="block font-semibold text-gray-700 mb-2">
                  State
                </label>

                <select
                  name="state"
                  value={address.state}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-4 bg-white outline-none focus:ring-2 focus:ring-blue-500"
                >

                  <option value="">
                    Select State
                  </option>

                  <option value="Uttar Pradesh">
                    Uttar Pradesh
                  </option>

                  <option value="Delhi">
                    Delhi
                  </option>

                  <option value="Haryana">
                    Haryana
                  </option>

                  <option value="Maharashtra">
                    Maharashtra
                  </option>

                  <option value="Rajasthan">
                    Rajasthan
                  </option>

                </select>

              </div>

            </div>


            {/* =========================
                PAYMENT METHOD
            ========================== */}

            <div className="border-t border-gray-200 pt-8">

              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Payment Method
              </h2>


              <div className="space-y-4">

                {/* COD */}

                <label
                  className={`flex items-center gap-4 border-2 rounded-xl p-5 cursor-pointer transition ${
                    address.payment === "COD"
                      ? "border-blue-600 bg-blue-50"
                      : "border-gray-300"
                  }`}
                >

                  <input
                    type="radio"
                    name="payment"
                    value="COD"
                    checked={address.payment === "COD"}
                    onChange={handleChange}
                    className="w-5 h-5"
                  />

                  <div>

                    <h3 className="text-lg font-bold text-gray-800">
                      Cash on Delivery
                    </h3>

                    <p className="text-gray-500 text-sm mt-1">
                      Pay when your order arrives
                    </p>

                  </div>

                </label>


                {/* UPI */}

                <label
                  className={`flex items-center gap-4 border-2 rounded-xl p-5 cursor-pointer transition ${
                    address.payment === "UPI"
                      ? "border-blue-600 bg-blue-50"
                      : "border-gray-300"
                  }`}
                >

                  <input
                    type="radio"
                    name="payment"
                    value="UPI"
                    checked={address.payment === "UPI"}
                    onChange={handleChange}
                    className="w-5 h-5"
                  />

                  <div>

                    <h3 className="text-lg font-bold text-gray-800">
                      UPI
                    </h3>

                    <p className="text-gray-500 text-sm mt-1">
                      Google Pay, PhonePe, Paytm, BHIM
                    </p>

                  </div>

                </label>


                {/* CARD */}

                <label
                  className={`flex items-center gap-4 border-2 rounded-xl p-5 cursor-pointer transition ${
                    address.payment === "Card"
                      ? "border-blue-600 bg-blue-50"
                      : "border-gray-300"
                  }`}
                >

                  <input
                    type="radio"
                    name="payment"
                    value="Card"
                    checked={address.payment === "Card"}
                    onChange={handleChange}
                    className="w-5 h-5"
                  />

                  <div>

                    <h3 className="text-lg font-bold text-gray-800">
                      Credit / Debit Card
                    </h3>

                    <p className="text-gray-500 text-sm mt-1">
                      Visa, Mastercard, RuPay
                    </p>

                  </div>

                </label>

              </div>

            </div>


            {/* =========================
                SAVE & CONTINUE
            ========================== */}

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-bold text-lg transition"
            >
              Save & Continue
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default Checkout;