import React, { useEffect, useState } from "react";
import "./EmployeePagination.css";

export default function EmployeePagination() {
  const [employees, setEmployees] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const rowsPerPage = 10;

  useEffect(() => {
    fetch(
      "https://geektrust.s3-ap-southeast-1.amazonaws.com/adminui-problem/members.json"
    )
      .then((res) => res.json())
      .then((data) => setEmployees(data))
      .catch(() => alert("failed to fetch data"));
  }, []);

  const lastIndex = currentPage * rowsPerPage;
  const firstIndex = lastIndex - rowsPerPage;
  const currentRows = employees.slice(firstIndex, lastIndex);

  const totalPages = Math.ceil(employees.length / rowsPerPage);

  const handlePrevious = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  return (
    <div className="container">
      <h1 className="heading">Employee Data Table</h1>

      <table>
        <thead>
          <tr>
            <th className="header">ID</th>
            <th className="header">Name</th>
            <th className="header">Email</th>
            <th className="header">Role</th>
          </tr>
        </thead>

        <tbody>
          {currentRows.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              <td>{emp.role}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="pagination">
        <button
          onClick={handlePrevious}
          disabled={currentPage === 1}
          className="btn"
        >
          Previous
        </button>

        <span className="page-number">{currentPage}</span>

        <button
          onClick={handleNext}
          disabled={currentPage === totalPages}
          className="btn"
        >
          Next
        </button>
      </div>
    </div>
  );
}
