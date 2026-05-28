import { useEffect, useState } from 'react';

import { getCertificatePendingReport } from '../../services/reportService';
import type { CertificatePendingReportRow } from '../../types/report';

export default function CertificatePendingReport() {
  const [rows, setRows] = useState<CertificatePendingReportRow[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    getCertificatePendingReport()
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
      <div className="card__title">Certificates Pending</div>
      {loading ? (
        <small>Loading…</small>
      ) : (
        <table style={{ marginTop: 10 }}>
          <thead>
            <tr>
              <th>Employee</th>
              <th>Period</th>
              <th>Days</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={3}>
                  <small>No pending certificates.</small>
                </td>
              </tr>
            ) : (
              rows.slice(0, 10).map((r) => (
                <tr key={r.leaveId}>
                  <td>{r.employeeName}</td>
                  <td>
                    {r.startDate} → {r.endDate}
                  </td>
                  <td>{r.days}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}
