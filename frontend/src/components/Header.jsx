
function Header({ pendingCount }) {
  return (
    <header className="header">
      <div className="header-content">
        <div className="brand-section">
          <div className="brand-icon">✦</div>
          <div>
            <h1>TaskFlow<span>.</span></h1>
            <p>Your productivity, your journey ✨</p>
          </div>
        </div>

        <div className="header-right">
          <div className="welcome-text">
            <span>🌸</span>
            <div>
              <strong>Stay productive!</strong>
              <small>Small steps, big achievements.</small>
            </div>
          </div>

          <div className="pending-counter">
            <span> {pendingCount} </span>
            <small>Pending Tasks</small>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
