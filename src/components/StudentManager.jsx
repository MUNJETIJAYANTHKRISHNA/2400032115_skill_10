import React, { useState } from 'react';
import './StudentManager.css';

const StudentManager = () => {
  const [students, setStudents] = useState([
    { id: '101', name: 'Alice Smith', course: 'Computer Science' },
    { id: '102', name: 'Bob Johnson', course: 'Mathematics' },
    { id: '103', name: 'Charlie Brown', course: 'Physics' },
    { id: '104', name: 'Diana Prince', course: 'Biology' },
    { id: '105', name: 'Evan Davis', course: 'Chemistry' },
  ]);

  const [newStudent, setNewStudent] = useState({ id: '', name: '', course: '' });

  const handleChange = (e) => {
    setNewStudent({ ...newStudent, [e.target.name]: e.target.value });
  };

  const handleAddStudent = () => {
    if (!newStudent.id || !newStudent.name || !newStudent.course) {
      alert("Please fill in all fields!");
      return;
    }
    setStudents([...students, newStudent]);
    setNewStudent({ id: '', name: '', course: '' }); // Clear input fields
  };

  const handleDeleteStudent = (idToRemove) => {
    setStudents(students.filter(student => student.id !== idToRemove));
  };

  return (
    <div className="manager-container">
      <h2>Academic Portal - Student Manager</h2>
      
      <div className="form-card">
        <h3>Add New Student</h3>
        <div className="input-group">
          <input 
            type="text" 
            name="id" 
            placeholder="Student ID" 
            value={newStudent.id} 
            onChange={handleChange} 
          />
          <input 
            type="text" 
            name="name" 
            placeholder="Full Name" 
            value={newStudent.name} 
            onChange={handleChange} 
          />
          <input 
            type="text" 
            name="course" 
            placeholder="Course Name" 
            value={newStudent.course} 
            onChange={handleChange} 
          />
          <button className="add-btn" onClick={handleAddStudent}>Add Student</button>
        </div>
      </div>

      <div className="list-card">
        <h3>Enrolled Students ({students.length})</h3>
        
        {students.length === 0 ? (
          <p className="no-data">No students available</p>
        ) : (
          <table className="student-table">
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Name</th>
                <th>Course</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>{student.name}</td>
                  <td>{student.course}</td>
                  <td>
                    <button 
                      className="delete-btn" 
                      onClick={() => handleDeleteStudent(student.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default StudentManager;
