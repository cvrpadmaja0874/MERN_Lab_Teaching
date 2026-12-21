
import { useState, useEffect } from 'react'

function StudentForm({ onAddStudent, editingStudent, onUpdateStudent }) {

    const [formData, setFormData] = useState({
        rollNumber: '',
        name: '',
        course: '',
        year: ''
    })

    useEffect(() => {
        if (editingStudent) {
            setFormData({
                rollNumber: editingStudent.rollNumber,
                name: editingStudent.name,
                course: editingStudent.course,
                year: String(editingStudent.year)
            })
        }
    }, [editingStudent])

    const handleChange = (event) => {
        const { name, value } = event.target

        setFormData({
            ...formData,
            [name]: value
        })
    }

    const handleSubmit = (event) => {
        event.preventDefault()

        const studentData = {
            ...formData,
            year: Number(formData.year)
        }

        if (editingStudent) {
            onUpdateStudent(studentData)
        } else {
            onAddStudent(studentData)
        }

        setFormData({
            rollNumber: '',
            name: '',
            course: '',
            year: ''
        })
    }

    return (
        <section className="student-form">

            <h2>
                {editingStudent ? 'Edit Student' : 'Add New Student'}
            </h2>

            <form onSubmit={handleSubmit}>

                <div className="form-group">
                    <label>Roll Number</label>
                    <input
                        type="text"
                        name="rollNumber"
                        value={formData.rollNumber}
                        onChange={handleChange}
                        placeholder="Enter roll number"
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Student Name</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter student name"
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Course</label>
                    <input
                        type="text"
                        name="course"
                        value={formData.course}
                        onChange={handleChange}
                        placeholder="Enter course"
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Year</label>
                    <select
                        name="year"
                        value={formData.year}
                        onChange={handleChange}
                        required
                    >
                        <option value="" disabled>
                            Select year
                        </option>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                    </select>
                </div>

                <button type="submit">
                    {editingStudent ? 'Update Student' : 'Add Student'}
                </button>

            </form>

        </section>
    )
}

export default StudentForm