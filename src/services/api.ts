import axios from 'axios';
import { Student } from '../types/Student';

const API_URL = "http://localhost:3000"

const api = axios.create({
    baseURL: API_URL,
    headers: {
        "Content-Type": "application/json",
    }
})

export const studentsApi = {
    getStudents: () => api.get("/students"),
    createStudent: (student: Omit<Student, 'id'>) => api.post("/students", student),
    updateStudent: (id: string, student: Omit<Student, 'id'>) => api.patch(`/students/${id}`, student),
    deleteStudent: (id: string) => api.delete(`/students/${id}`),
}