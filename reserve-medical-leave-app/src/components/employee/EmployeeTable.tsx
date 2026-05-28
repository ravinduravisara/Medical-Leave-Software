import { useEffect, useMemo, useState } from 'react';

import { listEmployees } from '../../services/employeeService';
import type { Employee } from '../../types/employee';

type Props = {
  query: string;
};

export default function EmployeeTable({ query }: Props) {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const loadEmployees = () => {
      if (cancelled) return;
      setError(null);
      setLoading(true);
      listEmployees()
        .then((rows) => {
          if (!cancelled) setEmployees(rows);
        })
        .catch((err) => {
          if (!cancelled) {
            console.error('Failed to load employees', err);
            setError(err instanceof Error ? err.message : String(err));
          }
        })
        .finally(() => {
          if (!cancelled) setLoading(false);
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

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return employees;
    return employees.filter((e) => {
      const hay = `${e.employeeNo} ${e.fullName} ${e.department ?? ''} ${e.position ?? ''}`.toLowerCase();
      return hay.includes(q);
    });
  }, [employees, query]);

  if (loading) return <small>Loading…</small>;

  return (
    <table>
      <thead>
        <tr>
          <th>Employee No</th>
          <th>Name</th>
          <th>Department</th>
          <th>Position</th>
        </tr>
      </thead>
      <tbody>
        {error ? (
          <tr>
            <td colSpan={4}>
              <small style={{ color: 'var(--color-error, #b00020)' }}>
                Error loading employees: {error}
              </small>
            </td>
          </tr>
        ) : filtered.length === 0 ? (
          <tr>
            <td colSpan={4}>
              <small>No employees found.</small>
            </td>
          </tr>
        ) : (
          filtered.map((e) => (
            <tr key={e.id}>
              <td>{e.employeeNo}</td>
              <td>{e.fullName}</td>
              <td>{e.department ?? '-'}</td>
              <td>{e.position ?? '-'}</td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}
