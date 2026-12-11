
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function CreateTicket() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    customerName: "",
    customerEmail: "",
    subject: "",
    description: "",
    priority: "Medium",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      await API.post("/tickets", formData);

      alert("Ticket created successfully!");

      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to create ticket"
      );
    } finally {
      setLoading(false);
    }
  };

  const inputStyle =
    "w-full mt-2 px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition";

  const labelStyle =
    "block text-sm font-semibold text-gray-700";

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">

      <div className="max-w-3xl mx-auto">

        <div className="mb-6">
          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="text-blue-600 hover:text-blue-800 font-medium mb-4"
          >
            ← Back to Dashboard
          </button>

          <h1 className="text-3xl font-bold text-gray-800">
            Create Ticket
          </h1>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">

          <div className="mb-7 border-b border-gray-100 pb-5">
            <h2 className="text-xl font-bold text-gray-800">
              Ticket Information
            </h2>

          </div>

          {error && (
            <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className={labelStyle}>
                Customer Name 
              </label>

              <input
                type="text"
                name="customerName"
                value={formData.customerName}
                onChange={handleChange}
                placeholder="Enter customer name"
                className={inputStyle}
                required
              />
            </div>

            <div>
              <label className={labelStyle}>
                Customer Email
              </label>

              <input
                type="email"
                name="customerEmail"
                value={formData.customerEmail}
                onChange={handleChange}
                placeholder="Enter customer email"
                className={inputStyle}
                required
              />
            </div>

            <div>
              <label className={labelStyle}>
                Subject
              </label>

              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Enter ticket subject"
                className={inputStyle}
                required
              />
            </div>

            <div>
              <label className={labelStyle}>
                Description
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe the customer's issue..."
                rows="5"
                className={`${inputStyle} resize-y`}
                required
              />
            </div>

            <div>
              <label className={labelStyle}>
                Priority 
              </label>

              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className={inputStyle}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-gray-700">
                  Ticket Status
                </p>
              </div>

              <span className="px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold">
                Open
              </span>
            </div>

            <div className="flex flex-col-reverse sm:flex-row gap-3 pt-4 border-t border-gray-100">

              <button
                type="button"
                onClick={() => navigate("/dashboard")}
                disabled={loading}
                className="w-full sm:w-auto px-6 py-3 rounded-lg border border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={loading}
                className="w-full sm:flex-1 px-6 py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? "Creating Ticket..." : "+ Create Ticket"}
              </button>

            </div>

          </form>
        </div>


      </div>
    </div>
  );
}

export default CreateTicket;
