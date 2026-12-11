import { useEffect, useState } from "react";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const fetchTickets = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/tickets");
      setTickets(response.data.tickets || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch tickets");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const totalTickets = tickets.length;

  const openTickets = tickets.filter(
    (ticket) => ticket.status === "Open",
  ).length;

  const inProgressTickets = tickets.filter(
    (ticket) => ticket.status === "In Progress",
  ).length;

  const resolvedTickets = tickets.filter(
    (ticket) => ticket.status === "Resolved",
  ).length;

  const filteredTickets =
    selectedStatus === "All"
      ? tickets
      : tickets.filter((ticket) => ticket.status === selectedStatus);

  const getStatusStyle = (status) => {
    switch (status) {
      case "Open":
        return "text-blue-700";
      case "In Progress":
        return "text-yellow-700";
      case "Resolved":
        return "text-green-700";
      default:
        return "text-gray-700";
    }
  };

  const getPriorityStyle = (priority) => {
    switch (priority) {
      case "High":
        return " text-red-800";
      case "Medium":
        return " text-orange-500";
      case "Low":
        return " text-gray-700";
      default:
        return " text-gray-700";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <div className="text-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent mx-auto"></div>
          <p className="mt-4 text-gray-600 font-medium">Loading tickets...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between py-4 gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                Support Ticket System
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Manage and track customer support requests
              </p>
            </div>

            <div className="flex items-center gap-3">

              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-lg border border-red-200 text-red-600 font-medium hover:bg-red-50 transition"
              >
                Logout
              </button>
                      <button
            onClick={() => navigate("/tickets/create")}
            className="bg-blue-600 text-white px-5 py-3 rounded-lg font-semibold hover:bg-blue-700 transition shadow-sm"
          >
            + Create Ticket
          </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        </div>

        {error && (
          <div className="mb-6 rounded-lg bg-red-50 border border-red-200 p-4 text-red-700">
            {error}
            <button
              onClick={fetchTickets}
              className="ml-3 underline font-semibold"
            >
              Try again
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <p className="text-sm font-medium text-gray-500">Total Tickets</p>
            <h3 className="text-3xl font-bold text-gray-800 mt-3">
              {totalTickets}
            </h3>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-blue-100">
            <p className="text-sm font-medium text-blue-600">Open Tickets</p>
            <h3 className="text-3xl font-bold text-blue-700 mt-3">
              {openTickets}
            </h3>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-yellow-100">
            <p className="text-sm font-medium text-yellow-600">In Progress</p>
            <h3 className="text-3xl font-bold text-yellow-700 mt-3">
              {inProgressTickets}
            </h3>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-green-100">
            <p className="text-sm font-medium text-green-600">
              Resolved Tickets
            </p>
            <h3 className="text-3xl font-bold text-green-700 mt-3">
              {resolvedTickets}
            </h3>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-5 sm:p-6 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-gray-800">All Tickets</h3>
              <p className="text-sm text-gray-500 mt-1">
                View and manage customer tickets
              </p>
            </div>

            <div className="flex items-center gap-3">
              <label
                htmlFor="statusFilter"
                className="text-sm font-medium text-gray-600"
              >
                Status:
              </label>

              <select
                id="statusFilter"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="All">All Tickets</option>
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>
          </div>

          {filteredTickets.length === 0 ? (
            <div className="text-center py-14 px-4">
              <h4 className="text-lg font-semibold text-gray-700">
                No tickets found
              </h4>
              <p className="text-sm text-gray-500 mt-2">
                Try changing the status filter or create a new ticket.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-gray-600 text-sm">
                  <tr>
                    <th className="px-6 py-4 font-semibold">Ticket ID</th>
                    <th className="px-6 py-4 font-semibold">Customer</th>
                    <th className="px-6 py-4 font-semibold">Subject</th>
                    <th className="px-6 py-4 font-semibold">Priority</th>
                    <th className="px-6 py-4 font-semibold">Status</th>
                    <th className="px-6 py-4 font-semibold">Created Date</th>
                    <th className="px-6 py-4 font-semibold">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {filteredTickets.map((ticket) => (
                    <tr
                      key={ticket._id}
                      className="hover:bg-gray-50 transition"
                    >
                      <td className="px-6 py-4 text-xs text-gray-500 font-mono">
                        {ticket._id}
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-medium text-gray-800">
                          {ticket.customerName}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {ticket.customerEmail}
                        </p>
                      </td>

                      <td className="px-6 py-4 text-gray-700">
                        {ticket.subject}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${getPriorityStyle(
                            ticket.priority,
                          )}`}
                        >
                          {ticket.priority}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(
                            ticket.status,
                          )}`}
                        >
                          {ticket.status}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-sm text-gray-600 whitespace-nowrap">
                        {new Date(ticket.createdAt).toLocaleDateString()}
                      </td>

                      <td className="px-6 py-4">
                        <button
                          onClick={() => navigate(`/tickets/${ticket._id}`)}
                          className="text-blue-600 font-semibold hover:text-blue-800 hover:underline"
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
