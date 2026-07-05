import { createContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import type { Student } from "../types/Student";

interface StudentContextType {
  students: Student[];
  addStudent: (student: Student) => void;
  deleteStudent: (id: number) => void;
  updateStudent: (student: Student) => void;
}

export const StudentContext = createContext<StudentContextType>({
  students: [],
  addStudent: () => {},
  deleteStudent: () => {},
  updateStudent: () => {},
});

interface Props {
  children: ReactNode;
}

export const StudentProvider = ({ children }: Props) => {
  const [students, setStudents] = useState<Student[]>(() => {
    const data = localStorage.getItem("students");
    return data ? JSON.parse(data) : [];
  });

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const addStudent = (student: Student) => {
    setStudents([...students, student]);
  };

  const deleteStudent = (id: number) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  const updateStudent = (updatedStudent: Student) => {
    setStudents(
      students.map((student) =>
        student.id === updatedStudent.id ? updatedStudent : student
      )
    );
  };

  return (
    <StudentContext.Provider
      value={{
        students,
        addStudent,
        deleteStudent,
        updateStudent,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
};