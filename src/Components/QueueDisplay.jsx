function QueueDisplay({queue, onUpdateStatus, onRemove}) {
  const getStatusColor = (status) => {
    switch (status) {
      case "waiting":
        return "var(--warning)";
      case "serving":
        return "var(--success)";
      case "completed":
        return "var(--info)";
      default:
        return "var(--text)";
    }
  };

  return (
    <div className="queue-display">
      <h2>Queue List</h2>
      {queue.length === 0 ? (
        <p className="empty-message">NO DATA</p>
      ) : (
        <div className="queue-list">
          {queue.map((customer) => (
            <div className="queue-item" key={customer.id}>
              <div className="customer-info">
                <h3>{customer.name}</h3>
                <p>{customer.service}</p>
                <span
                  className="status"
                  style={{ color: getStatusColor(customer.status) }}
                >
                  {customer.status}
                </span>
              </div>
              <div className="action">
                { customer.status ==="waiting" &&(
                    <button className="serve-btn"
                    onClick={()=> onUpdateStatus(customer.id, "serving")}>
                        Serve
                    </button>
                )}
                { customer.status ==="serving" &&(
                    <button className="complete-btn"
                    onClick={()=> onUpdateStatus(customer.id, "completed")}>
                        Complete
                    </button>
                )}
                <button className="remove" onClick={() => onRemove(customer.id)}> Remove</button>

              </div>

            </div>
          ))}
        </div> 
      )}
    </div>
  );
}

export default QueueDisplay;
