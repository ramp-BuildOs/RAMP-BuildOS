function Dashboard() {
  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        background: "#f4f7fa",
        minHeight: "100vh",
        padding: "30px",
      }}
    >
      <h1 style={{ color: "#0B5ED7", textAlign: "center" }}>
        🏗️ RAMP BuildOS
      </h1>

      <h2
        style={{
          textAlign: "center",
          color: "#555",
          marginBottom: "30px",
        }}
      >
        Construction Management Software
      </h2>

      <hr />

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          justifyContent: "center",
          marginTop: "30px",
        }}
      >
        <div
          style={{
            background: "white",
            width: "220px",
            padding: "20px",
            borderRadius: "10px",
            textAlign: "center",
            boxShadow: "0 2px 8px gray",
          }}
        >
          <h3>👷 Projects</h3>
          <h1>0</h1>
        </div>

        <div
          style={{
            background: "white",
            width: "220px",
            padding: "20px",
            borderRadius: "10px",
            textAlign: "center",
            boxShadow: "0 2px 8px gray",
          }}
        >
          <h3>👥 Clients</h3>
          <h1>0</h1>
        </div>

        <div
          style={{
            background: "white",
            width: "220px",
            padding: "20px",
            borderRadius: "10px",
            textAlign: "center",
            boxShadow: "0 2px 8px gray",
          }}
        >
          <h3>📋 Estimates</h3>
          <h1>0</h1>
        </div>

        <div
          style={{
            background: "white",
            width: "220px",
            padding: "20px",
            borderRadius: "10px",
            textAlign: "center",
            boxShadow: "0 2px 8px gray",
          }}
        >
          <h3>💸 Expenses</h3>
          <h1>0</h1>
        </div>

        <div
          style={{
            background: "white",
            width: "220px",
            padding: "20px",
            borderRadius: "10px",
            textAlign: "center",
            boxShadow: "0 2px 8px gray",
          }}
        >
          <h3>🧾 Bills</h3>
          <h1>0</h1>
        </div>

        <div
          style={{
            background: "white",
            width: "220px",
            padding: "20px",
            borderRadius: "10px",
            textAlign: "center",
            boxShadow: "0 2px 8px gray",
          }}
        >
          <h3>⚙️ Settings</h3>
          <h1>⚡</h1>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;