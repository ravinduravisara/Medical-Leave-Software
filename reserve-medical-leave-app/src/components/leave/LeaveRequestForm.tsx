import { useEffect, useMemo, useState } from 'react';

import { listEmployees } from '../../services/employeeService';
import { createLeaveRequest } from '../../services/leaveService';
import type { Employee } from '../../types/employee';
import { todayIso } from '../../utils/dateUtils';

export default function LeaveRequestForm() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [employeeId, setEmployeeId] = useState('');
  const [startDate, setStartDate] = useState(todayIso());
  const [endDate, setEndDate] = useState(todayIso());
  const [hasCertificate, setHasCertificate] = useState(false);
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    listEmployees().then((rows) => setEmployees(rows));
  }, []);

  const disabled = useMemo(() => saving || employees.length === 0, [saving, employees.length]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);
    setSaving(true);
    try {
      await createLeaveRequest({
        employeeId,
        startDate,
        endDate,
        hasCertificate,
        notes: notes.trim() || undefined,
      });
      setStatus('Saved.');
      setNotes('');
      window.dispatchEvent(new Event('app-data-updated'));
    } catch (err) {
      setStatus(err instanceof Error ? err.message : 'Failed to save.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="card">
      <div className="inputRow">
        <div className="field">
          <label htmlFor="employee">Employee</label>
          <select
            id="employee"
            value={employeeId}
            onChange={(e) => setEmployeeId(e.target.value)}
            required
            disabled={disabled}
          >
            <option value="" disabled>
              {employees.length === 0 ? 'Add employees first' : 'Select employee'}
            </option>
            {employees.map((e) => (
              <option key={e.id} value={e.id}>
                {e.employeeNo} — {e.fullName}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="start">Start</label>
          <input id="start" type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} required />
        </div>

        <div className="field">
          <label htmlFor="end">End</label>
          <input id="end" type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} required />
        </div>
      </div>

      <div className="inputRow">
        <div className="field">
          <label htmlFor="certificate">Medical Certificate</label>
          <select
            id="certificate"
            value={hasCertificate ? 'yes' : 'no'}
            onChange={(e) => setHasCertificate(e.target.value === 'yes')}
          >
            <option value="no">Not provided yet</option>
            <option value="yes">Provided</option>
          </select>
        </div>

        <div className="field" style={{ gridColumn: 'span 2' }}>
          <label htmlFor="notes">Notes</label>
          <input id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Optional" />
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <button className="button" type="submit" disabled={disabled || !employeeId}>
          {saving ? 'Saving…' : 'Submit Leave'}
        </button>
        {status ? <small>{status}</small> : null}
      </div>
    </form>
  );
}
