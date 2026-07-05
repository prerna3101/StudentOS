import { useContext, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  IoPeopleOutline,
  IoBookOutline,
  IoCalendarOutline,
  IoPersonAddOutline,
  IoTrendingUpOutline,
} from "react-icons/io5";

import { StudentContext } from "../context/StudentContext";

const Dashboard = () => {
  const { students } = useContext(StudentContext);

  const now = Date.now();
  const monthAgo = now - 30 * 24 * 60 * 60 * 1000;
  const weekAgo = now - 7 * 24 * 60 * 60 * 1000;

  const addedThisMonth = students.filter((s) => s.id >= monthAgo).length;
  const addedThisWeek = students.filter((s) => s.id >= weekAgo).length;
  const uniqueCourses = new Set(students.map((s) => s.course)).size;
  const averageAge =
    students.length > 0
      ? (students.reduce((sum, s) => sum + s.age, 0) / students.length).toFixed(1)
      : "0";

  const stats = [
    {
      label: "Total Students",
      value: students.length,
      change: `+${addedThisMonth} this month`,
      icon: IoPeopleOutline,
      iconBg: "bg-primary/10 text-primary",
      trend: addedThisMonth > 0,
    },
    {
      label: "Courses",
      value: uniqueCourses,
      change: "Active programs",
      icon: IoBookOutline,
      iconBg: "bg-accent/10 text-accent",
      trend: false,
    },
    {
      label: "Average Age",
      value: averageAge,
      change: "Years",
      icon: IoCalendarOutline,
      iconBg: "bg-success/10 text-success",
      trend: false,
    },
    {
      label: "New Admissions",
      value: addedThisWeek,
      change: "This week",
      icon: IoPersonAddOutline,
      iconBg: "bg-warning/10 text-warning",
      trend: addedThisWeek > 0,
    },
  ];

  return (
    <div className="mx-auto max-w-7xl animate-fade-in space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-accent">Dashboard Overview</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-text-primary">
            Welcome back 👋
          </h1>
          <p className="mt-2 text-text-secondary">
            Monitor enrollment, courses, and student activity at a glance.
          </p>
        </div>
        <Link
          to="/add"
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-all duration-300 hover:bg-primary-hover hover:shadow-xl hover:shadow-primary/30"
        >
          <IoPersonAddOutline className="text-lg" />
          Add Student
        </Link>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, change, icon: Icon, iconBg, trend }, i) => (
          <div
            key={label}
            className="group rounded-2xl border border-border bg-surface p-6 shadow-lg shadow-gray-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="flex items-start justify-between">
              <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${iconBg} transition-all duration-300 group-hover:scale-110`}>
                <Icon className="text-xl" />
              </div>
              {trend && (
                <span className="flex items-center gap-1 rounded-full bg-success/10 px-2 py-0.5 text-xs font-medium text-success">
                  <IoTrendingUpOutline />
                  Up
                </span>
              )}
            </div>
            <p className="mt-4 text-sm font-medium text-text-secondary">{label}</p>
            <p className="mt-1 text-3xl font-bold text-text-primary">{value}</p>
            <p className="mt-1 text-xs text-text-secondary">{change}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-border bg-surface p-6 shadow-lg shadow-gray-900/5">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-text-primary">Recent Students</h2>
          <Link
            to="/students"
            className="text-sm font-medium text-primary transition-all duration-300 hover:text-primary-hover"
          >
            View all →
          </Link>
        </div>

        {students.length === 0 ? (
          <div className="flex flex-col items-center py-12 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-background text-3xl text-text-secondary">
              <IoPeopleOutline />
            </div>
            <p className="text-text-secondary">No students yet. Add your first student!</p>
            <Link
              to="/add"
              className="mt-4 text-sm font-semibold text-primary transition-all duration-300 hover:text-primary-hover"
            >
              Add Student →
            </Link>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[...students]
              .sort((a, b) => b.id - a.id)
              .slice(0, 6)
              .map((student, i) => (
                <div
                  key={student.id}
                  className="flex items-center gap-4 rounded-2xl border border-border bg-background p-4 transition-all duration-300 hover:scale-[1.02] hover:border-primary/30 hover:shadow-md"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                    {student.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-text-primary">{student.name}</p>
                    <p className="truncate text-sm text-text-secondary">{student.course}</p>
                  </div>
                  <span className="rounded-full bg-success/10 px-2.5 py-0.5 text-xs font-medium text-success">
                    Active
                  </span>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
