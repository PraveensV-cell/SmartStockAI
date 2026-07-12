import "../styles/topbar.css";

function Topbar() {
  return (
    <header className="topbar">

      <h2>AI Stock Prediction Dashboard</h2>

      <div className="market-status">

        <span className="dot"></span>

        Market Open

      </div>

    </header>
  );
}

export default Topbar;