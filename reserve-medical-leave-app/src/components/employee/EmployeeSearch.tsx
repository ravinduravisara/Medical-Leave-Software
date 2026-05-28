type Props = {
  query: string;
  onQueryChange: (value: string) => void;
};

export default function EmployeeSearch({ query, onQueryChange }: Props) {
  return (
    <div className="inputRow">
      <div className="field">
        <label htmlFor="employeeSearch">Search</label>
        <input
          id="employeeSearch"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Name, employee no, department…"
        />
      </div>
    </div>
  );
}
