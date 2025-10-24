import { useMemo } from 'react';

function UseUniqueEmployees(employees) {
  return useMemo(() => {
    const watch = new Set();
    const uniqueEmployees = [];
    for (let emp of employees) {
      const key= `${emp.name}`;
      if (!watch.has(key)) {
        uniqueEmployees.push({ id:emp.id, name: emp.name });
        watch.add(key);
      } 
    }
    return uniqueEmployees;
  }, [employees]);
}
export default UseUniqueEmployees;
