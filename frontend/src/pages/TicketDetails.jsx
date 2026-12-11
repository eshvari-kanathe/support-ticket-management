
import { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";

function TicketDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [success, setSuccess] = useState("");

  const successTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      clearTimeout(successTimerRef.current);
    };
  }, []);

  const fetchTicket = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get(`/tickets/${id}`);
      setTicket(response.data.ticket);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to fetch ticket details"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTicket();
  }, [id]);

  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;

    try {
      setUpdating(true);
      setError("");
      setSuccess("");

      clearTimeout(successTimerRef.current);

      const response = await API.put(`/tickets/${id}`, {
        status: newStatus,
      });

      setTicket(response.data.ticket);

      setSuccess("Ticket status updated successfully....");

      successTimerRef.current = setTimeout(() => {
        setSuccess("");
      }, 2500);

    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to update ticket status"
      );
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this ticket?"
    );

    if (!confirmDelete) return;

    try {
      setDeleting(true);
      setError("");

      await API.delete(`/tickets/${id}`);

      alert("Ticket deleted successfully!");
      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to delete ticket"
      );
    } finally {
      setDeleting(false);
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "Open":
        return "bg-blue-100 text-blue-700";
      case "In Progress":
        return "bg-yellow-100 text-yellow-700";
      case "Resolved":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getPriorityStyle = (priority) => {
    switch (priority) {
      case "High":
        return "bg-red-100 text-red-700";
      case "Medium":
        return "bg-orange-100 text-orange-700";
      case "Low":
        return "bg-gray-100 text-gray-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <div className="text-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent mx-auto"></div>
          <p className="mt-4 text-gray-600 font-medium">
            Loading ticket details...
          </p>
        </div>
      </div>
    );
  }

  if (error && !ticket) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
        <div className="bg-white rounded-xl shadow-sm p-8 text-center max-w-md w-full">
          <h2 className="text-xl font-bold text-red-600">
            Unable to Load Ticket
          </h2>

          <p className="text-gray-600 mt-3">{error}</p>

          <button
            onClick={() => navigate("/dashboard")}
            className="mt-6 bg-blue-600 text-white px-5 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  if (!ticket) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <h2 className="text-xl font-bold text-gray-700">
          Ticket not found
        </h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">
      <div className="max-w-4xl mx-auto">

        <div className="mb-6">
          <button
            onClick={() => navigate("/dashboard")}
            className="text-blue-600 hover:text-blue-800 font-medium mb-4"
          >
            ← Back to Dashboard
          </button>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                Ticket Details
              </h1>

              <p className="text-gray-500 mt-2">
                View and manage customer support ticket.
              </p>
            </div>

            <span className="text-sm text-gray-500">
              Ticket ID: {ticket._id}
            </span>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">

          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 border-b border-gray-100 pb-6">
            <div>
              <p className="text-sm text-gray-500 font-medium">
                Ticket Subject
              </p>

              <h2 className="text-2xl font-bold text-gray-800 mt-2">
                {ticket.subject}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              <span
                className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusStyle(
                  ticket.status
                )}`}
              >
                {ticket.status}
              </span>

              <span
                className={`px-4 py-2 rounded-full text-sm font-semibold ${getPriorityStyle(
                  ticket.priority
                )}`}
              >
                {ticket.priority} Priority
              </span>
            </div>
          </div>

          <div className="py-7 border-b border-gray-100">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-gray-500">
                  Customer Name
                </p>
                <p className="text-gray-800 font-semibold mt-2">
                  {ticket.customerName}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Customer Email
                </p>
                <p className="text-gray-800 font-semibold mt-2 break-all">
                  {ticket.customerEmail}
                </p>
              </div>
            </div>
          </div>

          <div className="py-7 border-b border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-4">
              Issue Description
            </h3>

            <div className="bg-gray-50 rounded-xl p-5">
              <p className="text-gray-700 leading-7 whitespace-pre-wrap">
                {ticket.description}
              </p>
            </div>
          </div>

          <div className="py-7 border-b border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-2">
              Update Ticket Status
            </h3>

            <p className="text-sm text-gray-500 mb-4">
              Change the current status of this ticket.
            </p>

            {success && (
              <div
                role="status"
                className="mb-4 p-4 rounded-lg bg-green-50 border border-green-200 text-green-700 text-sm"
              >
                {success}
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="mb-4 p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm"
              >
                {error}
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <select
                value={ticket.status}
                onChange={handleStatusChange}
                disabled={updating || deleting}
                className="w-full sm:max-w-xs px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
              >
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>

              {updating && (
                <p className="text-sm text-blue-600 font-medium">
                  Updating status...
                </p>
              )}
            </div>
          </div>

          <div className="py-7">
            <h3 className="text-lg font-bold text-gray-800 mb-5">
              Ticket Timeline
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-sm text-gray-500">
                  Created Date
                </p>

                <p className="font-semibold text-gray-800 mt-2">
                  {new Date(ticket.createdAt).toLocaleString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                  })}
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-sm text-gray-500">
                  Last Updated
                </p>

                <p className="font-semibold text-gray-800 mt-2">
                  {new Date(ticket.updatedAt).toLocaleString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                  })}
                </p>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-100 flex flex-col-reverse sm:flex-row gap-3">
            <button
              onClick={() => navigate("/dashboard")}
              disabled={deleting}
              className="w-full sm:w-auto px-6 py-3 rounded-lg border border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition disabled:opacity-50"
            >
              Back to Dashboard
            </button>

            <button
              onClick={handleDelete}
              disabled={deleting || updating}
              className="w-full sm:ml-auto sm:w-auto px-6 py-3 rounded-lg bg-red-600 text-white font-semibold hover:bg-red-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {deleting ? "Deleting..." : "Delete Ticket"}
            </button>
          </div>
        </div>

        <p className="text-center text-sm text-gray-400 mt-6">
          Support Ticket Management System
        </p>
      </div>
    </div>
  );
}

export default TicketDetails;
