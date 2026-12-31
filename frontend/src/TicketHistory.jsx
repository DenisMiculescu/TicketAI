
import { useState, useEffect } from "react";

function TicketHistory() {
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedTicket, setSelectedTicket] = useState(null);

    async function fetchTickets() {
        setLoading(true);
        setError("");

        try {
            const response = await fetch(
                "http://127.0.0.1:8000/tickets"
            );

            if (!response.ok) {
                throw new Error("Unable to retrieve tickets.");
            }

            const data = await response.json();
            setTickets(data);

        } catch (err) {
            setError(err.message);

        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchTickets();
    }, []);

    return (
        <section className="ticket-history">
            <div className="history-header">
                <h2>Ticket History</h2>

                <button
                    className="refresh-button"
                    onClick={fetchTickets}
                    disabled={loading}
                >
                    Refresh
                </button>
            </div>

            {loading && <p>Loading tickets...</p>}

            {error && (
                <p className="error">{error}</p>
            )}

            {!loading && !error && tickets.length === 0 && (
                <p>No tickets have been submitted yet.</p>
            )}

            {!loading && !error && tickets.length > 0 && (
                <>
                    <p className="ticket-count">
                        {tickets.length} saved tickets
                    </p>

                    <div className="table-wrapper">
                        <table className="ticket-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Description</th>
                                    <th>Category</th>
                                    <th>Priority</th>
                                    <th>Team</th>
                                    <th>Date (UTC)</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {tickets.map((ticket) => (
                                    <tr key={ticket.id}>
                                        <td>#{ticket.id}</td>
                                        <td>{ticket.description}</td>
                                        <td>{ticket.category}</td>

                                        <td>
                                            <span className={
                                                `priority ${ticket.priority.toLowerCase()}`
                                            }>
                                                {ticket.priority}
                                            </span>
                                        </td>

                                        <td>{ticket.team}</td>
                                        <td>{ticket.created_at}</td>

                                        <td>
                                            <button
                                                className="view-button"
                                                onClick={() =>
                                                    setSelectedTicket(ticket)
                                                }
                                            >
                                                View
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </>
            )}

            {selectedTicket && (
                <div className="ticket-details">
                    <div className="history-header">
                        <h3>Ticket #{selectedTicket.id}</h3>

                        <button
                            className="view-button"
                            onClick={() => setSelectedTicket(null)}
                        >
                            Close
                        </button>
                    </div>

                    <p>
                        <strong>Description:</strong>{" "}
                        {selectedTicket.description}
                    </p>

                    <p>
                        <strong>Category:</strong>{" "}
                        {selectedTicket.category}
                    </p>

                    <p>
                        <strong>Priority:</strong>{" "}
                        {selectedTicket.priority}
                    </p>

                    <p>
                        <strong>Assigned Team:</strong>{" "}
                        {selectedTicket.team}
                    </p>

                    <p>
                        <strong>Summary:</strong>{" "}
                        {selectedTicket.summary}
                    </p>

                    <p>
                        <strong>Suggested Response:</strong>{" "}
                        {selectedTicket.suggested_response}
                    </p>
                </div>
            )}
        </section>
    );
}

export default TicketHistory;
