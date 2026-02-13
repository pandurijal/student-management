import { Student } from "../types/Student";

function StudentCard({ student, onEdit, onDelete }: { 
    student: Student, 
    onEdit: (student: Student) => void, 
    onDelete: (id: number) => void 
}) {
    // Get initials for avatar
    const initials = student.name
        .split(' ')
        .map(n => n[0])
        .slice(0, 2)
        .join('')
        .toUpperCase();

    return (
        <div className="student-card">
            <div className="card-header">
                <div className="student-info">
                    <h3>{student.name}</h3>
                    <p className="student-nim">{student.nim}</p>
                </div>
                <div className="student-avatar">
                    {initials}
                </div>
            </div>
            
            <div style={{ marginBottom: '1rem', color: '#4b5563', fontSize: '0.9rem' }}>
               <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                   <span>Status:</span>
                   <span style={{ 
                       fontWeight: 500, 
                       color: student.status === 'active' ? '#059669' : 
                              student.status === 'graduated' ? '#2563eb' : '#dc2626',
                       textTransform: 'capitalize'
                   }}>
                       {student.status}
                   </span>
               </div>
               {/* Add more details here if available in Student type, e.g. GPA */}
            </div>

            <div className="card-actions">
                <button className="btn-secondary" onClick={() => onEdit(student)}>Edit</button>
                <button className="btn-danger" onClick={() => onDelete(student.id)}>Delete</button>
            </div>
        </div>
    )
}

export default StudentCard;
