import CertificatePendingReport from '../components/reports/CertificatePendingReport';
import MonthlyLeaveReport from '../components/reports/MonthlyLeaveReport';
import RemainingLeaveReport from '../components/reports/RemainingLeaveReport';

export default function ReportsPage() {
  return (
    <section>
      <h1>Reports</h1>

      <div className="grid">
        <RemainingLeaveReport />
        <MonthlyLeaveReport />
        <CertificatePendingReport />
      </div>
    </section>
  );
}
