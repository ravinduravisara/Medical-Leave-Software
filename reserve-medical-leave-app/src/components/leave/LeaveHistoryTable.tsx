import { useEffect, useMemo, useState } from 'react';

import { listEmployees } from '../../services/employeeService';
import { listLeaveHistory } from '../../services/leaveService';
import type { Employee } from '../../types/employee';
import type { LeaveRecord } from '../../types/leave';

export default function LeaveHistoryTable() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [records, setRecords] = useState<LeaveRecord[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const loadHistory = () => {
      if (cancelled) return;
      setLoading(true);
      Promise.all([listEmployees(), listLeaveHistory()])
        .then(([e, r]) => {
          if (cancelled) return;
          setEmployees(e);
          setRecords(r);
        })
        .finally(() => {
          if (!cancelled) setLoading(false);
        });
    };

    loadHistory();
    const handleUpdated = () => {
      loadHistory();
    };

    window.addEventListener('app-data-updated', handleUpdated);
    return () => {
      cancelled = true;
      window.removeEventListener('app-data-updated', handleUpdated);
    };
  }, []);

  const nameById = useMemo(() => new Map(employees.map((e) => [e.id, e.fullName] as const)), [employees]);

  if (loading) return <small>Loading…</small>;

  return (
    <table>
      <thead>
        <tr>
          <th>Employee</th>
          <th>Start</th>
          <th>End</th>
          <th>Days</th>
          <th>Certificate</th>
        </tr>
      </thead>
      <tbody>
        {records.length === 0 ? (
          <tr>
            <td colSpan={5}>
              <small>No leave records yet.</small>
            </td>
          </tr>
        ) : (
          records.slice(0, 50).map((r) => (
            <tr key={r.id}>
              <td>{nameById.get(r.employeeId) ?? r.employeeId}</td>
              <td>{r.startDate}</td>
              <td>{r.endDate}</td>
              <td>{r.days}</td>
              <td>{r.hasCertificate ? 'Yes' : 'Pending'}</td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}
