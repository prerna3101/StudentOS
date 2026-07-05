import { useContext, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  IoTrashOutline,
  IoPencilOutline,
  IoPeopleOutline,
  IoPersonAddOutline,
  IoGridOutline,
  IoListOutline,
  IoFunnelOutline,
  IoMailOutline,
  IoBookOutline,
  IoClose,
} from "react-icons/io5";
import { StudentContext } from "../context/StudentContext";
import type { Student } from "../types/Student";
import SearchBar from "./SearchBar";

type ViewMode = "cards" | "table";
type SortOption = "name" | "course";

const StudentList = () => {
  const { students, deleteStudent, updateStudent } = useContext(StudentContext);

  const [search, setSearch] = useState("");
  const [filterCourse, setFilterCourse] = useState("all");
  const [sortBy, setSortBy] = useState<SortOption>("name");
  const [viewMode, setViewMode] = useState<ViewMode>("table");
  const [deleteConfirm, setDeleteConfirm] = useState<Student | null>(null);
  const [editStudent, setEditStudent] = useState<Student | null>(null);
  const [editForm, setEditForm] = useState({ name: "", course: "", email: "" });

  const courses = useMemo(
    () => [...new Set(students.map((s) => s.course))].sort(),
    [students]
  );

  const filteredStudents = useMemo(() => {
    let result = [...students];

    if (search.trim()) {
      const query = search.toLowerCase();
      result = result.filter(
        (s) =>
          s.name.toLowerCase().includes(query) ||
          s.course.toLowerCase().includes(query) ||
          s.email.toLowerCase().includes(query)
      );
    }

    if (filterCourse !== "all") {
      result = result.filter((s) => s.course === filterCourse);
    }

    result.sort((a, b) =>
      sortBy === "name"
        ? a.name.localeCompare(b.name)
        : a.course.localeCompare(b.course)
    );

    return result;
  }, [students, search, filterCourse, sortBy]);

  const openEdit = (student: Student) => {
    setEditStudent(student);
    setEditForm({ name: student.name, course: student.course, email: student.email });
  };

  const handleEditSave = () => {
    if (!editStudent) return;
    updateStudent({ ...editStudent, ...editForm });
    setEditStudent(null);
  };

  const handleDelete = () => {
    if (deleteConfirm) {
      deleteStudent(deleteConfirm.id);
      setDeleteConfirm(null);
    }
  };

  const selectClass =
    "rounded-2xl border border-border bg-surface px-4 py-3 text-sm text-text-primary outline-none transition-all duration-300 focus:border-primary focus:ring-2 focus:ring-primary/20";

  return (
    <div className="mx-auto max-w-7xl animate-fade-in space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-accent">Student Records</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-text-primary">Students</h1>
          <p className="mt-2 text-text-secondary">
            Search, filter, and manage all enrolled students
          </p>
        </div>
        <Link
          to="/add"
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-all duration-300 hover:bg-primary-hover hover:shadow-xl"
        >
          <IoPersonAddOutline className="text-lg" />
          Add Student
        </Link>
      </div>

      <div className="rounded-2xl border border-border bg-surface p-6 shadow-lg shadow-gray-900/5">
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center">
          <SearchBar value={search} onChange={setSearch} />

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <IoFunnelOutline className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" />
              <select
                value={filterCourse}
                onChange={(e) => setFilterCourse(e.target.value)}
                aria-label="Filter by course"
                className={`${selectClass} appearance-none pl-10 pr-8`}
              >
                <option value="all">All Courses</option>
                {courses.map((course) => (
                  <option key={course} value={course}>
                    {course}
                  </option>
                ))}
              </select>
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort students"
              className={selectClass}
            >
              <option value="name">Sort by Name</option>
              <option value="course">Sort by Course</option>
            </select>

            <div className="flex rounded-2xl border border-border bg-background p-1">
              <button
                type="button"
                onClick={() => setViewMode("table")}
                className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-medium transition-all duration-300 ${
                  viewMode === "table"
                    ? "bg-primary text-white shadow-md"
                    : "text-text-secondary hover:text-text-primary"
                }`}
              >
                <IoListOutline />
                <span className="hidden sm:inline">Table</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("cards")}
                className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-medium transition-all duration-300 ${
                  viewMode === "cards"
                    ? "bg-primary text-white shadow-md"
                    : "text-text-secondary hover:text-text-primary"
                }`}
              >
                <IoGridOutline />
                <span className="hidden sm:inline">Cards</span>
              </button>
            </div>
          </div>
        </div>

        {students.length === 0 ? (
          <EmptyState />
        ) : filteredStudents.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-text-secondary">No matching students found.</p>
          </div>
        ) : viewMode === "cards" ? (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filteredStudents.map((student, i) => (
              <div
                key={student.id}
                className="group animate-scale-in rounded-2xl border border-border bg-background p-6 transition-all duration-300 hover:scale-[1.02] hover:border-primary/30 hover:shadow-xl"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <div className="mb-5 flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-base font-bold text-primary">
                      {student.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-semibold text-text-primary">{student.name}</h3>
                      <span className="mt-1 inline-flex rounded-full bg-success/10 px-2.5 py-0.5 text-xs font-medium text-success">
                        Active
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5 text-sm text-text-secondary">
                  <p className="flex items-center gap-2">
                    <IoBookOutline className="text-accent" />
                    {student.course}
                  </p>
                  <p className="flex items-center gap-2 truncate">
                    <IoMailOutline className="shrink-0 text-primary" />
                    {student.email}
                  </p>
                </div>

                <div className="mt-5 flex gap-2 border-t border-border pt-4">
                  <button
                    type="button"
                    onClick={() => openEdit(student)}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-warning/10 py-2 text-sm font-medium text-warning transition-all duration-300 hover:bg-warning hover:text-white"
                  >
                    <IoPencilOutline />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteConfirm(student)}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-danger/10 py-2 text-sm font-medium text-danger transition-all duration-300 hover:bg-danger hover:text-white"
                  >
                    <IoTrashOutline />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-border">
            <table className="w-full min-w-[700px] text-sm">
              <thead>
                <tr className="border-b border-border bg-background">
                  {["Name", "Course", "Email", "Status", "Actions"].map((col) => (
                    <th
                      key={col}
                      className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-text-secondary"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student, i) => (
                  <tr
                    key={student.id}
                    className={`border-b border-border transition-all duration-300 hover:bg-primary/5 ${
                      i % 2 === 0 ? "bg-surface" : "bg-background/60"
                    }`}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3 font-medium text-text-primary">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                          {student.name.charAt(0).toUpperCase()}
                        </span>
                        {student.name}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                        {student.course}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-text-secondary">{student.email}</td>
                    <td className="px-6 py-4">
                      <span className="rounded-full bg-success/10 px-3 py-1 text-xs font-medium text-success">
                        Active
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => openEdit(student)}
                          className="flex h-9 w-9 items-center justify-center rounded-xl bg-warning/10 text-warning transition-all duration-300 hover:bg-warning hover:text-white"
                          aria-label={`Edit ${student.name}`}
                        >
                          <IoPencilOutline />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteConfirm(student)}
                          className="flex h-9 w-9 items-center justify-center rounded-xl bg-danger/10 text-danger transition-all duration-300 hover:bg-danger hover:text-white"
                          aria-label={`Delete ${student.name}`}
                        >
                          <IoTrashOutline />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {deleteConfirm && (
        <Modal onClose={() => setDeleteConfirm(null)} title="Delete Student">
          <p className="text-sm text-text-secondary">
            Are you sure you want to delete <strong className="text-text-primary">{deleteConfirm.name}</strong>?
            This action cannot be undone.
          </p>
          <div className="mt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setDeleteConfirm(null)}
              className="rounded-2xl border border-border px-5 py-2.5 text-sm font-medium text-text-primary transition-all duration-300 hover:bg-background"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleDelete}
              className="rounded-2xl bg-danger px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:opacity-90"
            >
              Delete
            </button>
          </div>
        </Modal>
      )}

      {editStudent && (
        <Modal onClose={() => setEditStudent(null)} title="Edit Student">
          <div className="space-y-4">
            <FormField
              label="Name"
              value={editForm.name}
              onChange={(v) => setEditForm({ ...editForm, name: v })}
            />
            <FormField
              label="Course"
              value={editForm.course}
              onChange={(v) => setEditForm({ ...editForm, course: v })}
            />
            <FormField
              label="Email"
              value={editForm.email}
              onChange={(v) => setEditForm({ ...editForm, email: v })}
            />
          </div>
          <div className="mt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setEditStudent(null)}
              className="rounded-2xl border border-border px-5 py-2.5 text-sm font-medium transition-all duration-300 hover:bg-background"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleEditSave}
              className="rounded-2xl bg-primary px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:bg-primary-hover"
            >
              Save Changes
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
};

const EmptyState = () => (
  <div className="flex flex-col items-center py-16 text-center">
    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-background text-3xl text-text-secondary">
      <IoPeopleOutline />
    </div>
    <h3 className="text-lg font-semibold text-text-primary">No students yet</h3>
    <p className="mt-2 max-w-sm text-sm text-text-secondary">
      Get started by adding your first student to the system.
    </p>
    <Link
      to="/add"
      className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:bg-primary-hover"
    >
      <IoPersonAddOutline />
      Add Student
    </Link>
  </div>
);

const Modal = ({
  children,
  title,
  onClose,
}: {
  children: React.ReactNode;
  title: string;
  onClose: () => void;
}) => (
  <div className="fixed inset-0 z-[100] flex items-center justify-center bg-gray-900/50 p-4 backdrop-blur-sm">
    <div className="animate-scale-in w-full max-w-md rounded-2xl bg-surface p-6 shadow-xl">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-text-primary">{title}</h2>
        <button
          type="button"
          onClick={onClose}
          className="flex h-8 w-8 items-center justify-center rounded-xl text-text-secondary transition-all duration-300 hover:bg-background"
          aria-label="Close"
        >
          <IoClose />
        </button>
      </div>
      {children}
    </div>
  </div>
);

const FormField = ({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) => (
  <div>
    <label className="mb-1.5 block text-sm font-medium text-text-primary">{label}</label>
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none transition-all duration-300 focus:border-primary focus:ring-2 focus:ring-primary/20"
    />
  </div>
);

export default StudentList;
