"use client";

import React, { useState } from "react";
import axios from "axios";
import ReviewQuestions from "../components/owncomp/ReviewQuestions";
import OwnerPreviewSection from "../components/owncomp/OwnerPreviewSection";
import QuestionDetails from "../components/owncomp/QuestionDetails";
import RegisterEmployee from "../components/owncomp/RegisterEmployee";
import QuestionFilterPanel from "../components/owncomp/QuestionFilterPanel";
import ExamCreator from "../components/owncomp/ExamCreator";
// Icons for the sidebar
import {
  LayoutDashboard,
  CheckCircle,
  XCircle,
  UserPlus,
  LogOut,
  Search,
  Bell,
  Settings,
  FileText,
} from "lucide-react";

// Update the state type definition (add after imports, before component)
type FilterState = {
  selectedclass: string;
  selectedsubject: string;
  selectedchapter: string;
  topic: string;
  examType: string;
  examYear: string;
  difficulty: string;
  timeTaking: string;
  searchText: string;
};

type Question = {
  questionId: number;
  questionText: string;
  questionImage: string | null;
  option0Text: string;
  option0Image: string | null;
  option1Text: string;
  option1Image: string | null;
  option2Text: string;
  option2Image: string | null;
  option3Text: string;
  option3Image: string | null;
  correctAnswers: number[];
  examType: string;
  examYear: string;
  selectedsubject: string;
  selectedchapter: string;
  topic: string;
  difficulty: string;
  timeTaking: string;
};

const OwnerDashboard = () => {
  const [activeTab, setActiveTab] = useState<
    "review" | "approved" | "rejected" | "register" | "filter" | "createExam"
  >("review");
  const [previewQuestion, setPreviewQuestion] = useState<any | null>(null);
  const [detailsQuestion, setDetailsQuestion] = useState<any | null>(null);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Add these new states after your existing useState declarations
  const [filteredQuestions, setFilteredQuestions] = useState<Question[]>([]);
  const [showExamCreator, setShowExamCreator] = useState(false);
  const [currentFilters, setCurrentFilters] = useState<FilterState | null>(
    null,
  );
  const [isSearching, setIsSearching] = useState(false);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 0,
    totalQuestions: 0,
    hasMore: false,
  });

  const handleLogout = () => {
    // Add your logout logic here (e.g., clearing tokens)
    console.log("Logging out...");
    window.location.href = "/login";
  };

  const handleApprove = async (questionId: number) => {
    try {
      await axios.patch("/api/owner/questions/status", {
        questionId,
        status: "approved",
      });
      setMessage({ type: "success", text: "Question approved successfully!" });
      setTimeout(() => setMessage(null), 3000);
      window.location.reload();
    } catch (error) {
      setMessage({ type: "error", text: "Error approving question" });
      setTimeout(() => setMessage(null), 3000);
    }
  };

  const handleReject = async (questionId: number) => {
    try {
      await axios.patch("/api/owner/questions/status", {
        questionId,
        status: "rejected",
      });
      setMessage({ type: "success", text: "Question rejected" });
      setTimeout(() => setMessage(null), 3000);
      window.location.reload();
    } catch (error) {
      setMessage({ type: "error", text: "Error rejecting question" });
      setTimeout(() => setMessage(null), 3000);
    }
  };
  // Add this function after handleReject and before return
  const handleFilterSearch = async (page = 1) => {
    if (!currentFilters) return;

    setIsSearching(true);
    try {
      const response = await axios.post("/api/filter/search", {
        ...currentFilters,
        page,
        limit: 20,
      });

      if (response.data.success) {
        setFilteredQuestions(response.data.data.questions);
        setPagination(response.data.data.pagination);
      }
    } catch (error) {
      console.error("Search failed:", error);
      setMessage({ type: "error", text: "Failed to search questions" });
      setTimeout(() => setMessage(null), 3000);
    } finally {
      setIsSearching(false);
    }
  };
  return (
    <div className="flex min-h-screen bg-[#F8F9FA] font-sans">
      {/* SIDEBAR */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col fixed h-full z-10">
        <div className="p-6 border-b border-gray-100">
          <h1 className="text-2xl font-black text-red-600 italic tracking-tighter">
            NTC OWNER
          </h1>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1">
          <p className="px-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">
            Main Menu
          </p>

          <button
            onClick={() => setActiveTab("review")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === "review" ? "bg-red-50 text-red-600 font-bold" : "text-gray-500 hover:bg-gray-50"}`}
          >
            <LayoutDashboard size={20} /> Review Queue
          </button>

          <button
            onClick={() => setActiveTab("approved")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === "approved" ? "bg-red-50 text-red-600 font-bold" : "text-gray-500 hover:bg-gray-50"}`}
          >
            <CheckCircle size={20} /> Approved
          </button>

          <button
            onClick={() => setActiveTab("rejected")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === "rejected" ? "bg-red-50 text-red-600 font-bold" : "text-gray-500 hover:bg-gray-50"}`}
          >
            <XCircle size={20} /> Rejected
          </button>

          <button
            onClick={() => setActiveTab("filter")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === "filter" ? "bg-red-50 text-red-600 font-bold" : "text-gray-500 hover:bg-gray-50"}`}
          >
            <Search size={20} /> Create Exam
          </button>

          <button
            onClick={() => setActiveTab("createExam")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === "createExam" ? "bg-red-50 text-red-600 font-bold" : "text-gray-500 hover:bg-gray-50"}`}
          >
            <FileText size={20} /> Create Exam
          </button>

          <div className="pt-4">
            <p className="px-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">
              Management
            </p>
            <button
              onClick={() => setActiveTab("register")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === "register" ? "bg-red-50 text-red-600 font-bold" : "text-gray-500 hover:bg-gray-50"}`}
            >
              <UserPlus size={20} /> Register Employe
            </button>
          </div>
        </nav>

        {/* BOTTOM SECTION */}
        <div className="p-4 border-t border-gray-100 space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-gray-50 rounded-xl transition-all text-sm">
            <Settings size={18} /> Settings
          </button>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl transition-all font-bold text-sm"
          >
            <LogOut size={18} /> Log Out
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 ml-64 p-8">
        <header className="flex justify-between items-center mb-10">
          <div>
            <div className="text-sm text-gray-400 font-medium">
              Dashboard /{" "}
              <span className="text-red-600 capitalize">{activeTab}</span>
            </div>
            <h2 className="text-3xl font-extrabold text-gray-900 mt-1 uppercase italic tracking-tight">
              {activeTab === "register"
                ? "Employee Registration"
                : activeTab === "filter"
                  ? "Filter Questions"
                  : activeTab === "createExam"
                    ? "Create Student Exam"
                    : `${activeTab} Questions`}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-gray-400 hover:bg-white rounded-full border border-transparent hover:border-gray-200 transition-all">
              <Bell size={20} />
            </button>
            <div className="h-8 w-8 rounded-full bg-red-600 flex items-center justify-center text-white font-bold text-xs cursor-pointer">
              AD
            </div>
          </div>
        </header>

        {/* Dynamic Content Rendering */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden min-h-[600px]">
          <div className="p-6">
            {message && (
              <div
                className={`mb-6 p-4 rounded-xl font-bold text-center ${
                  message.type === "success"
                    ? "bg-green-50 text-green-700"
                    : "bg-red-50 text-red-700"
                }`}
              >
                {message.text}
              </div>
            )}

            {activeTab === "review" && (
              <ReviewQuestions
                status="pending"
                onPreview={setPreviewQuestion}
                onShowDetails={setDetailsQuestion}
                onApprove={handleApprove}
                onReject={handleReject}
              />
            )}
            {activeTab === "approved" && (
              <ReviewQuestions
                status="approved"
                onPreview={setPreviewQuestion}
                onShowDetails={setDetailsQuestion}
                onReject={handleReject}
              />
            )}
            {activeTab === "rejected" && (
              <ReviewQuestions
                status="rejected"
                onPreview={setPreviewQuestion}
                onShowDetails={setDetailsQuestion}
              />
            )}
            {activeTab === "register" && (
              <div className="p-10">
                <RegisterEmployee />
              </div>
            )}

            {activeTab === "filter" && (
              <div className="space-y-6">
                <QuestionFilterPanel
                  onFilterChange={setCurrentFilters}
                  onSearch={() => handleFilterSearch(1)}
                  isLoading={isSearching}
                  filteredQuestions={filteredQuestions}
                  pagination={pagination}
                  onPageChange={handleFilterSearch}
                  onPreview={setPreviewQuestion}
                />
              </div>
            )}
            {activeTab === "createExam" && (
              <div className="p-6">
                <ExamCreator
                  onFilterChange={setCurrentFilters}
                  onSearch={() => handleFilterSearch(1)}
                  isLoading={isSearching}
                  filteredQuestions={filteredQuestions}
                  pagination={pagination}
                  onPageChange={handleFilterSearch}
                  onPreview={setPreviewQuestion}
                />
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Modals */}
      <OwnerPreviewSection
        question={previewQuestion}
        onClose={() => setPreviewQuestion(null)}
      />
      <QuestionDetails
        question={detailsQuestion}
        onClose={() => setDetailsQuestion(null)}
      />
    </div>
  );
};

export default OwnerDashboard;
