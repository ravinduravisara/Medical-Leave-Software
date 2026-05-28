import { useState } from 'react';

import { createEmployee } from '../../services/employeeService';

export default function EmployeeForm() {
  const [employeeNo, setEmployeeNo] = useState('');
  const [fullName, setFullName] = useState('');
  const [department, setDepartment] = useState('');
  const [position, setPosition] = useState('');
  const [status, setStatus] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);
    setSaving(true);
    try {
      await createEmployee({
        employeeNo: employeeNo.trim(),
        fullName: fullName.trim(),
        department: department.trim() || undefined,
        position: position.trim() || undefined,
      });
      setEmployeeNo('');
      setFullName('');
      setDepartment('');
      setPosition('');
      setStatus('Saved.');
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
          <label htmlFor="employeeNo">Employee No</label>
          <input
            id="employeeNo"
            value={employeeNo}
            onChange={(e) => setEmployeeNo(e.target.value)}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="fullName">Full Name</label>
          <input id="fullName" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
        </div>
      </div>

      <div className="inputRow">
        <div className="field">
          <label htmlFor="department">Department</label>
          <input id="department" value={department} onChange={(e) => setDepartment(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="position">Position</label>
          <input id="position" value={position} onChange={(e) => setPosition(e.target.value)} />
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <button className="button" type="submit" disabled={saving}>
          {saving ? 'Saving…' : 'Save Employee'}
        </button>
        {status ? <small>{status}</small> : null}
      </div>
    </form>
  );
}
