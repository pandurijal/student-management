export interface Student {
    _id?: number;
    id: number;
    nim: string;
    name: string;
    email: string;
    class: string;
    year: number;
    gpa: number;
    status: 'active' | 'graduated' | 'dropout';
}