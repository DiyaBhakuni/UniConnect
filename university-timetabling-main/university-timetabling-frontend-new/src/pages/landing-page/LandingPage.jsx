import React from "react";
import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-neutral-900 flex flex-col">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="logoTimetable.svg" alt="logo" className="w-8 h-8" />
            <span className="text-xl font-bold text-gray-900 dark:text-white">
              University Timetabling System
            </span>
          </div>
          <div className="flex gap-3">
            <Link
              to="/login"
              className="btn btn-primary bg-[#750fdb] border-0 text-white px-5 py-2 rounded-lg hover:opacity-90"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="btn btn-outline border-[#750fdb] text-[#750fdb] px-5 py-2 rounded-lg hover:bg-[#750fdb] hover:text-white"
            >
              Register
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-16 text-center">
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex items-center justify-center w-20 h-20 rounded-full bg-purple-100 dark:bg-purple-900">
            <svg className="w-10 h-10 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
            Smart University Timetabling
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
            Automatically generate conflict-free timetables for students, instructors, and rooms.
            Manage courses, sections, and schedules all in one place.
          </p>
          <Link
            to="/login"
            className="inline-block btn btn-primary bg-[#750fdb] border-0 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:opacity-90"
          >
            Get Started →
          </Link>
        </div>

        {/* Feature cards */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl w-full">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 text-left">
            <div className="text-purple-600 text-2xl mb-3">📅</div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Auto-Generate</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Generate full semester timetables with one click.</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 text-left">
            <div className="text-purple-600 text-2xl mb-3">👩‍🏫</div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Role-Based</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Separate views for students, instructors, and admins.</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 text-left">
            <div className="text-purple-600 text-2xl mb-3">🏫</div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Room Management</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Track rooms, capacities, and availability in real time.</p>
          </div>
        </div>
      </main>

      <footer className="text-center py-4 text-sm text-gray-400 dark:text-gray-600">
        © 2024 University Timetabling System · UniConnect
      </footer>
    </div>
  );
}
