import React, { useState, useEffect } from 'react';
import axios from 'axios';
import DashboardLayout from '../Layout/DashboardLayout';
import useAuth from '../hooks/useAuth';

const Department = () => {
  const [departments, setDepartments] = useState([]);
  const [faculties, setFaculties] = useState([]);
  const [deptCode, setDeptCode] = useState('');
  const [deptName, setDeptName] = useState('');
  const [selectedFacultyName, setSelectedFacultyName] = useState('');
  const { auth } = useAuth();

  const authHeader = { headers: { Authorization: `Bearer ${auth.accessToken}` } };

  const fetchDepartments = () => {
    axios.get('http://localhost:8080/api/departments', authHeader)
      .then(response => setDepartments(response.data))
      .catch(error => console.error(`Error: ${error}`));
  };

  const fetchFaculties = () => {
    axios.get('http://localhost:8080/api/faculties', authHeader)
      .then(response => { setFaculties(response.data); if (response.data.length > 0) setSelectedFacultyName(response.data[0].facultyName); })
      .catch(error => console.error(`Error: ${error}`));
  };

  const addDepartment = () => {
    axios.post('http://localhost:8080/api/departments', { deptCode, deptName, facultyName: selectedFacultyName }, authHeader)
      .then(() => { alert('Department added'); setDeptCode(''); setDeptName(''); fetchDepartments(); })
      .catch(error => console.error(`Error: ${error}`));
  };

  useEffect(() => { fetchDepartments(); fetchFaculties(); }, []);

  return (
    <DashboardLayout>
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-6">Departments</h1>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 mb-6 max-w-md">
          <h2 className="text-lg font-semibold mb-4">Add Department</h2>
          <form onSubmit={(e) => { e.preventDefault(); addDepartment(); }}>
            <div className="mb-3">
              <label className="block text-sm font-medium mb-1">Department Code</label>
              <input type="text" value={deptCode} onChange={(e) => setDeptCode(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="e.g. CS" required />
            </div>
            <div className="mb-3">
              <label className="block text-sm font-medium mb-1">Department Name</label>
              <input type="text" value={deptName} onChange={(e) => setDeptName(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="e.g. Computer Science" required />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Faculty</label>
              <select value={selectedFacultyName} onChange={(e) => setSelectedFacultyName(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 text-sm" required>
                <option value="">-- Select Faculty --</option>
                {faculties.map((f, i) => <option key={i} value={f.facultyName}>{f.facultyName}</option>)}
              </select>
            </div>
            <button type="submit"
              className="bg-purple-600 text-white px-5 py-2 rounded-lg text-sm hover:bg-purple-700">
              ADD DEPARTMENT
            </button>
          </form>
        </div>

        <h2 className="text-lg font-semibold mb-3">Existing Departments</h2>
        {departments.length === 0 ? (
          <p className="text-gray-500 text-sm">No departments added yet.</p>
        ) : (
          <table className="w-full text-sm border rounded-lg overflow-hidden">
            <thead className="bg-gray-100 dark:bg-gray-700">
              <tr>
                <th className="text-left px-4 py-2">Code</th>
                <th className="text-left px-4 py-2">Name</th>
              </tr>
            </thead>
            <tbody>
              {departments.map((d, i) => (
                <tr key={i} className="border-t">
                  <td className="px-4 py-2">{d.deptCode}</td>
                  <td className="px-4 py-2">{d.deptName}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Department;
