import React, { useState, useEffect } from 'react';
import axios from 'axios';
import DashboardLayout from '../Layout/DashboardLayout';
import useAuth from '../hooks/useAuth';

const Programme = () => {
  const [programmes, setProgrammes] = useState([]);
  const [faculties, setFaculties] = useState([]);
  const [programmeCode, setProgrammeCode] = useState('');
  const [programmeName, setProgrammeName] = useState('');
  const [selectedFacultyName, setSelectedFacultyName] = useState('');
  const { auth } = useAuth();

  const authHeader = { headers: { Authorization: `Bearer ${auth.accessToken}` } };

  const fetchProgrammes = () => {
    axios.get('http://localhost:8080/api/programs', authHeader)
      .then(response => setProgrammes(response.data))
      .catch(error => console.error(`Error: ${error}`));
  };

  const fetchFaculties = () => {
    axios.get('http://localhost:8080/api/faculties', authHeader)
      .then(response => { setFaculties(response.data); if (response.data.length > 0) setSelectedFacultyName(response.data[0].facultyName); })
      .catch(error => console.error(`Error: ${error}`));
  };

  const addProgramme = (e) => {
    e.preventDefault();
    axios.post('http://localhost:8080/api/programs', { programmeCode, programmeName, facultyName: selectedFacultyName }, authHeader)
      .then(() => { alert('Programme added'); setProgrammeCode(''); setProgrammeName(''); fetchProgrammes(); })
      .catch(error => console.error(`Error: ${error}`));
  };

  useEffect(() => { fetchProgrammes(); fetchFaculties(); }, []);

  return (
    <DashboardLayout>
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-6">Programmes</h1>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 mb-6 max-w-md">
          <h2 className="text-lg font-semibold mb-4">Add Programme</h2>
          <form onSubmit={addProgramme}>
            <div className="mb-3">
              <label className="block text-sm font-medium mb-1">Programme Code</label>
              <input type="text" value={programmeCode} onChange={(e) => setProgrammeCode(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="e.g. BSC-CS" required />
            </div>
            <div className="mb-3">
              <label className="block text-sm font-medium mb-1">Programme Name</label>
              <input type="text" value={programmeName} onChange={(e) => setProgrammeName(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="e.g. BSc Computer Science" required />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Faculty</label>
              <select value={selectedFacultyName} onChange={(e) => setSelectedFacultyName(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 text-sm" required>
                <option value="">-- Select Faculty --</option>
                {faculties.map((f, i) => <option key={i} value={f.facultyName}>{f.facultyName}</option>)}
              </select>
            </div>
            <button type="submit" className="bg-purple-600 text-white px-5 py-2 rounded-lg text-sm hover:bg-purple-700">
              ADD PROGRAMME
            </button>
          </form>
        </div>

        <h2 className="text-lg font-semibold mb-3">Existing Programmes</h2>
        {programmes.length === 0 ? (
          <p className="text-gray-500 text-sm">No programmes added yet.</p>
        ) : (
          <table className="w-full text-sm border rounded-lg overflow-hidden">
            <thead className="bg-gray-100 dark:bg-gray-700">
              <tr>
                <th className="text-left px-4 py-2">Code</th>
                <th className="text-left px-4 py-2">Name</th>
                <th className="text-left px-4 py-2">Faculty</th>
              </tr>
            </thead>
            <tbody>
              {programmes.map((p, i) => (
                <tr key={i} className="border-t">
                  <td className="px-4 py-2">{p.programmeCode}</td>
                  <td className="px-4 py-2">{p.programmeName}</td>
                  <td className="px-4 py-2">{p.facultyName}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Programme;
