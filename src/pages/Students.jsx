import React, { useState, useEffect } from 'react';
import StudentCard from '../components/StudentCard';
import './Students.css';

const Students = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Using JSONPlaceholder API for user data (students)
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        
        if (!response.ok) {
          throw new Error('Failed to fetch students');
        }
        
        const data = await response.json();
        
        // Transform API data to match our student structure
        const studentData = data.map(user => ({
          id: user.id,
          name: user.name,
          email: user.email,
          country: user.address?.city || 'Unknown',
          avatar: `https://i.pravatar.cc/150?img=${user.id}`,
          phone: user.phone,
          website: user.website,
          company: user.company?.name
        }));
        
        setStudents(studentData);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  if (loading) {
    return <div className="loading">Loading students...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  return (
    <div className="students-page">
      <div className="page-header">
        <h1>Students Directory</h1>
        <p>Total Students: {students.length}</p>
      </div>

      {students.length === 0 ? (
        <div className="no-students card">
          <h2>No Students Found</h2>
          <p>There are no students to display at the moment.</p>
        </div>
      ) : (
        <div className="students-grid grid">
          {students.map(student => (
            <StudentCard key={student.id} student={student} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Students;