import { useEffect, useState } from 'react';

import { listEmployees } from '../../services/employeeService';
import { getLeaveBalance } from '../../services/leaveService';
import type { Employee } from '../../types/employee';
import type { LeaveBalance } from '../../types/leave';

export default function LeaveBalanceCard() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [employeeId, setEmployeeId] = useState('');
  const [balance, setBalance] = useState<LeaveBalance | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const loadEmployees = () => {
      if (cancelled) return;
      listEmployees().then((rows) => {
        if (!cancelled) {
          setEmployees(rows);
          if (rows[0]) setEmployeeId(rows[0].id);
        }
      });
    };

    loadEmployees();
    const handleUpdated = () => {
      loadEmployees();
    };

    window.addEventListener('app-data-updated', handleUpdated);
    return () => {
      cancelled = true;
      window.removeEventListener('app-data-updated', handleUpdated);
    };
  }, []);

  useEffect(() => {
    if (!employeeId) {
      setBalance(null);
      return;
    }

    let cancelled = false;
    setLoading(true);
    getLeaveBalance(employeeId)
      .then((b) => {
        if (!cancelled) setBalance(b);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [employeeId]);

  return (
    <div className="card">
      <div className="inputRow">
        <div className="field">
          <label htmlFor="employeeBalance">Employee</label>
          <select
            id="employeeBalance"
            value={employeeId}
            onChange={(e) => setEmployeeId(e.target.value)}
            disabled={employees.length === 0}
          >
            {employees.length === 0 ? <option value="">Add employees first</option> : null}
            {employees.map((e) => (
              <option key={e.id} value={e.id}>
                {e.employeeNo} — {e.fullName}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <small>Loading…</small>
      ) : balance ? (
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))' }}>
          <div className="card" style={{ background: 'transparent' }}>
            <div className="card__title">Used (this year)</div>
            <div className="card__value">{balance.usedDaysThisYear}</div>
          </div>
          <div className="card" style={{ background: 'transparent' }}>
            <div className="card__title">Remaining (this year)</div>
            <div className="card__value">{balance.remainingDaysThisYear}</div>
          </div>
        </div>
      ) : (
        <small>Select an employee.</small>
      )}
    </div>
  );
}
