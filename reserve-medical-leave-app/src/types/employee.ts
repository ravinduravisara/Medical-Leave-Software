export type Employee = {
  id: string;
  employeeNo: string;
  fullName: string;
  department?: string;
  position?: string;
  createdAt?: string;
};

export type CreateEmployeeInput = Omit<Employee, 'id' | 'createdAt'>;
