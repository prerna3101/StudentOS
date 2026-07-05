import { useContext, useState } from "react";
import {
  IoPersonOutline,
  IoCalendarOutline,
  IoBookOutline,
  IoMailOutline,
  IoPersonAddOutline,
  IoCheckmarkCircle,
} from "react-icons/io5";
import { StudentContext } from "../context/StudentContext";

const StudentForm = () => {
  const { addStudent } = useContext(StudentContext);

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = "Name is required";
    if (!age || Number(age) <= 0) newErrors.age = "Valid age is required";
    if (!course.trim()) newErrors.course = "Course is required";
    if (!email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      newErrors.email = "Invalid email format";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 500));

    addStudent({
      id: Date.now(),
      name: name.trim(),
      age: Number(age),
      course: course.trim(),
      email: email.trim(),
    });

    setName("");
    setAge("");
    setCourse("");
    setEmail("");
    setErrors({});
    setLoading(false);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3500);
  };

  const fields = [
    { id: "name", label: "Student Name", icon: IoPersonOutline, value: name, set: setName, type: "text" },
    { id: "age", label: "Age", icon: IoCalendarOutline, value: age, set: setAge, type: "number" },
    { id: "course", label: "Course", icon: IoBookOutline, value: course, set: setCourse, type: "text" },
    { id: "email", label: "Email Address", icon: IoMailOutline, value: email, set: setEmail, type: "email" },
  ];

  return (
    <>
      <div className="mx-auto w-full max-w-2xl animate-fade-in rounded-2xl border border-border bg-surface p-6 shadow-xl shadow-gray-900/5 sm:p-8">
        <div className="mb-8 flex items-center gap-4 border-b border-border pb-6">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-2xl text-primary">
            <IoPersonAddOutline />
          </div>
          <div>
            <h2 className="text-xl font-bold text-text-primary">Add New Student</h2>
            <p className="text-sm text-text-secondary">
              Fill in the details to enroll a new student
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            {fields.map(({ id, label, icon: Icon, value, set, type }) => (
              <div key={id} className="relative">
                <div className="relative">
                  <Icon className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-lg text-text-secondary" />
                  <input
                    id={id}
                    type={type}
                    value={value}
                    onChange={(e) => set(e.target.value)}
                    placeholder=" "
                    className={`peer w-full rounded-2xl border bg-background py-3.5 pl-11 pr-4 text-sm text-text-primary outline-none transition-all duration-300 focus:ring-2 ${
                      errors[id]
                        ? "border-danger focus:border-danger focus:ring-danger/20"
                        : "border-border focus:border-primary focus:ring-primary/20"
                    }`}
                  />
                  <label
                    htmlFor={id}
                    className="pointer-events-none absolute left-11 top-1/2 -translate-y-1/2 text-sm text-text-secondary transition-all duration-300 peer-focus:top-3 peer-focus:text-xs peer-focus:font-medium peer-focus:text-primary peer-[:not(:placeholder-shown)]:top-3 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:font-medium peer-[:not(:placeholder-shown)]:text-primary"
                  >
                    {label}
                  </label>
                </div>
                {errors[id] && (
                  <p className="mt-1.5 text-xs text-danger" role="alert">
                    {errors[id]}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-2xl bg-primary px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition-all duration-300 hover:bg-primary-hover hover:shadow-xl hover:shadow-primary/40 disabled:opacity-60"
            >
              {loading ? (
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              ) : (
                <IoPersonAddOutline className="text-lg" />
              )}
              Add Student
            </button>
          </div>
        </form>
      </div>

      {showToast && (
        <div className="fixed bottom-6 right-6 z-[100] flex animate-slide-up items-center gap-3 rounded-2xl border border-border bg-surface px-6 py-4 shadow-xl">
          <IoCheckmarkCircle className="text-2xl text-success" />
          <span className="text-sm font-semibold text-text-primary">
            Student added successfully!
          </span>
        </div>
      )}
    </>
  );
};

export default StudentForm;
