
import { useState, useEffect } from 'react'
import './App.css'

import Header from './components/Header'
import StudentForm from './components/StudentForm'
import StudentList from './components/StudentList'

import {
    getStudents,
    addStudent,
    updateStudent,
    deleteStudent
} from './services/studentService'

function App() {

    const [students, setStudents] = useState([])
    const [editingStudent, setEditingStudent] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    // Retrieve students from the backend
    const fetchStudents = async () => {
        try {
            setLoading(true)
            const data = await getStudents()
            setStudents(data)
            setError('')
        } catch (error) {
            setError('Unable to retrieve student records.')
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    // Load students when the component first renders
    useEffect(() => {
        fetchStudents()
    }, [])

    // Add student
    const handleAddStudent = async (newStudent) => {
        try {
            await addStudent(newStudent)
            await fetchStudents()
        } catch (error) {
            alert(
                error.response?.data?.message ||
                'Unable to add student.'
            )
        }
    }

    // Delete student
    const handleDeleteStudent = async (id) => {
        try {
            await deleteStudent(id)
            await fetchStudents()
        } catch (error) {
            alert('Unable to delete student.')
        }
    }

    // Select student for editing
    const handleEditStudent = (student) => {
        setEditingStudent(student)
    }

    // Update student
    const handleUpdateStudent = async (updatedStudent) => {
        try {
            await updateStudent(
                editingStudent._id,
                updatedStudent
            )

            setEditingStudent(null)
            await fetchStudents()
        } catch (error) {
            alert(
                error.response?.data?.message ||
                'Unable to update student.'
            )
        }
    }

    return (
        <div className="app-container">

            <Header />

            <main>
                <h2>Welcome to Student Management System</h2>

                <p>
                    This application helps manage student information
                    through a simple and user-friendly interface.
                </p>

                <StudentForm
                    onAddStudent={handleAddStudent}
                    editingStudent={editingStudent}
                    onUpdateStudent={handleUpdateStudent}
                />

                {loading && <p>Loading student records...</p>}

                {error && <p>{error}</p>}

                {!loading && !error && (
                    <StudentList
                        students={students}
                        onDeleteStudent={handleDeleteStudent}
                        onEditStudent={handleEditStudent}
                    />
                )}

            </main>

        </div>
    )
}

export default App