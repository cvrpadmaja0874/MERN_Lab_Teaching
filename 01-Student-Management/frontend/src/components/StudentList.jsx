
function StudentList({ students, onDeleteStudent, onEditStudent }) {

    return (
        <section className="student-list">

            <h2>Student Records</h2>

            <table>
                <thead>
                    <tr>
                        <th>Roll Number</th>
                        <th>Name</th>
                        <th>Course</th>
                        <th>Year</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {students.map((student) => (
                        <tr key={student.rollNumber}>
                            <td>{student.rollNumber}</td>
                            <td>{student.name}</td>
                            <td>{student.course}</td>
                            <td>{student.year}</td>
                            <td>
                                <button
                                    onClick={() => onEditStudent(student)}
                                >
                                    Edit
                                </button>

                                {' '}

                                <button
                                    onClick={() => {
                                        const confirmed = window.confirm(
                                            `Are you sure you want to delete ${student.name}?`
                                        )

                                        if (confirmed) {
                                            onDeleteStudent(student._id)
                                        }
                                    }}
                                    >
                                    Delete
                                </button>
                                
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </section>
    )
}

export default StudentList