import LeaveHistoryTable from '../components/leave/LeaveHistoryTable';
import LeaveRequestForm from '../components/leave/LeaveRequestForm';

export default function LeaveRequestPage() {
  return (
    <section>
      <h1>Leave Request</h1>
      <LeaveRequestForm />

      <h2 style={{ marginTop: 24 }}>Recent Leave</h2>
      <LeaveHistoryTable />
    </section>
  );
}
