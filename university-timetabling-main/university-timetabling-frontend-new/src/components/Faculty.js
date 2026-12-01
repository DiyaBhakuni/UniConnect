import React, { useState, useEffect } from 'react';
import axios from 'axios';
import DashboardLayout from '../Layout/DashboardLayout';
import useAuth from '../hooks/useAuth';

const Faculty = () => {
  const [faculties, setFaculties] = useState([]);
  const [facultyCode, setFacultyCode] = useState('');
  const [facultyName, setFacultyName] = useState('');
  const { auth } = useAuth();

  const authHeader = { headers: { Authorization: `Bearer ${auth.accessToken}` } };

  const fetchFaculties = () => {
    axios.get('http://localhost:8080/api/faculties', authHeader)
      .then(response => setFaculties(response.data))
      .catch(error => console.error(`Error: ${error}`));
  };

  const addFaculty = () => {
    axios.post('http://localhost:8080/api/faculties', { facultyCode, facultyName }, authHeader)
      .then(() => { alert('Faculty added'); setFacultyCode(''); setFacultyName(''); fetchFaculties(); })
      .catch(error => console.error(`Error: ${error}`));
  };

  useEffect(() => { fetchFaculties(); }, []);

  return (
    <DashboardLayout>
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-6">Faculties</h1>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 mb-6 max-w-md">
          <h2 className="text-lg font-semibold mb-4">Add Faculty</h2>
          <form onSubmit={(e) => { e.preventDefault(); addFaculty(); }}>
            <div className="mb-3">
              <label className="block text-sm font-medium mb-1">Faculty Code</label>
              <input type="text" value={facultyCode} onChange={(e) => setFacultyCode(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="e.g. ENG" required />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Faculty Name</label>
              <input type="text" value={facultyName} onChange={(e) => setFacultyName(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="e.g. Engineering" required />
            </div>
            <button type="submit"
              className="bg-purple-600 text-white px-5 py-2 rounded-lg text-sm hover:bg-purple-700">
              ADD FACULTY
            </button>
          </form>
        </div>

        <h2 className="text-lg font-semibold mb-3">Existing Faculties</h2>
        {faculties.length === 0 ? (
          <p className="text-gray-500 text-sm">No faculties added yet.</p>
        ) : (
          <table className="w-full text-sm border rounded-lg overflow-hidden">
            <thead className="bg-gray-100 dark:bg-gray-700">
              <tr>
                <th className="text-left px-4 py-2">Code</th>
                <th className="text-left px-4 py-2">Name</th>
              </tr>
            </thead>
            <tbody>
              {faculties.map((f, i) => (
                <tr key={i} className="border-t">
                  <td className="px-4 py-2">{f.facultyCode}</td>
                  <td className="px-4 py-2">{f.facultyName}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Faculty;
