import { useEffect, useState } from 'react';

import { getMonthlyLeaveReport } from '../../services/reportService';
import type { MonthlyLeaveReportRow } from '../../types/report';

export default function MonthlyLeaveReport() {
  const [rows, setRows] = useState<MonthlyLeaveReportRow[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    getMonthlyLeaveReport()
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
      <div className="card__title">Monthly Usage</div>
      {loading ? (
        <small>Loading…</small>
      ) : (
        <table style={{ marginTop: 10 }}>
          <thead>
            <tr>
              <th>Month</th>
              <th>Total Days</th>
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
                <tr key={r.month}>
                  <td>{r.month}</td>
                  <td>{r.totalDays}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}
