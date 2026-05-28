import { Link } from 'react-router-dom';
import { useState } from 'react';

import EmployeeSearch from '../components/employee/EmployeeSearch';
import EmployeeTable from '../components/employee/EmployeeTable';
import { routePaths } from '../routes/routePaths';

export default function EmployeesPage() {
  const [query, setQuery] = useState('');

  return (
    <section>
      <div className="pageHeader">
        <h1>Employees</h1>
        <Link className="button" to={routePaths.employeeNew}>
          + New Employee
        </Link>
      </div>

      <EmployeeSearch query={query} onQueryChange={setQuery} />
      <EmployeeTable query={query} />
    </section>
  );
}
