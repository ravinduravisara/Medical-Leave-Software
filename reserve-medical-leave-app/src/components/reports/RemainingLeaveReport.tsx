import { useEffect, useState } from 'react';

import { getRemainingLeaveReport } from '../../services/reportService';
import type { RemainingLeaveReportRow } from '../../types/report';

export default function RemainingLeaveReport() {
  const [rows, setRows] = useState<RemainingLeaveReportRow[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    getRemainingLeaveReport()
      .then((r) => {
        if (!cancelled) setRows(r);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="card">
      <div className="card__title">Remaining Leave</div>
      {loading ? (
        <small>Loading…</small>
      ) : (
        <table style={{ marginTop: 10 }}>
          <thead>
            <tr>
              <th>Employee</th>
              <th>Remaining</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={2}>
                  <small>No data.</small>
                </td>
              </tr>
            ) : (
              rows.slice(0, 10).map((r) => (
                <tr key={r.employeeId}>
                  <td>{r.employeeName}</td>
                  <td>{r.remainingDays}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}
