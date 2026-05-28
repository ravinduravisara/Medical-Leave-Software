export default function DashboardPage() {
  return (
    <section>
      <h1>Dashboard</h1>
      <p>Welcome. Use the sidebar to manage employees and medical leave.</p>

      <div className="grid">
        <div className="card">
          <div className="card__title">Employees</div>
          <div className="card__value">—</div>
          <div className="card__hint">Add and maintain employee profiles.</div>
        </div>
        <div className="card">
          <div className="card__title">Pending Certificates</div>
          <div className="card__value">—</div>
          <div className="card__hint">Track medical certificate submissions.</div>
        </div>
        <div className="card">
          <div className="card__title">This Month</div>
          <div className="card__value">—</div>
          <div className="card__hint">Monthly leave usage summary.</div>
        </div>
      </div>
    </section>
  );
}
