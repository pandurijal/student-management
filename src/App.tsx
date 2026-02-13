import { useEffect, useState } from 'react';
import './App.css';
import Header from './components/Header';
import StudentCard from './components/StudentCard';
import AddStudentForm from './components/AddStudentForm';
import { Student } from './types/Student';
import { studentsApi } from './services/api';

import { students } from './data/mockData';


function App() {
  const [masterStudents, setMasterStudents] = useState(students);
  const [dataStudents, setDataStudents] = useState(students);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [editStudent, setEditStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await studentsApi.getStudents();
      const data = response.data.map((student: Student) => ({
        ...student,
        id: student?._id
      }));
      setMasterStudents(data);
      setDataStudents(data);
    } catch (error) {
      console.error("Error fetching students:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchStudents();
  }, []);

  useEffect(() => {
    const filteredStudents = masterStudents.filter((student) =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.nim.toLowerCase().includes(searchTerm.toLowerCase())
    );

    setDataStudents(filteredStudents);
  }, [searchTerm])
  
  useEffect(() => {
    const filteredStudents = masterStudents.filter((student) =>
      student.status === statusFilter
    );

    if (statusFilter === "") {
      setDataStudents(masterStudents);
      return;
    }

    setDataStudents(filteredStudents);
  }, [statusFilter])

  const handleAddStudent = async (student: Omit<Student, 'id'>) => {
    try {
      const response = await studentsApi.createStudent(student);
      
      if (response) {
        fetchStudents();
        setShowAddForm(false);
      }
    } catch (error) {
      console.error("Error adding student:", error);
    }
  };

  const handleEditStudent = (student: Student) => {
    setShowEditForm(true);
    setEditStudent(student);
  }

  const submitEditStudent = async (student: Student) => {
    console.log("submit edit", student)
    try {
      const response = await studentsApi.updateStudent(String(student.id), student);

      if (response) {
        fetchStudents();
        setShowEditForm(false);
        setEditStudent(null);
      }
      
    } catch (error) {
      console.error("Error updating student:", error);
    }
  }

  const handleDeleteStudent = async (id: number) => {
    if(!window.confirm("Delete this student?")) {
      return;
    }

    try {
      const response = await studentsApi.deleteStudent(String(id))

      if (response) {
        fetchStudents();
      }
    } catch (error) {
      console.error("Error deleting student:", error);
    }
  }

  return (
    <div className="App">
      <Header />
      <main className="main-content">
        <div className="controls-container">
          <input 
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            type="text" 
            placeholder="Search by name or NIM..." 
          />
          <select 
            className="status-select"
            value={statusFilter} 
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="graduated">Graduated</option>
            <option value="dropout">Drop-Out</option>
          </select>
          <button className="btn-primary" onClick={() => setShowAddForm(true)}>
            + Add New Student
          </button>
        </div>

        <div className="student-grid">
          {loading ? (
            <div>
              <p>Loading students...</p>
            </div>
          ) : 
          dataStudents.length === 0 ? (
            <div className="empty-state">
              <p>No students found matching your criteria.</p>
            </div>
          ) : (
            dataStudents.map((student) => (
              <StudentCard 
                key={student.nim} 
                student={student} 
                onEdit={handleEditStudent} 
                onDelete={handleDeleteStudent} 
              />
            ))
          )}
        </div>

        {showAddForm && 
          <AddStudentForm 
            onAdd={handleAddStudent} 
            onEdit={() => {}}
            onCancel={() => setShowAddForm(false)}
          />
        }

        {showEditForm && editStudent &&
          <AddStudentForm
            isEdit={true}
            initialData={editStudent}
            onEdit={submitEditStudent}
            onAdd={() => {}} // Not used in edit mode
            onCancel={() => {
              setShowEditForm(false);
              setEditStudent(null);
            }}
          />
        }
      </main>
    </div>
  );
}

export default App;
