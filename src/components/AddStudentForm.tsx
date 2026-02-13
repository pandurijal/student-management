import React, { useState } from 'react';
import { Student } from '../types/Student';

interface AddStudentFormProps {
  onAdd: (student: Omit<Student, 'id'>) => void;  // Omit<> utility type - all properties except 'id'
  onCancel: () => void;
  initialData?: Student | null;
  isEdit?: boolean;
  onEdit: (student: Student) => void;
}

function AddStudentForm({ onAdd, onCancel, initialData, isEdit, onEdit }: AddStudentFormProps) {
  // Form state - all input fields
  const [formData, setFormData] = useState({
    nim: initialData?.nim || '',
    name: initialData?.name || '',
    email: initialData?.email || '',
    class: initialData?.class || '',
    year: initialData?.year || new Date().getFullYear(),  // Default to current year
    gpa: initialData?.gpa || 0,
    status: initialData?.status || 'active' as 'active' | 'graduated' | 'dropout'  // Type assertion for union type
  });

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();  // Prevent page reload (default form behavior)
    if(isEdit) {
      onEdit({ ...formData, id: initialData?.id || 0 });  // Call parent's onEdit function with form data
    } else {
      onAdd(formData);  // Call parent's onAdd function with form data
    }
    // Note: parent will close modal and reset form
  };

  // Handle input changes - works for all input types
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;  // Destructure name and value from input
    
    setFormData(prev => ({
      ...prev,  // Spread previous state (keep all other fields)
      [name]: name === 'year' || name === 'gpa' 
        ? parseFloat(value)   // Convert to number for year and gpa
        : value               // Keep as string for others
    }));
  };

  return (
    // Full-screen overlay (modal backdrop)
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',  // Semi-transparent black
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000  // Ensure modal is on top
    }}>
      {/* Modal content box */}
      <div style={{
        backgroundColor: 'white',
        padding: '32px',
        borderRadius: '12px',
        width: '90%',
        maxWidth: '500px',
        maxHeight: '90vh',
        overflow: 'auto',
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
      }}>
        <h2 style={{ marginTop: 0, marginBottom: '24px', color: '#1F2937' }}>
          {isEdit ? 'Edit' : 'Add New'} Student
        </h2>

        <form onSubmit={handleSubmit}>
          {/* NIM Field */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontWeight: '600',
              color: '#374151'
            }}>
              NIM <span style={{ color: '#EF4444' }}>*</span>
            </label>
            <input
              type="text"
              name="nim"
              value={formData.nim}
              onChange={handleChange}
              required
              placeholder="e.g., 22.11.4001"
              style={{
                width: '100%',
                padding: '10px 12px',
                border: '1px solid #D1D5DB',
                borderRadius: '6px',
                fontSize: '16px',
                outline: 'none',
                transition: 'border-color 0.2s'
              }}
            />
          </div>

          {/* Name Field */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontWeight: '600',
              color: '#374151'
            }}>
              Full Name <span style={{ color: '#EF4444' }}>*</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="e.g., Budi Santoso"
              style={{
                width: '100%',
                padding: '10px 12px',
                border: '1px solid #D1D5DB',
                borderRadius: '6px',
                fontSize: '16px',
                outline: 'none'
              }}
            />
          </div>

          {/* Email Field */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontWeight: '600',
              color: '#374151'
            }}>
              Email <span style={{ color: '#EF4444' }}>*</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="student@amikom.ac.id"
              style={{
                width: '100%',
                padding: '10px 12px',
                border: '1px solid #D1D5DB',
                borderRadius: '6px',
                fontSize: '16px',
                outline: 'none'
              }}
            />
          </div>

          {/* Class Field */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontWeight: '600',
              color: '#374151'
            }}>
              Class <span style={{ color: '#EF4444' }}>*</span>
            </label>
            <input
              type="text"
              name="class"
              value={formData.class}
              onChange={handleChange}
              required
              placeholder="IF-A, SI-B, etc."
              style={{
                width: '100%',
                padding: '10px 12px',
                border: '1px solid #D1D5DB',
                borderRadius: '6px',
                fontSize: '16px',
                outline: 'none'
              }}
            />
          </div>

          {/* Year and GPA - Side by Side */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr', 
            gap: '12px', 
            marginBottom: '16px' 
          }}>
            {/* Year Field */}
            <div>
              <label style={{ 
                display: 'block', 
                marginBottom: '8px', 
                fontWeight: '600',
                color: '#374151'
              }}>
                Year <span style={{ color: '#EF4444' }}>*</span>
              </label>
              <input
                type="number"
                name="year"
                value={formData.year}
                onChange={handleChange}
                required
                min="2000"
                max="2099"
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  border: '1px solid #D1D5DB',
                  borderRadius: '6px',
                  fontSize: '16px',
                  outline: 'none'
                }}
              />
            </div>

            {/* GPA Field */}
            <div>
              <label style={{ 
                display: 'block', 
                marginBottom: '8px', 
                fontWeight: '600',
                color: '#374151'
              }}>
                GPA <span style={{ color: '#EF4444' }}>*</span>
              </label>
              <input
                type="number"
                name="gpa"
                value={formData.gpa}
                onChange={handleChange}
                required
                min="0"
                max="4"
                step="0.01"
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  border: '1px solid #D1D5DB',
                  borderRadius: '6px',
                  fontSize: '16px',
                  outline: 'none'
                }}
              />
            </div>
          </div>

          {/* Status Dropdown */}
          <div style={{ marginBottom: '24px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontWeight: '600',
              color: '#374151'
            }}>
              Status <span style={{ color: '#EF4444' }}>*</span>
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '10px 12px',
                border: '1px solid #D1D5DB',
                borderRadius: '6px',
                fontSize: '16px',
                outline: 'none',
                backgroundColor: 'white',
                cursor: 'pointer'
              }}
            >
              <option value="active">Active</option>
              <option value="graduated">Graduated</option>
              <option value="dropout">Dropout</option>
            </select>
          </div>

          {/* Form Actions */}
          <div style={{ 
            display: 'flex', 
            gap: '12px', 
            justifyContent: 'flex-end' 
          }}>
            <button
              type="button"
              onClick={onCancel}
              style={{
                padding: '10px 24px',
                backgroundColor: '#6B7280',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '16px',
                fontWeight: '500'
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              style={{
                padding: '10px 24px',
                backgroundColor: '#028090',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '16px',
                fontWeight: '600'
              }}
            >
              Add Student
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddStudentForm;