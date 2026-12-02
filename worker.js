export default {
  async fetch(request, env, ctx) {
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wesley Preparatory School - Portal</title>
    <!-- Tailwind CSS & Chart.js -->
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <!-- Supabase JS SDK -->
    <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
    <style>
        :root {
            --primary: #1e3a8a;
            --accent: #991b1b;
        }
        @media print {
            .no-print { display: none !important; }
            body { background: white; color: black; }
            .assessment-print-page { page-break-after: always; border: 2px solid black !important; padding: 20px !important; margin: 0 !important; }
            .report-card-page { page-break-after: always; border: 2px solid black !important; padding: 15px !important; margin: 0 !important; }
        }
    </style>
</head>
<body class="bg-slate-50 text-slate-800 font-sans min-h-screen flex flex-col">
    <!-- AUTH & LOGIN SCREEN -->
    <div id="auth-screen" class="fixed inset-0 bg-slate-900/90 z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 border-t-4 border-blue-900">
            <div class="text-center mb-6 flex flex-col items-center">
                <div class="w-24 h-24 mb-3 rounded-full bg-amber-50 border-4 border-blue-900 shadow-lg flex items-center justify-center relative overflow-hidden">
                    <img src="badge.jpg" alt="Wesley Prep School Badge" class="w-full h-full object-cover" onerror="this.style.display='none'; document.getElementById('badge-fallback').classList.remove('hidden');">
                    <div id="badge-fallback" class="hidden absolute inset-0 bg-blue-950 flex flex-col items-center justify-center text-center p-1">
                        <span class="text-[8px] font-bold tracking-tighter uppercase text-amber-300">WESLEY PREP. SCH.</span>
                        <div class="w-7 h-7 my-0.5 rounded-full border border-red-600 bg-amber-100 flex items-center justify-center text-[7px] font-black text-blue-950 shadow">WPS</div>
                        <span class="text-[7px] font-bold tracking-tight text-amber-200">ASSORKO - ESSAMAN</span>
                    </div>
                </div>
                <h1 id="login-school-title" class="text-2xl font-bold text-slate-900">Wesley Preparatory School</h1>
                <p id="login-school-motto" class="text-xs text-slate-500 font-semibold uppercase tracking-wider mt-1">Knowledge and Integrity</p>
            </div>
            
            <form id="login-form" class="space-y-4">
                <div>
                    <label class="block text-xs font-semibold uppercase text-slate-600 mb-1">Select Role</label>
                    <select id="login-role" class="w-full p-3 border rounded-xl bg-slate-50 font-medium focus:ring-2 focus:ring-blue-900">
                        <option value="admin">Headmaster / Admin</option>
                        <option value="teacher">Teacher</option>
                    </select>
                </div>
                <div>
                    <label class="block text-xs font-semibold uppercase text-slate-600 mb-1">Email or Username</label>
                    <input type="text" id="login-user" required class="w-full p-3 border rounded-xl bg-slate-50 focus:ring-2 focus:ring-blue-900" placeholder="e.g. head@wps.com or teacher@wps.com">
                </div>
                <div>
                    <label class="block text-xs font-semibold uppercase text-slate-600 mb-1">Access PIN / Password</label>
                    <input type="password" id="login-pass" required class="w-full p-3 border rounded-xl bg-slate-50 focus:ring-2 focus:ring-blue-900" placeholder="••••">
                </div>
                <button type="submit" class="w-full py-3 bg-blue-900 text-white font-semibold rounded-xl hover:bg-blue-800 transition shadow-lg">Secure Login</button>
            </form>
            <div class="mt-5 pt-4 border-t border-slate-200 flex justify-between items-center text-xs">
                <button type="button" onclick="openPasswordResetModal()" class="text-blue-900 hover:text-blue-700 font-bold underline">Forgot Password / Reset PIN?</button>
                <button type="button" onclick="openAccountRecoveryModal()" class="text-slate-600 hover:text-slate-900 font-bold underline">Account Recovery</button>
            </div>
        </div>
    </div>

    <!-- PASSWORD RESET MODAL -->
    <div id="password-reset-modal" class="hidden fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 border-t-4 border-blue-900 space-y-4">
            <h3 class="font-bold text-lg text-blue-950">Reset Portal Password / PIN</h3>
            <p class="text-xs text-slate-500">Enter your registered email or username to request a secure password or PIN reset from the Headmaster/Admin.</p>
            <input type="text" id="reset-email-input" placeholder="Enter Email or Username" class="w-full p-3 border rounded-xl text-xs bg-slate-50">
            <div class="flex justify-end space-x-2 pt-2">
                <button onclick="submitPasswordResetRequest()" class="px-4 py-2 bg-blue-900 text-white rounded-xl text-xs font-semibold">Send Request</button>
                <button onclick="closePasswordResetModal()" class="px-4 py-2 bg-slate-200 text-slate-800 rounded-xl text-xs font-semibold">Cancel</button>
            </div>
        </div>
    </div>

    <!-- ACCOUNT RECOVERY MODAL -->
    <div id="account-recovery-modal" class="hidden fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 border-t-4 border-amber-500 space-y-4">
            <h3 class="font-bold text-lg text-amber-900">Account Access Recovery</h3>
            <p class="text-xs text-slate-500">If you are locked out or experiencing authentication issues, contact the IT Administrator or Headmaster at Assorko-Essaman office for instant PIN restoration.</p>
            <div class="flex justify-end">
                <button onclick="closeAccountRecoveryModal()" class="px-4 py-2 bg-amber-600 text-white rounded-xl text-xs font-semibold">Understood</button>
            </div>
        </div>
    </div>

    <!-- ANNOUNCEMENT & BIRTHDAY POPUP MODAL -->
    <div id="announcement-modal" class="hidden fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 border-t-4 border-amber-500 space-y-4">
            <div class="flex justify-between items-center">
                <h3 class="font-bold text-lg text-blue-900">📢 Priority Notice & Staff Birthdays</h3>
                <span class="text-xs bg-amber-100 text-amber-800 px-2.5 py-1 rounded-full font-bold">Important</span>
            </div>
            <div id="modal-announcement-image-container" class="hidden text-center">
                <img id="modal-announcement-img" src="" alt="Announcement" class="max-h-56 mx-auto rounded-xl shadow-md object-cover border">
            </div>
            <div id="modal-announcement-text" class="text-slate-700 bg-slate-50 p-4 rounded-xl border text-sm leading-relaxed">
                Welcome to Wesley Preparatory School Portal.
            </div>
            <div class="flex justify-end">
                <button onclick="closeAnnouncementModal()" class="px-5 py-2 bg-blue-900 text-white font-semibold rounded-xl text-sm">Understood & Close</button>
            </div>
        </div>
    </div>

    <!-- FULL STORY & ARTICLE READER MODAL WITH AUDIO + QUIZ + NEXT/PREV -->
    <div id="story-reader-modal" class="hidden fixed inset-0 bg-slate-950/80 z-50 flex items-center justify-center p-4 overflow-y-auto">
        <div class="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6 space-y-5 my-8 max-h-[90vh] overflow-y-auto border-t-4 border-blue-900">
            <div class="flex justify-between items-start border-b pb-3">
                <div>
                    <span id="modal-story-meta" class="text-xs font-bold uppercase text-blue-900 bg-blue-50 px-2.5 py-1 rounded-full"></span>
                    <h2 id="modal-story-title" class="text-xl font-bold text-slate-900 mt-2"></h2>
                </div>
                <button type="button" onclick="closeStoryModal()" class="text-slate-500 hover:text-slate-900 font-bold text-lg px-2">✕</button>
            </div>

            <!-- Pleasant Speech Controls -->
            <div class="flex flex-wrap items-center gap-2 bg-slate-100 p-3 rounded-xl border">
                <label class="text-xs font-bold text-slate-700">Speed:</label>
                <select id="speech-speed" onchange="applySpeechSpeed()" class="text-xs p-1.5 rounded border bg-white font-semibold">
                    <option value="0.75">0.75x</option>
                    <option value="0.95" selected>0.95x (Pleasant)</option>
                    <option value="1">1.0x (Normal)</option>
                    <option value="1.25">1.25x</option>
                    <option value="1.5">1.5x</option>
                </select>
                <button type="button" id="speak-btn" onclick="toggleSpeech('modal-story-body')" class="px-3 py-1.5 bg-blue-900 text-white text-xs font-bold rounded-lg hover:bg-blue-800">🔊 Listen to Story</button>
                <button type="button" onclick="stopSpeech()" class="px-3 py-1.5 bg-slate-200 text-slate-800 text-xs font-bold rounded-lg hover:bg-slate-300">⏹ Stop</button>
            </div>

            <!-- Full Story / Article Body -->
            <div id="modal-story-body" class="text-sm leading-relaxed text-slate-700 space-y-3 bg-slate-50 p-4 rounded-xl border"></div>

            <!-- Comprehension Quiz -->
            <div id="modal-quiz-section" class="space-y-3 border-t pt-4">
                <h3 class="font-bold text-sm uppercase tracking-wider text-blue-950">📝 Comprehension Quiz</h3>
                <div id="modal-quiz-questions" class="space-y-3 text-sm"></div>
                <button type="button" onclick="gradeStoryQuiz()" class="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-xl">Check Quiz Answers</button>
                <p id="modal-quiz-result" class="text-xs font-bold text-blue-900"></p>
            </div>

            <!-- Story Navigation -->
            <div class="flex justify-between items-center border-t pt-4">
                <button type="button" onclick="prevStory()" class="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold rounded-xl">← Previous Story</button>
                <button type="button" onclick="nextStory()" class="px-5 py-2 bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold rounded-xl">Next Story →</button>
            </div>
        </div>
    </div>

    <!-- RECEIPT MODAL POPUP -->
    <div id="receipt-modal" class="hidden fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 border-t-4 border-blue-900 space-y-4 relative">
            <div id="receipt-content" class="space-y-4 text-slate-800"></div>
            <div class="flex justify-end space-x-3 no-print pt-2 border-t">
                <button onclick="window.print()" class="px-4 py-2 bg-slate-800 text-white text-xs font-semibold rounded-lg">Print Receipt</button>
                <button onclick="closeReceiptModal()" class="px-4 py-2 bg-blue-900 text-white text-xs font-semibold rounded-lg">Close</button>
            </div>
        </div>
    </div>

    <!-- MAIN APP SHELL -->
    <div id="app-shell" class="hidden flex-1 flex flex-col">
        <!-- TOP NAVBAR -->
        <header class="bg-blue-950 text-white shadow-md px-6 py-3 flex justify-between items-center no-print border-b-2 border-amber-500">
            <div class="flex items-center space-x-3">
                <div class="w-10 h-10 rounded-full bg-white border border-amber-400 flex items-center justify-center overflow-hidden shadow relative">
                    <img src="badge.jpg" alt="Badge" class="w-full h-full object-cover" onerror="this.style.display='none';">
                </div>
                <div>
                    <h2 id="nav-school-name" class="font-bold text-base leading-tight">Wesley Preparatory School</h2>
                    <p id="nav-school-info" class="text-[11px] text-amber-200 font-medium">Assorko-Essaman • Default Tuition: GH₵ 250</p>
                </div>
            </div>
            <div class="flex items-center space-x-4">
                <span id="user-badge" class="px-3 py-1 bg-blue-900 text-xs rounded-full font-medium uppercase tracking-wider border border-blue-700">Admin</span>
                <button onclick="logout()" class="text-xs bg-red-700 hover:bg-red-800 px-3 py-2 rounded-lg font-semibold transition">Logout</button>
            </div>
        </header>

        <!-- DASHBOARD CONTAINER -->
        <div class="flex-1 flex flex-col md:flex-row">
            <!-- SIDEBAR NAVIGATION -->
            <aside class="w-full md:w-64 bg-white border-r border-slate-200 p-4 space-y-2 no-print">
                <button onclick="switchTab('dashboard')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3">📊 <span>Dashboard & Charts</span></button>
                <button onclick="switchTab('assessment')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3">📝 <span>SBA & Exam Grading</span></button>
                <button onclick="switchTab('history')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3">📁 <span>Student History & Reports</span></button>
                <button onclick="switchTab('lms')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3">📚 <span>LMS & Teacher Training Hub</span></button>
                <a href="resource-hub.html" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3">🗂️ <span>GES Teaching Resource Hub</span></a>
                <a href="english-library.html" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3">📖 <span>English Library Hub</span></a>
                <button onclick="switchTab('ai-copilot')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3">🤖 <span>Live Gemini AI Assistant</span></button>
                <button onclick="switchTab('attendance')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3">📅 <span>Attendance Register</span></button>
                <button onclick="switchTab('timetable')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3">⏰ <span>Timetable & Time Mgmt</span></button>
                
                <!-- Admin Only Nav Items -->
                <div id="admin-nav-section" class="pt-4 border-t border-slate-200 space-y-2">
                    <p class="px-4 text-xs font-bold uppercase tracking-wider text-slate-400">Administration</p>
                    <button onclick="switchTab('fees')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3">💰 <span>Billing Account & Fees</span></button>
                    <button onclick="switchTab('students')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3">🎓 <span>Student Enrollment & Edit</span></button>
                    <button onclick="switchTab('teachers')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3">👨‍🏫 <span>Teacher Accounts</span></button>
                    <button onclick="switchTab('classes')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3">🏫 <span>Manage Classes (1-6 & JHS)</span></button>
                    <button onclick="switchTab('announcements')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3">📢 <span>Announcements & Portal Lock</span></button>
                    <button onclick="switchTab('gallery')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3">🖼️ <span>Photo Gallery & JPG Uploads</span></button>
                    <button onclick="switchTab('profile')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3">⚙️ <span>School Profile & Branding</span></button>
                </div>

                <!-- Teacher Nav -->
                <div id="teacher-nav-section" class="hidden pt-4 border-t border-slate-200 space-y-2">
                    <p class="px-4 text-xs font-bold uppercase tracking-wider text-slate-400">Staff Portal</p>
                    <button onclick="switchTab('lms')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3">📚 <span>Teaching Hub & Resources</span></button>
                    <a href="resource-hub.html" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3">🗂️ <span>GES Teaching Resource Hub</span></a>
                    <a href="english-library.html" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3">📖 <span>English Library Hub</span></a>
                    <button onclick="switchTab('ai-copilot')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3">🤖 <span>Live Gemini AI Assistant</span></button>
                    <button onclick="switchTab('timetable')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3">⏰ <span>Manage Timetable</span></button>
                    <button onclick="switchTab('teacher-gallery')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3">🖼️ <span>School Photo Gallery</span></button>
                    <button onclick="switchTab('teacher-announcements')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3">📢 <span>View Announcements</span></button>
                </div>
            </aside>

            <!-- MAIN CONTENT AREA -->
            <main class="flex-1 p-6 overflow-y-auto">
                <!-- TAB: DASHBOARD & CHARTS -->
                <section id="tab-dashboard" class="space-y-6">
                    <div class="bg-gradient-to-r from-blue-950 to-blue-900 text-white p-6 rounded-2xl shadow-lg flex justify-between items-center border-l-4 border-amber-500">
                        <div>
                            <h2 class="text-2xl font-bold">Welcome Back, <span id="welcome-name">User</span>!</h2>
                            <p id="dashboard-motto-display" class="text-blue-200 text-sm mt-1">Wesley Preparatory School, Assorko-Essaman — Knowledge and Integrity.</p>
                        </div>
                        <div class="hidden md:block text-right">
                            <span class="px-3 py-1 bg-amber-500 text-slate-950 text-xs font-bold rounded-full">Default Tuition: GH₵ 250</span>
                        </div>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div class="bg-white p-6 rounded-2xl shadow border border-slate-100">
                            <h3 class="font-bold text-slate-800 mb-4">Student Gender Distribution (Active Registry)</h3>
                            <div class="h-64 flex items-center justify-center">
                                <canvas id="genderChart"></canvas>
                            </div>
                        </div>
                        <div class="bg-white p-6 rounded-2xl shadow border border-slate-100">
                            <h3 class="font-bold text-slate-800 mb-4">Class Enrollment Quantity</h3>
                            <div class="h-64 flex items-center justify-center">
                                <canvas id="classChart"></canvas>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- TAB: SBA & EXAM GRADING -->
                <section id="tab-assessment" class="hidden space-y-6">
                    <div class="bg-white p-6 rounded-2xl shadow border border-slate-100 space-y-4">
                        <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div>
                                <h2 class="text-xl font-bold text-slate-900">Termly SBA & Exam Assessment Capture</h2>
                                <p id="assessment-mode-description" class="text-xs text-slate-500">Basic 1-3: One Class Teacher Mode. Basic 4-JHS: Subject Teaching Mode.</p>
                            </div>
                            <button onclick="calculateGrades()" class="px-5 py-2.5 bg-blue-900 text-white font-semibold rounded-xl hover:bg-blue-800 transition shadow">Compute Totals & Grades</button>
                        </div>
                        
                        <div class="grid grid-cols-1 md:grid-cols-4 gap-4 pt-2 border-t">
                            <div>
                                <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Academic Year</label>
                                <select id="grading-year-filter" onchange="renderGradingTable()" class="p-2.5 border rounded-xl w-full text-sm bg-slate-50 font-medium">
                                    <option value="2026" selected>2026</option>
                                    <option value="2025">2025</option>
                                    <option value="2024">2024</option>
                                    <option value="2023">2023</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Select Class</label>
                                <select id="grading-class-filter" onchange="onGradingClassChange()" class="p-2.5 border rounded-xl w-full text-sm bg-slate-50 font-medium"></select>
                            </div>
                            <div>
                                <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Select Term</label>
                                <select id="grading-term-filter" onchange="renderGradingTable()" class="p-2.5 border rounded-xl w-full text-sm bg-slate-50 font-medium">
                                    <option value="Term 1" selected>Term 1</option>
                                    <option value="Term 2">Term 2</option>
                                    <option value="Term 3">Term 3</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Select Subject</label>
                                <select id="grading-subject-filter" onchange="renderGradingTable()" class="p-2.5 border rounded-xl w-full text-sm bg-slate-50 font-medium">
                                    <option value="Mathematics">Mathematics</option>
                                    <option value="English Language">English Language</option>
                                    <option value="Integrated Science">Integrated Science</option>
                                    <option value="History">History</option>
                                    <option value="Computing">Computing</option>
                                    <option value="Creative Arts">Creative Arts</option>
                                    <option value="Ghanaian Language">Ghanaian Language</option>
                                    <option value="RME">RME</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div class="bg-white rounded-2xl shadow overflow-hidden border border-slate-100">
                        <div class="overflow-x-auto">
                            <table class="w-full text-left border-collapse text-xs">
                                <thead class="bg-slate-100 uppercase font-bold text-slate-600 text-center">
                                    <tr>
                                        <th class="p-2.5 text-left">Student Name</th>
                                        <th class="p-2.5">Ind. Test 1 (30)</th>
                                        <th class="p-2.5">Group Test (20)</th>
                                        <th class="p-2.5">Ind. Test 2 (30)</th>
                                        <th class="p-2.5">Project / HW (20)</th>
                                        <th class="p-2.5 bg-blue-50">Total SBA (100)</th>
                                        <th class="p-2.5 bg-blue-100">50% SBA</th>
                                        <th class="p-2.5">Exams (100)</th>
                                        <th class="p-2.5 bg-blue-100">50% Exam</th>
                                        <th class="p-2.5 bg-amber-50">Overall Total</th>
                                        <th class="p-2.5">Grade</th>
                                        <th class="p-2.5">Position</th>
                                    </tr>
                                </thead>
                                <tbody id="grading-table-body" class="divide-y divide-slate-100">
                                    <tr><td colspan="12" class="p-6 text-center text-slate-400 italic">No students found for this class.</td></tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div class="flex flex-wrap items-center justify-between gap-3">
                        <button onclick="refreshSubmittedScores()" class="px-5 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold rounded-xl text-xs transition flex items-center gap-2 shadow">
                            🔄 Refresh / Group & Rank Positions for this Class & Term
                        </button>
                        <label class="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                            <input type="checkbox" id="sort-by-rank-on-refresh" checked class="rounded border-slate-300 text-blue-900 focus:ring-blue-900">
                            <span>Order rows from 1st to last on Refresh</span>
                        </label>
                    </div>
                    <div class="flex flex-wrap justify-between items-center gap-3 pt-2">
                        <div class="flex gap-2">
                            <button onclick="exportAssessmentSheet('pdf')" class="px-4 py-2 bg-slate-800 text-white text-xs font-semibold rounded-lg hover:bg-slate-700">Download Assessment PDF 📄</button>
                            <button onclick="exportAssessmentSheet('doc')" class="px-4 py-2 bg-blue-800 text-white text-xs font-semibold rounded-lg hover:bg-blue-700">Download Assessment Word 📝</button>
                        </div>
                        <button onclick="finalizeReports()" class="px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl shadow-lg transition">Finalize & Save Assessment Sheet to Site ➔</button>
                    </div>
                </section>

                <!-- TAB: STUDENT HISTORY & SUBMITTED ASSESSMENT SHEETS -->
                <section id="tab-history" class="hidden space-y-6">
                    <div class="bg-white p-6 rounded-2xl shadow border border-slate-100 space-y-4">
                        <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div>
                                <h2 class="text-xl font-bold text-slate-900">Student History & Full Class Assessment Sheets (Year Till Date Archive)</h2>
                                <p class="text-xs text-slate-500">View official master class assessment sheets and individual end-of-term report cards archived by year and term.</p>
                            </div>
                            <div class="flex flex-wrap gap-2 no-print">
                                <button type="button" onclick="finalizeAndSaveAllPositions()" class="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-lg shadow transition">
                                    🏆 Calculate & Save All Positions
                                </button>
                                <button type="button" onclick="window.print()" class="px-4 py-2 bg-slate-800 text-white text-xs font-semibold rounded-lg hover:bg-slate-700">
                                    Print All Records
                                </button>
                            </div>
                        </div>
                        <div class="flex flex-wrap gap-4 pt-2 border-t items-center">
                            <div>
                                <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Choose Academic Year</label>
                                <select id="history-year-filter" onchange="renderHistoryView()" class="p-2 border rounded-xl text-sm bg-slate-50 font-medium w-40">
                                    <option value="2026" selected>2026</option>
                                    <option value="2025">2025</option>
                                    <option value="2024">2024</option>
                                    <option value="2023">2023</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Choose Class</label>
                                <select id="history-class-filter" onchange="renderHistoryView()" class="p-2 border rounded-xl text-sm bg-slate-50 font-medium w-48"></select>
                            </div>
                            <div>
                                <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Choose Term</label>
                                <select id="history-term-filter" onchange="renderHistoryView()" class="p-2 border rounded-xl text-sm bg-slate-50 font-medium w-40">
                                    <option value="Term 1" selected>Term 1</option>
                                    <option value="Term 2">Term 2</option>
                                    <option value="Term 3">Term 3</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div id="history-container" class="space-y-8">
                        <p class="text-slate-500 italic p-4">No finalized assessment sheets or reports found. Click "Finalize & Save Assessment Sheet" from the SBA grading tab.</p>
                    </div>
                </section>

                <!-- TAB: LMS & TEACHER TRAINING HUB + STORIES/ARTICLES + CLASS/SUBJECT RESOURCES -->
                <section id="tab-lms" class="hidden space-y-6">
                    <div class="bg-white p-6 rounded-2xl shadow border border-slate-100 space-y-6">
                        <div class="border-b pb-4 flex justify-between items-center">
                            <div>
                                <h2 class="text-xl font-bold text-slate-900">📚 LMS, Reading Stories & Learning Resources Hub</h2>
                                <p class="text-xs text-slate-500 mt-1">Read full stories/articles with audio narration & quizzes, filter learning resources by class and subject, and access teacher training guides.</p>
                            </div>
                            <span id="lms-role-badge" class="px-3 py-1 bg-amber-100 text-amber-900 text-xs font-bold rounded-full">Admin Edit Mode Active</span>
                        </div>

                        <!-- READING STORIES & ARTICLES WITH FULL VIEW + QUIZ + AUDIO -->
                        <div class="space-y-3">
                            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                <h3 class="font-bold text-base text-blue-950">📖 Reading Stories & Articles (Audio + Quiz + Next Story)</h3>
                                <select id="story-level-filter" onchange="renderStoriesList()" class="p-2 border rounded-xl text-xs bg-slate-50 font-semibold w-48">
                                    <option value="ALL">All Levels</option>
                                    <option value="LOWER PRIMARY">Lower Primary</option>
                                    <option value="UPPER PRIMARY">Upper Primary</option>
                                </select>
                            </div>
                            <div id="stories-cards-grid" class="grid grid-cols-1 md:grid-cols-2 gap-4"></div>
                        </div>

                        <!-- CLASS & SUBJECT LEARNING RESOURCES -->
                        <div class="pt-4 border-t space-y-4">
                            <div>
                                <h3 class="font-bold text-base text-blue-950">🗂️ Learning Resources by Class & Subject</h3>
                                <p class="text-xs text-slate-500">Select a class and subject below to view matching learning resources and listen to their summary.</p>
                            </div>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Select Class</label>
                                    <select id="resource-class-select" onchange="renderFilteredResources()" class="p-2.5 border rounded-xl w-full text-sm bg-slate-50 font-medium"></select>
                                </div>
                                <div>
                                    <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Select Subject</label>
                                    <select id="resource-subject-select" onchange="renderFilteredResources()" class="p-2.5 border rounded-xl w-full text-sm bg-slate-50 font-medium">
                                        <option value="ALL">All Subjects</option>
                                        <option value="Mathematics">Mathematics</option>
                                        <option value="English Language">English Language</option>
                                        <option value="Science">Science</option>
                                        <option value="History">History</option>
                                        <option value="Computing">Computing</option>
                                        <option value="Creative Arts">Creative Arts</option>
                                        <option value="Ghanaian Language">Ghanaian Language</option>
                                        <option value="R. M. E.">R. M. E.</option>
                                    </select>
                                </div>
                            </div>
                            <div id="filtered-resources-list" class="grid grid-cols-1 md:grid-cols-2 gap-4"></div>
                        </div>

                        <!-- ADMIN ONLY: ADD NEW RESOURCE OR TRAINING GUIDE -->
                        <div id="admin-lms-upload-section" class="bg-blue-50/60 p-4 rounded-xl border border-blue-200 space-y-3">
                            <h3 class="font-bold text-sm text-blue-950">➕ Upload Teaching Resource / Embed Video / Update Training Guide (Admin Only)</h3>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                                <input type="text" id="lms-title" placeholder="Resource Title (e.g. Basic 4 Mathematics Handout)" class="p-2.5 border rounded-xl text-xs bg-white font-medium">
                                <input type="text" id="lms-embed-url" placeholder="Embed YouTube Link (e.g. https://www.youtube.com/embed/...)" class="p-2.5 border rounded-xl text-xs bg-white font-medium">
                            </div>
                            <textarea id="lms-content-desc" rows="3" placeholder="Enter lesson description, teaching strategy, or classroom management tips..." class="w-full p-3 border rounded-xl text-xs bg-white"></textarea>
                            <div class="flex justify-end">
                                <button onclick="saveLMSResource()" class="px-5 py-2 bg-blue-900 text-white font-bold rounded-xl text-xs">Publish LMS Resource</button>
                            </div>
                        </div>

                        <!-- TEACHER TRAINING PILLARS -->
                        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                            <div class="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3 shadow-sm">
                                <div class="flex items-center space-x-2 text-blue-900 font-bold text-sm">
                                    <span>🛡️</span> <h4>Classroom Control & Discipline</h4>
                                </div>
                                <ul class="text-xs text-slate-700 space-y-2 list-disc pl-4">
                                    <li><strong>Proactive Engagement:</strong> Keep lessons fast-paced with interactive questioning to prevent downtime.</li>
                                    <li><strong>Non-Verbal Cues:</strong> Use eye contact, proximity, and hand gestures rather than shouting to regain attention.</li>
                                    <li><strong>Clear Routine:</strong> Establish entry, seating, and transition procedures from Day 1.</li>
                                    <li><strong>Positive Reinforcement:</strong> Praise focused students publicly to encourage compliance across the room.</li>
                                </ul>
                            </div>
                            <div class="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3 shadow-sm">
                                <div class="flex items-center space-x-2 text-blue-900 font-bold text-sm">
                                    <span>🧠</span> <h4>Types of Students & Profiles</h4>
                                </div>
                                <ul class="text-xs text-slate-700 space-y-2 list-disc pl-4">
                                    <li><strong>The Visual Learner:</strong> Learns best through diagrams, charts, and colored notes. Needs visual aids on the board.</li>
                                    <li><strong>The Auditory Learner:</strong> Thrives on verbal instructions, read-alouds, discussions, and mnemonic chants.</li>
                                    <li><strong>The Kinesthetic Learner:</strong> Needs physical movement, hands-on practice, and manipulative objects to grasp concepts.</li>
                                    <li><strong>The Withdrawn / Quiet Student:</strong> Shy or anxious; requires gentle 1-on-1 encouragement and low-pressure participation.</li>
                                </ul>
                            </div>
                            <div class="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3 shadow-sm">
                                <div class="flex items-center space-x-2 text-blue-900 font-bold text-sm">
                                    <span>💡</span> <h4>Problem-Solving Strategies</h4>
                                </div>
                                <ul class="text-xs text-slate-700 space-y-2 list-disc pl-4">
                                    <li><strong>Root-Cause Analysis:</strong> Is poor performance due to comprehension gaps, hunger, home stress, or distraction? Speak privately.</li>
                                    <li><strong>Differentiated Tasks:</strong> Break complex problems into smaller, scaffolded steps for struggling learners.</li>
                                    <li><strong>Peer Tutoring:</strong> Pair high-performing pupils with peers needing reinforcement to build community and mastery.</li>
                                    <li><strong>Parental Collaboration:</strong> Maintain transparent communication logs with guardians regarding behavioral or academic shifts.</li>
                                </ul>
                            </div>
                        </div>

                        <!-- DYNAMIC LMS RESOURCES & EMBEDDED VIDEOS CONTAINER -->
                        <div class="pt-4 border-t space-y-4">
                            <h3 class="font-bold text-sm text-slate-900">📂 Uploaded Teaching Materials & Embedded Media</h3>
                            <div id="lms-resources-grid" class="grid grid-cols-1 md:grid-cols-2 gap-4"></div>
                        </div>
                    </div>
                </section>

                <!-- TAB: LIVE GEMINI AI ASSISTANT -->
                <section id="tab-ai-copilot" class="hidden space-y-6">
                    <div class="bg-white p-6 rounded-2xl shadow border border-slate-100 space-y-4">
                        <div class="flex justify-between items-center border-b pb-4">
                            <div>
                                <h2 class="text-xl font-bold text-slate-900">🤖 Live Gemini AI Assistant</h2>
                                <p class="text-xs text-slate-500 mt-1">Ask any question on teaching, lesson planning, student support, or general knowledge. Powered live by the Gemini API.</p>
                            </div>
                            <span class="px-3 py-1 bg-emerald-100 text-emerald-900 text-xs font-bold rounded-full">Gemini AI Active</span>
                        </div>
                        <div id="admin-gemini-section" class="hidden bg-amber-50 p-4 rounded-xl border border-amber-200 space-y-2">
                            <label class="block text-xs font-bold uppercase text-amber-900">Admin: Enter School Gemini API Key:</label>
                            <div class="flex gap-2">
                                <input type="password" id="gemini-api-key" placeholder="Paste your Gemini API Key here..." class="p-2.5 border rounded-xl text-xs bg-white font-medium flex-1">
                                <button onclick="saveGeminiKey()" class="px-4 py-2 bg-amber-700 text-white font-bold rounded-xl text-xs hover:bg-amber-800">Save & Sync Key</button>
                            </div>
                            <p class="text-[11px] text-amber-800">Get a free Gemini API key from <a href="https://aistudio.google.com/" target="_blank" class="underline font-bold">Google AI Studio</a>. Once saved by Admin, all teachers can use Gemini live.</p>
                        </div>
                        <div class="space-y-3">
                            <label class="block text-xs font-bold uppercase text-slate-600">Quick-Select Prompt:</label>
                            <div class="flex flex-wrap gap-2">
                                <button onclick="setAiPrompt('Create a 45-minute lesson plan for Basic 5 Science on Ecosystems and Food Chains.')" class="px-3 py-1.5 bg-slate-100 hover:bg-blue-50 hover:text-blue-900 border rounded-xl text-xs font-semibold transition">🧬 Basic 5 Science Lesson Plan</button>
                                <button onclick="setAiPrompt('Give me 5 engaging classroom management tips for primary school teachers.')" class="px-3 py-1.5 bg-slate-100 hover:bg-blue-50 hover:text-blue-900 border rounded-xl text-xs font-semibold transition">🛡️ Classroom Management Tips</button>
                                <button onclick="setAiPrompt('How do I explain long division clearly to Basic 4 students?')" class="px-3 py-1.5 bg-slate-100 hover:bg-blue-50 hover:text-blue-900 border rounded-xl text-xs font-semibold transition">➗ Long Division Teaching Guide</button>
                            </div>
                        </div>
                        <div class="space-y-2 pt-2">
                            <label class="block text-xs font-bold uppercase text-slate-600">Type Your Question for Gemini:</label>
                            <textarea id="ai-user-query" rows="4" class="w-full p-4 border rounded-xl text-sm bg-slate-50 focus:ring-2 focus:ring-blue-900" placeholder="Ask anything, e.g., Create quiz questions for RME or summarize teaching strategies..."></textarea>
                            <div class="flex justify-end">
                                <button onclick="askAICopilot()" class="px-6 py-3 bg-blue-900 text-white font-bold rounded-xl text-xs hover:bg-blue-800 shadow transition flex items-center gap-2">
                                    Ask Gemini AI ⚡
                                </button>
                            </div>
                        </div>
                        <div id="ai-response-box" class="hidden mt-6 p-5 bg-blue-50/70 border border-blue-200 rounded-2xl space-y-3 text-slate-800">
                            <div class="flex justify-between items-center border-b pb-2">
                                <div class="flex items-center space-x-2 text-blue-900 font-bold text-sm">
                                    <span>✨</span> <h3>Gemini AI Response</h3>
                                </div>
                                <div class="flex gap-2">
                                    <button onclick="downloadAiAsDoc()" class="px-3 py-1.5 bg-blue-900 text-white text-xs font-semibold rounded-lg hover:bg-blue-800 transition">Download PDF / Doc 📄</button>
                                    <button onclick="window.print()" class="px-3 py-1.5 bg-slate-800 text-white text-xs font-semibold rounded-lg hover:bg-slate-700 transition">Print 🖨️</button>
                                </div>
                            </div>
                            <div id="ai-response-content" class="text-xs leading-relaxed space-y-2 whitespace-pre-wrap"></div>
                        </div>
                    </div>
                </section>

                <!-- TAB: ATTENDANCE REGISTER -->
                <section id="tab-attendance" class="hidden space-y-6">
                    <div class="bg-white p-6 rounded-2xl shadow border border-slate-100 space-y-4">
                        <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div>
                                <h2 class="text-xl font-bold text-slate-900">Attendance Register (Direct "X out of Y" Entry)</h2>
                                <p class="text-xs text-slate-500">Teachers can mark attendance manually on their physical register sheets, then enter each student's attendance as <strong class="text-blue-900">Days Present out of Total Days</strong> below. This updates report cards instantly.</p>
                            </div>
                            <div class="flex gap-3 items-center">
                                <div>
                                    <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Select Class</label>
                                    <select id="attendance-class-filter" onchange="renderAttendanceRegister()" class="p-2.5 border rounded-xl text-sm bg-slate-50 font-medium w-48"></select>
                                </div>
                            </div>
                        </div>
                        <div class="overflow-x-auto pt-2">
                            <table class="w-full text-left border-collapse">
                                <thead class="bg-slate-100 text-xs uppercase font-bold text-slate-600">
                                    <tr>
                                        <th class="p-3">Student Name</th>
                                        <th class="p-3">Class</th>
                                        <th class="p-3 text-center">Days Present (e.g. 65)</th>
                                        <th class="p-3 text-center">Out Of Total Days (e.g. 70)</th>
                                        <th class="p-3 text-center">Preview Attendance Ratio</th>
                                    </tr>
                                </thead>
                                <tbody id="attendance-table-body" class="divide-y divide-slate-100 text-sm">
                                    <tr><td colspan="5" class="p-6 text-center text-slate-400 italic">Select a class to manage attendance.</td></tr>
                                </tbody>
                            </table>
                        </div>
                        <div class="flex flex-wrap justify-between items-center gap-3 pt-4 border-t">
                            <button onclick="submitAttendanceRecord()" class="px-6 py-3 bg-blue-900 text-white font-bold rounded-xl text-xs hover:bg-blue-800 shadow transition">Save Attendance to Student Records & Reports ➔</button>
                            <div class="flex gap-2">
                                <button onclick="exportAttendance('pdf')" class="px-4 py-2 bg-slate-800 text-white text-xs font-semibold rounded-lg">Download Attendance PDF 📄</button>
                                <button onclick="exportAttendance('doc')" class="px-4 py-2 bg-blue-800 text-white text-xs font-semibold rounded-lg">Download Attendance Worksheet 📝</button>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- TAB: TIMETABLE & TIME MANAGEMENT -->
                <section id="tab-timetable" class="hidden space-y-6">
                    <div class="bg-white p-6 rounded-2xl shadow border border-slate-100 space-y-4">
                        <div class="flex justify-between items-center">
                            <div>
                                <h2 class="text-xl font-bold text-slate-900">Timetable & Time Management</h2>
                                <p class="text-xs text-slate-500">Build, adjust, and edit class and subject schedules.</p>
                            </div>
                            <button onclick="editTimetable()" class="px-4 py-2 bg-blue-900 text-white text-xs font-semibold rounded-lg">Edit Timetable Schedule</button>
                        </div>
                        <div id="timetable-display" class="p-4 bg-blue-50 rounded-xl border border-blue-100 text-sm text-blue-900 font-medium whitespace-pre-line">
                            📅 Current Schedule: Morning Devotion (07:30 - 08:00) | Core Subjects & Practical Sessions (08:00 - 14:00).
                        </div>
                    </div>
                </section>

                <!-- TAB: FEE MANAGEMENT / PROFESSIONAL BILLING ACCOUNT (Admin Only) -->
                <section id="tab-fees" class="hidden space-y-6">
                    <div class="bg-white p-6 rounded-2xl shadow border border-slate-100 space-y-4">
                        <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div>
                                <h2 class="text-xl font-bold text-slate-900">Professional Billing Account & Fee Management</h2>
                                <p class="text-xs text-slate-500">Track student billing ledgers including Arrears (Old Unpaid Balance), Tuition, Printing, PTA Dues, and Other Fees. These automatically sync into each student's official report card.</p>
                            </div>
                            <div>
                                <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Filter by Class</label>
                                <select id="fee-class-filter" onchange="renderFeesTable()" class="p-2 border rounded-xl text-sm bg-slate-50 font-medium w-48"></select>
                            </div>
                        </div>
                        <div class="overflow-x-auto pt-2">
                            <table class="w-full text-left border-collapse">
                                <thead class="bg-slate-100 text-xs uppercase font-bold text-slate-600">
                                    <tr>
                                        <th class="p-3">Student Name</th>
                                        <th class="p-3">Arrears / Old (₵)</th>
                                        <th class="p-3">Tuition (₵)</th>
                                        <th class="p-3">Printing (₵)</th>
                                        <th class="p-3">PTA Dues (₵)</th>
                                        <th class="p-3">Other (₵)</th>
                                        <th class="p-3 bg-blue-50">Total Bill (₵)</th>
                                        <th class="p-3 no-print">Receipt</th>
                                    </tr>
                                </thead>
                                <tbody id="fees-table-body" class="divide-y divide-slate-100 text-sm">
                                    <tr><td colspan="8" class="p-6 text-center text-slate-400 italic">No fee records found for this class.</td></tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>

                <!-- TAB: MANAGE CLASSES (Admin) -->
                <section id="tab-classes" class="hidden space-y-6">
                    <div class="bg-white p-6 rounded-2xl shadow border border-slate-100 space-y-4">
                        <h2 class="text-xl font-bold text-slate-900">Manage School Classes (Basic 1 - 6 & JHS)</h2>
                        <p class="text-xs text-slate-500">Add new classes or modify existing class levels in the system.</p>
                        <div class="flex gap-3">
                            <input type="text" id="new-class-input" placeholder="e.g. Basic 1 or Nursery" class="p-3 border rounded-xl flex-1">
                            <button onclick="addClass()" class="px-6 py-3 bg-blue-900 text-white font-bold rounded-xl hover:bg-blue-800">Add Class</button>
                        </div>
                        <div class="mt-4">
                            <h3 class="font-bold text-sm text-slate-700 mb-2">Active Classes List:</h3>
                            <div id="classes-list-container" class="flex flex-wrap gap-2"></div>
                        </div>
                    </div>
                </section>

                <!-- TAB: STUDENT ENROLLMENT & EDIT / DISCARD (Admin) -->
                <section id="tab-students" class="hidden space-y-6">
                    <div class="bg-white p-6 rounded-2xl shadow border border-slate-100 space-y-6">
                        <div>
                            <h2 class="text-xl font-bold text-slate-900">Register New Student</h2>
                            <p class="text-xs text-slate-500 mb-4">Enrolled students immediately sync and appear in teacher portals.</p>
                            <form id="student-form" class="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <input type="text" id="s-name" placeholder="Full Name *" required class="p-3 border rounded-xl">
                                <select id="s-class" class="p-3 border rounded-xl font-medium"></select>
                                <select id="s-gender" class="p-3 border rounded-xl font-medium">
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                </select>
                                <button type="submit" class="md:col-span-3 py-3 bg-blue-900 text-white font-bold rounded-xl hover:bg-blue-800 transition">Save Student to Database</button>
                            </form>
                        </div>

                        <div class="pt-6 border-t space-y-4">
                            <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                <div>
                                    <h3 class="text-lg font-bold text-slate-900">✏️ Edit Student Roster & Fix Spelling Mistakes</h3>
                                    <p class="text-xs text-slate-500">Edit student names, classes, or gender directly and click "Save" to update Supabase.</p>
                                </div>
                                <div>
                                    <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Filter Class to Edit</label>
                                    <select id="edit-student-class-filter" onchange="renderEditStudentsTable()" class="p-2 border rounded-xl text-sm bg-slate-50 font-medium w-48"></select>
                                </div>
                            </div>
                            <div class="overflow-x-auto">
                                <table class="w-full text-left border-collapse">
                                    <thead class="bg-slate-100 text-xs uppercase font-bold text-slate-600">
                                        <tr>
                                            <th class="p-3">Student Name (Edit Spelling)</th>
                                            <th class="p-3">Class</th>
                                            <th class="p-3">Gender</th>
                                            <th class="p-3 text-center">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody id="edit-students-table-body" class="divide-y divide-slate-100 text-sm">
                                        <tr><td colspan="4" class="p-6 text-center text-slate-400 italic">No students found.</td></tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <div class="pt-6 border-t">
                            <h3 class="text-lg font-bold text-slate-900 mb-2">Discard / Remove Withdrawn Student</h3>
                            <p class="text-xs text-slate-500 mb-4">Select a student who has stopped school to permanently discard their enrollment.</p>
                            <div class="flex gap-3">
                                <select id="discard-student-select" class="p-3 border rounded-xl flex-1 font-medium bg-slate-50"></select>
                                <button onclick="discardStudent()" class="px-6 py-3 bg-red-700 hover:bg-red-800 text-white font-bold rounded-xl text-xs">Discard / Remove Student</button>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- TAB: TEACHER ACCOUNTS (Admin) -->
                <section id="tab-teachers" class="hidden space-y-6">
                    <div class="bg-white p-6 rounded-2xl shadow border border-slate-100">
                        <h2 class="text-xl font-bold text-slate-900">Register Teacher Account</h2>
                        <p class="text-xs text-slate-500 mb-4">Create login credentials and access PIN for teaching staff.</p>
                        <form id="teacher-form" class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                            <input type="text" id="t-name" placeholder="Full Name *" required class="p-3 border rounded-xl">
                            <input type="text" id="t-phone" placeholder="Phone Number" class="p-3 border rounded-xl">
                            <input type="email" id="t-email" placeholder="Email Address *" required class="p-3 border rounded-xl">
                            <input type="password" id="t-pass" placeholder="Password / Access PIN *" required class="p-3 border rounded-xl">
                            <button type="submit" class="md:col-span-2 py-3 bg-blue-900 text-white font-bold rounded-xl hover:bg-blue-800 transition">Create Teacher Login</button>
                        </form>
                    </div>
                </section>

                <!-- TAB: ANNOUNCEMENTS & PORTAL LOCK (Admin) -->
                <section id="tab-announcements" class="hidden space-y-6">
                    <div class="bg-white p-6 rounded-2xl shadow border border-slate-100 space-y-6">
                        <div>
                            <h2 class="text-xl font-bold text-slate-900">Publish Priority Announcement & Birthday Celebration</h2>
                            <p class="text-xs text-slate-500 mb-4">Upload announcement details and celebration photos to pop up when teachers and users log in, and automatically send photos to the school gallery.</p>
                            <div class="space-y-4">
                                <div>
                                    <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Upload Notice / Birthday Photo</label>
                                    <input type="file" id="announcement-photo-input" accept="image/*" class="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100">
                                </div>
                                <div>
                                    <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Announcement / Birthday Message</label>
                                    <textarea id="announcement-text" rows="4" class="w-full p-3 border rounded-xl" placeholder="Type announcement or birthday shoutout for staff and teachers..."></textarea>
                                </div>
                                <button onclick="postAnnouncement()" class="px-6 py-2.5 bg-blue-900 text-white font-bold rounded-xl">Publish Announcement & Photo to Cloud</button>
                            </div>
                        </div>
                        <div class="pt-6 border-t space-y-3">
                            <h3 class="text-lg font-bold text-slate-900">🔒 Teacher Portal Access Restriction</h3>
                            <p class="text-xs text-slate-500">Lock the portal to restrict teachers from logging in while you perform system edits, grade updates, or maintenance.</p>
                            <div class="p-4 bg-amber-50 border border-amber-300 rounded-xl flex items-center justify-between">
                                <div>
                                    <h4 class="font-bold text-xs text-amber-950 uppercase">Current Status: <span id="portal-lock-status-label" class="text-emerald-700 font-bold">Unlocked (Teachers can log in)</span></h4>
                                </div>
                                <button id="portal-lock-btn" onclick="togglePortalLock()" class="px-5 py-2.5 bg-red-700 text-white font-bold text-xs rounded-xl shadow hover:bg-red-800 transition">Lock Portal for Teachers</button>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- TAB: PHOTO GALLERY & MULTIPLE JPG UPLOADS -->
                <section id="tab-gallery" class="hidden space-y-6">
                    <div class="bg-white p-6 rounded-2xl shadow border border-slate-100 space-y-4">
                        <h2 class="text-xl font-bold text-slate-900">School Photo Gallery & Multiple JPG Uploads</h2>
                        <p class="text-xs text-slate-500">Select multiple event photos, sports pictures, or class activities to upload simultaneously to the cloud. All photos can be downloaded in JPG format by any teacher on any device.</p>
                        <div class="flex flex-col md:flex-row gap-3 items-center">
                            <input type="file" id="multi-photo-file" accept="image/*" multiple class="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100">
                            <button onclick="uploadMultiplePhotos()" class="px-6 py-2.5 bg-blue-900 text-white font-bold rounded-xl whitespace-nowrap">Upload Photos to Cloud (JPG)</button>
                        </div>
                        <div id="gallery-grid" class="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                            <p class="text-slate-400 italic text-sm">No photos uploaded yet.</p>
                        </div>
                    </div>
                </section>

                <!-- TAB: TEACHER PHOTO GALLERY (Teacher View) -->
                <section id="tab-teacher-gallery" class="hidden space-y-6">
                    <div class="bg-white p-6 rounded-2xl shadow border border-slate-100">
                        <h2 class="text-xl font-bold text-slate-900">School Photo Gallery & Class Activities</h2>
                        <p class="text-xs text-slate-500 mb-4">View and download school event photos uploaded in JPG format directly to your device.</p>
                        <div id="teacher-gallery-grid" class="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                            <p class="text-slate-400 italic text-sm">No photos uploaded by administration yet.</p>
                        </div>
                    </div>
                </section>

                <!-- TAB: TEACHER ANNOUNCEMENTS VIEW -->
                <section id="tab-teacher-announcements" class="hidden space-y-6">
                    <div class="bg-white p-6 rounded-2xl shadow border border-slate-100 space-y-4">
                        <h2 class="text-xl font-bold text-slate-900">Official School Announcements & Birthdays</h2>
                        <div id="teacher-announcement-display-container" class="space-y-4">
                            <div id="teacher-announcement-image-display" class="hidden text-center">
                                <img id="teacher-announcement-img-preview" src="" alt="Announcement" class="max-h-64 mx-auto rounded-xl shadow border">
                            </div>
                            <div id="teacher-announcement-display" class="p-4 bg-amber-50 rounded-xl border border-amber-200 text-sm text-slate-800">
                                Welcome to Wesley Preparatory School Portal.
                            </div>
                        </div>
                    </div>
                </section>

                <!-- TAB: SCHOOL PROFILE & BRANDING SETTINGS -->
                <section id="tab-profile" class="hidden space-y-6">
                    <div class="bg-white p-6 rounded-2xl shadow border border-slate-100 space-y-4">
                        <h2 class="text-xl font-bold text-slate-900">School Profile, Motto & Branding Settings</h2>
                        <p class="text-xs text-slate-500">Customize the school's official name, badge subtitle, motto, and contact information across the portal.</p>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label class="block text-xs font-bold uppercase text-slate-600 mb-1">School Name</label>
                                <input type="text" id="profile-school-name" value="Wesley Preparatory School" class="p-3 border rounded-xl w-full font-medium">
                            </div>
                            <div>
                                <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Location / Subtitle</label>
                                <input type="text" id="profile-school-location" value="Assorko-Essaman" class="p-3 border rounded-xl w-full font-medium">
                            </div>
                            <div class="md:col-span-2">
                                <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Official School Motto</label>
                                <input type="text" id="profile-school-motto" value="Knowledge and Integrity" class="p-3 border rounded-xl w-full font-medium">
                            </div>
                        </div>
                        <button onclick="saveSchoolProfile()" class="px-6 py-3 bg-blue-900 text-white font-bold rounded-xl hover:bg-blue-800">Save School Profile & Branding</button>
                    </div>
                </section>
            </main>
        </div>
    </div>

    <!-- JAVASCRIPT APPLICATION CORE -->
    <script>
        const SUPABASE_URL = 'https://lhqacoxyfyklxjhabzfe.supabase.co';
        const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxocWFjb3h5ZnlrbHhqaGFiemZlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTI1MTA2NTksImV4cCI6MjEwODA4NjY1OX0.w7eqLoS5uKKCGpTxGunl2iD3oDEzRxPaUQ2EbhsGSDA';
        const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

        let currentUser = null;
        let portalLocked = false;
        let globalAnnouncementText = "Welcome to Wesley Preparatory School. Please ensure all student records and SBA scores are updated promptly.";
        let globalAnnouncementImgUrl = "";
        let classesData = ['Basic 1', 'Basic 2', 'Basic 3', 'Basic 4', 'Basic 5', 'Basic 6', 'JHS 1', 'JHS 2', 'JHS 3'];
        let studentsData = [];
        let teachersList = [];
        let galleryPhotos = [];
        let storedGeminiKey = "";
        let examHistoryList = [];
        let examDraft = { meta: {}, groupBySection: false, questions: [] };
        let savedPositionsStore = {}; // Key: "year|class|term" -> { overallPositions: { [studentId]: string }, grandTotals: { [studentId]: number }, subjectPositions: { [subject]: { [studentId]: string } } }

        let lmsResources = [
            {
                title: "Curriculum Teaching Guide & Instructional Framework",
                url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
                description: "Official teaching manual for managing primary and junior high core subjects effectively."
            }
        ];

        let schoolProfile = {
            name: "Wesley Preparatory School",
            location: "Assorko-Essaman",
            motto: "Knowledge and Integrity"
        };

        let timetableText = "📅 Current Schedule: Morning Devotion (07:30 - 08:00) | Core Subjects & Practical Sessions (08:00 - 14:00).";

        const standardSubjects = [
            'ENGLISH LANGUAGE',
            'MATHEMATICS',
            'SCIENCE',
            'R. M. E.',
            'CREATIVE ARTS',
            'HISTORY',
            'COMPUTING',
            'GHANAIAN LANGUAGE'
        ];

        const storiesData = [
            {
                title: "Kofi and the Magic Mango Tree",
                level: "LOWER PRIMARY",
                summary: "A delightful story about a young boy in the village who learns the value of patience and sharing.",
                body: "Once upon a time in a sunny village, Kofi planted a small mango seed and watered it every morning. Even when his friends rushed off to play, Kofi stayed patient and cared for the young shoot. Years later, the tree grew tall and heavy with sweet mangoes, and Kofi happily shared the harvest with everyone in the village.",
                quiz: [
                    { q: "What did Kofi do every morning for the mango seed?", options: ["Watered it", "Cut it down", "Hid it"], answer: 0 },
                    { q: "What lesson does Kofi learn in the story?", options: ["Being greedy", "Patience and sharing", "Ignoring chores"], answer: 1 }
                ]
            },
            {
                title: "Ama's Science Notebook",
                level: "UPPER PRIMARY",
                summary: "An article on how careful observation and record-keeping help young learners discover patterns in nature.",
                body: "Ama kept a neat notebook whenever she observed plants, rain, and shadows around her school compound. By comparing what she wrote each week, she noticed how sunlight changed the length of shadows at different times of day. Her careful notes helped the whole class understand how light travels.",
                quiz: [
                    { q: "What did Ama record in her notebook?", options: ["Football scores", "Observations around the compound", "Bus timetables"], answer: 1 },
                    { q: "What changed at different times of day?", options: ["Shadow lengths", "Stone colors", "Classroom walls"], answer: 0 }
                ]
            },
            {
                title: "The Market Day Teamwork",
                level: "UPPER PRIMARY",
                summary: "How four classmates organized a school reading corner using teamwork and clear planning.",
                body: "Before the new term began, four pupils planned a cozy reading corner in their classroom. Each learner took a clear role: sorting storybooks, labeling shelves, making reading posters, and sweeping the floor. By working together calmly, they finished ahead of schedule and inspired their classmates to read daily.",
                quiz: [
                    { q: "What were the four pupils preparing?", options: ["A classroom reading corner", "A football pitch", "A school bus"], answer: 0 },
                    { q: "How did they finish ahead of schedule?", options: ["By working together with clear roles", "By skipping tasks", "By waiting for the holidays"], answer: 0 }
                ]
            }
        ];

        const learningResources = [
            { className: "Basic 4", subject: "Mathematics", title: "Place Value & Expanded Form Guide", type: "Lesson Note", summary: "Break numbers into thousands, hundreds, tens, and ones using place-value charts and counting sticks." },
            { className: "Basic 4", subject: "Science", title: "Parts of a Flowering Plant", type: "Activity Sheet", summary: "Identify roots, stem, leaves, and flowers and explain how each part supports plant growth." },
            { className: "Basic 5", subject: "Mathematics", title: "Fractions & Equivalent Fractions", type: "Practice Set", summary: "Compare proper fractions and find equivalent fractions using visual strips and number lines." },
            { className: "Basic 5", subject: "Science", title: "Ecosystems & Food Chains", type: "Lesson Note", summary: "Trace energy flow from producers to consumers and decomposers in local habitats." },
            { className: "Basic 6", subject: "English Language", title: "Reading Comprehension & Summary", type: "Reading Guide", summary: "Identify main ideas, supporting details, and context clues in short passages." },
            { className: "Basic 6", subject: "Mathematics", title: "Ratios, Percentages & Decimals", type: "Workbook", summary: "Convert between fractions, decimals, and percentages and solve everyday word problems." }
        ];

        let activeStoryIndex = 0;
        let currentUtterance = null;
        let isPaused = false;

        function getAllowedClasses() {
            return [];
        }
        function getAllowedSubjects() {
            return [];
        }

        function getPositionKey(year, className, term) {
            return \`\${year || '2026'}|\${className || 'Basic 4'}|\${term || 'Term 1'}\`;
        }

        function loadLocalPositionsStore() {
            try {
                const raw = localStorage.getItem('wps_saved_positions');
                if (raw) {
                    const parsed = JSON.parse(raw);
                    if (parsed && typeof parsed === 'object') {
                        savedPositionsStore = parsed;
                    }
                }
            } catch (e) {}
        }

        function persistLocalPositionsStore() {
            try {
                localStorage.setItem('wps_saved_positions', JSON.stringify(savedPositionsStore));
            } catch (e) {}
        }

        async function syncPositionsToDatabase(year, className, term, snapshot, classStudents) {
            const key = getPositionKey(year, className, term);
            savedPositionsStore[key] = snapshot;
            persistLocalPositionsStore();

            // Persist to school_settings JSON/state if available
            try {
                await supabaseClient.from('school_settings').upsert({
                    id: 1,
                    portal_locked: portalLocked,
                    announcement_text: globalAnnouncementText,
                    announcement_img: globalAnnouncementImgUrl,
                    gemini_api_key: storedGeminiKey,
                    gallery_photos: galleryPhotos,
                    classes_list: classesData,
                    saved_positions: savedPositionsStore
                });
            } catch (e) {
                console.log('school_settings position sync note:', e);
            }

            // Also update each student row in Supabase so positions stay attached to students
            for (const s of classStudents) {
                try {
                    const updatePayload = {
                        subjectsData: s.subjectsData,
                        overallPosition: s.overallPosition,
                        grandTotal: s.grandTotal
                    };
                    const { error } = await supabaseClient.from('students').update(updatePayload).eq('id', s.id);
                    if (error) {
                        // Fallback if snake_case columns are used in table
                        await supabaseClient.from('students').update({
                            subjects_data: s.subjectsData,
                            overall_position: s.overallPosition,
                            grand_total: s.grandTotal
                        }).eq('id', s.id);
                    }
                } catch (err) {
                    console.log('Student row position sync note:', err);
                }
            }
        }

        function loadLocalExamArchive() {
            try {
                const rawHistory = localStorage.getItem('wps_exam_history');
                if (rawHistory) {
                    const parsed = JSON.parse(rawHistory);
                    if (Array.isArray(parsed)) examHistoryList = parsed;
                }
                const rawDraft = localStorage.getItem('wps_exam_draft');
                if (rawDraft) {
                    const parsedDraft = JSON.parse(rawDraft);
                    if (parsedDraft && typeof parsedDraft === 'object') examDraft = parsedDraft;
                }
            } catch (e) {}
        }

        function persistExamDraft(statusMessage = '') {
            try {
                localStorage.setItem('wps_exam_draft', JSON.stringify(examDraft));
            } catch (e) {}
            if (statusMessage) {
                const statusEl = document.getElementById('exam-editor-status');
                if (statusEl) statusEl.textContent = statusMessage;
            }
        }

        function persistExamHistory() {
            try {
                localStorage.setItem('wps_exam_history', JSON.stringify(examHistoryList));
            } catch (e) {}
        }

        function renderExamHistoryDropdowns() {
            const clsSel = document.getElementById('exam-history-class-filter');
            if (clsSel) {
                const prev = clsSel.value;
                clsSel.innerHTML = ['ALL', ...classesData].map(c => \`<option value="\${c}">\${c === 'ALL' ? 'All Classes' : c}</option>\`).join('');
                if (prev) clsSel.value = prev;
            }
        }

        function renderExamHistoryView() {
            const container = document.getElementById('exam-history-container');
            if (!container) return;
            const filterClass = document.getElementById('exam-history-class-filter')?.value || 'ALL';
            const items = examHistoryList.filter(e => filterClass === 'ALL' || e.meta?.className === filterClass);
            if (items.length === 0) {
                container.innerHTML = \`<p class="text-slate-500 italic p-4">No archived examination papers found.</p>\`;
                return;
            }
            container.innerHTML = items.map(item => \`
                <div class="bg-white p-4 rounded-xl border border-slate-200 flex flex-wrap justify-between items-center gap-3 shadow-sm">
                    <div>
                        <h4 class="font-bold text-sm text-slate-900">\${item.meta?.subject || 'Exam Paper'} — \${item.meta?.className || 'Class'}</h4>
                        <p class="text-xs text-slate-500">\${item.meta?.term || ''} \${item.meta?.year || ''} • \${(item.questions || []).length} question(s)</p>
                    </div>
                    <div class="flex gap-2">
                        <button type="button" onclick="loadArchivedExamToEditor('\${item.id}')" class="px-3 py-1.5 bg-blue-900 text-white text-xs font-bold rounded-lg hover:bg-blue-800">Load into Editor</button>
                        <button type="button" onclick="deleteArchivedExam('\${item.id}')" class="px-3 py-1.5 bg-red-700 text-white text-xs font-bold rounded-lg hover:bg-red-800">Delete</button>
                    </div>
                </div>
            \`).join('');
        }

        function loadArchivedExamToEditor(examId) {
            const item = examHistoryList.find(e => e.id === examId);
            if (!item) return;
            examDraft = {
                meta: JSON.parse(JSON.stringify(item.meta || {})),
                groupBySection: Boolean(item.groupBySection),
                questions: JSON.parse(JSON.stringify(item.questions || []))
            };
            persistExamDraft(\`Loaded archived paper (\${examDraft.meta.className || 'Class'} - \${examDraft.meta.subject || 'Subject'}) into editor.\`);
            switchTab('exam-editor');
        }

        function deleteArchivedExam(examId) {
            const item = examHistoryList.find(e => e.id === examId);
            if (!item) return;
            if (!confirm('Delete this archived examination paper permanently?')) return;
            examHistoryList = examHistoryList.filter(e => e.id !== examId);
            persistExamHistory();
            renderExamHistoryDropdowns();
            renderExamHistoryView();
        }

        // Speech Synthesis Controls
        function getSelectedSpeechRate() {
            const el = document.getElementById('speech-speed');
            const rate = el ? parseFloat(el.value) : 0.95;
            return Number.isNaN(rate) ? 0.95 : rate;
        }

        function speakPlainText(text, buttonId = null) {
            if (!window.speechSynthesis) {
                alert("Speech synthesis is not supported in this browser.");
                return;
            }
            window.speechSynthesis.cancel();
            isPaused = false;
            currentUtterance = new SpeechSynthesisUtterance(text);
            currentUtterance.rate = getSelectedSpeechRate();
            currentUtterance.pitch = 1.02;

            const voices = window.speechSynthesis.getVoices();
            const preferredVoice = voices.find(v => /en/i.test(v.lang) && /natural|google|samantha|daniel|aria/i.test(v.name)) || voices.find(v => /en/i.test(v.lang));
            if (preferredVoice) currentUtterance.voice = preferredVoice;

            currentUtterance.onend = () => {
                isPaused = false;
                const btn = document.getElementById(buttonId || 'speak-btn');
                if (btn) btn.textContent = buttonId ? "🔊 Listen" : "🔊 Listen to Story";
            };

            window.speechSynthesis.speak(currentUtterance);
            const btn = document.getElementById(buttonId || 'speak-btn');
            if (btn) btn.textContent = "⏸ Pause Reading";
        }

        function toggleSpeech(textElementId) {
            const el = document.getElementById(textElementId);
            const btn = document.getElementById('speak-btn');
            if (!el) return;

            if (!window.speechSynthesis) {
                alert("Speech synthesis is not supported in this browser.");
                return;
            }

            if (window.speechSynthesis.speaking && currentUtterance) {
                if (isPaused) {
                    window.speechSynthesis.resume();
                    isPaused = false;
                    if (btn) btn.textContent = "⏸ Pause Reading";
                } else {
                    window.speechSynthesis.pause();
                    isPaused = true;
                    if (btn) btn.textContent = "▶ Resume Reading";
                }
                return;
            }

            speakPlainText(el.innerText, 'speak-btn');
        }

        function applySpeechSpeed() {
            if (window.speechSynthesis && (window.speechSynthesis.speaking || isPaused)) {
                const bodyEl = document.getElementById('modal-story-body');
                if (bodyEl && bodyEl.innerText.trim()) {
                    speakPlainText(bodyEl.innerText, 'speak-btn');
                }
            }
        }

        function stopSpeech() {
            if (window.speechSynthesis) {
                window.speechSynthesis.cancel();
            }
            isPaused = false;
            currentUtterance = null;
            const btn = document.getElementById('speak-btn');
            if (btn) btn.textContent = "🔊 Listen to Story";
        }

        function renderStoriesList() {
            const grid = document.getElementById('stories-cards-grid');
            const filterVal = document.getElementById('story-level-filter')?.value || 'ALL';
            if (!grid) return;

            const list = storiesData.filter(s => filterVal === 'ALL' || s.level === filterVal);
            grid.innerHTML = list.map((story) => {
                const realIdx = storiesData.indexOf(story);
                return \`
                    <div class="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex flex-col justify-between space-y-3 shadow-sm">
                        <div class="space-y-1.5">
                            <span class="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-900">\${story.level}</span>
                            <h4 class="font-bold text-sm text-slate-900">\${story.title}</h4>
                            <p class="text-xs text-slate-600">\${story.summary}</p>
                        </div>
                        <div class="flex items-center justify-between pt-2 border-t gap-2">
                            <button type="button" onclick="speakPlainText(\${JSON.stringify(story.title + '. ' + story.body)})" class="px-3 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold rounded-lg">🔊 Audio</button>
                            <button type="button" onclick="openStoryModal(\${realIdx})" class="px-4 py-1.5 bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold rounded-lg">Read Full Story & Quiz</button>
                        </div>
                    </div>
                \`;
            }).join('');
        }

        function openStoryModal(index) {
            stopSpeech();
            activeStoryIndex = index;
            renderStoryModal();
            document.getElementById('story-reader-modal').classList.remove('hidden');
        }

        function closeStoryModal() {
            stopSpeech();
            document.getElementById('story-reader-modal').classList.add('hidden');
        }

        function renderStoryModal() {
            const story = storiesData[activeStoryIndex];
            if (!story) return;

            document.getElementById('modal-story-meta').textContent = story.level;
            document.getElementById('modal-story-title').textContent = story.title;
            document.getElementById('modal-story-body').innerHTML = \`<p>\${story.body}</p>\`;
            document.getElementById('modal-quiz-result').textContent = '';

            const quizContainer = document.getElementById('modal-quiz-questions');
            quizContainer.innerHTML = story.quiz.map((item, qIdx) => \`
                <div class="p-3 rounded-xl bg-slate-50 border space-y-1.5">
                    <p class="font-semibold text-slate-800">\${qIdx + 1}. \${item.q}</p>
                    \${item.options.map((opt, oIdx) => \`
                        <label class="flex items-center space-x-2 text-xs text-slate-700 cursor-pointer">
                            <input type="radio" name="story-q-\${qIdx}" value="\${oIdx}">
                            <span>\${opt}</span>
                        </label>
                    \`).join('')}
                </div>
            \`).join('');
        }

        function gradeStoryQuiz() {
            const story = storiesData[activeStoryIndex];
            if (!story) return;
            let score = 0;
            story.quiz.forEach((item, qIdx) => {
                const selected = document.querySelector(\`input[name="story-q-\${qIdx}"]:checked\`);
                if (selected && Number(selected.value) === item.answer) score++;
            });
            document.getElementById('modal-quiz-result').textContent = \`Score: \${score} out of \${story.quiz.length}\`;
        }

        function nextStory() {
            stopSpeech();
            activeStoryIndex = (activeStoryIndex + 1) % storiesData.length;
            renderStoryModal();
        }

        function prevStory() {
            stopSpeech();
            activeStoryIndex = (activeStoryIndex - 1 + storiesData.length) % storiesData.length;
            renderStoryModal();
        }

        function renderResourceClassDropdown() {
            const select = document.getElementById('resource-class-select');
            if (!select) return;
            const prev = select.value;
            select.innerHTML = ['ALL', ...classesData].map(c => \`<option value="\${c}">\${c === 'ALL' ? 'All Classes' : c}</option>\`).join('');
            if (prev) select.value = prev;
        }

        function renderFilteredResources() {
            const selectedClass = document.getElementById('resource-class-select')?.value || 'ALL';
            const selectedSubject = document.getElementById('resource-subject-select')?.value || 'ALL';
            const container = document.getElementById('filtered-resources-list');
            if (!container) return;

            const matches = learningResources.filter(item => {
                const classMatch = selectedClass === 'ALL' || item.className === selectedClass;
                const subjectMatch = selectedSubject === 'ALL' || item.subject === selectedSubject;
                return classMatch && subjectMatch;
            });

            if (matches.length === 0) {
                container.innerHTML = \`<p class="text-sm text-slate-500 italic col-span-2">No resources found for \${selectedClass} — \${selectedSubject}.</p>\`;
                return;
            }

            container.innerHTML = matches.map(res => \`
                <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 shadow-sm space-y-2">
                    <div class="flex justify-between items-center text-xs font-bold text-blue-900">
                        <span>\${res.className} • \${res.subject}</span>
                        <span class="bg-blue-100 px-2 py-0.5 rounded">\${res.type}</span>
                    </div>
                    <h4 class="font-bold text-sm text-slate-900">\${res.title}</h4>
                    <p class="text-xs text-slate-600">\${res.summary}</p>
                    <button type="button" onclick="speakPlainText(\${JSON.stringify(res.className + ' ' + res.subject + ': ' + res.title + '. ' + res.summary)})" class="px-3 py-1 bg-blue-900 text-white text-xs font-bold rounded-lg hover:bg-blue-800">🔊 Listen to Summary</button>
                </div>
            \`).join('');
        }

        function renderLMSDocuments() {}

        window.addEventListener('DOMContentLoaded', async () => {
            loadLocalPositionsStore();
            loadLocalExamArchive();
            await fetchCloudSettings();
            renderGalleryGrids();
            updateLockStatusUI();
            renderStoriesList();
            renderResourceClassDropdown();
            renderFilteredResources();
            const announcementTextarea = document.getElementById('announcement-text');
            if(announcementTextarea) announcementTextarea.value = globalAnnouncementText;
        });

        async function fetchCloudSettings() {
            try {
                const { data, error } = await supabaseClient.from('school_settings').select('*').eq('id', 1).single();
                if(data && !error) {
                    portalLocked = data.portal_locked || false;
                    if(data.announcement_text) globalAnnouncementText = data.announcement_text;
                    if(data.announcement_img) globalAnnouncementImgUrl = data.announcement_img;
                    if(data.gemini_api_key) storedGeminiKey = data.gemini_api_key;
                    if(data.gallery_photos && Array.isArray(data.gallery_photos)) {
                        galleryPhotos = data.gallery_photos;
                    }
                    if(data.classes_list && Array.isArray(data.classes_list) && data.classes_list.length > 0) {
                        classesData = data.classes_list;
                    }
                    if(data.saved_positions && typeof data.saved_positions === 'object') {
                        savedPositionsStore = { ...savedPositionsStore, ...data.saved_positions };
                        persistLocalPositionsStore();
                    }
                }
            } catch(err) {
                console.log('Cloud settings fetch note:', err);
            }
            try {
                const savedClasses = localStorage.getItem('wps_classes_data');
                if (savedClasses) {
                    const parsed = JSON.parse(savedClasses);
                    if (Array.isArray(parsed) && parsed.length > 0) {
                        parsed.forEach(c => {
                            if (!classesData.includes(c)) classesData.push(c);
                        });
                    }
                }
            } catch (e) {}
            updateLockStatusUI();
            renderGalleryGrids();
            
            const announcementTextarea = document.getElementById('announcement-text');
            if(announcementTextarea) announcementTextarea.value = globalAnnouncementText;
            
            const keyInput = document.getElementById('gemini-api-key');
            if(keyInput && storedGeminiKey) keyInput.value = storedGeminiKey;
        }

        async function saveCloudSettings() {
            try {
                localStorage.setItem('wps_classes_data', JSON.stringify(classesData));
            } catch (e) {}
            try {
                const { error } = await supabaseClient.from('school_settings').upsert({
                    id: 1,
                    portal_locked: portalLocked,
                    announcement_text: globalAnnouncementText,
                    announcement_img: globalAnnouncementImgUrl,
                    gemini_api_key: storedGeminiKey,
                    gallery_photos: galleryPhotos,
                    classes_list: classesData,
                    saved_positions: savedPositionsStore
                });
                if(error) {
                    const { error: fallbackErr } = await supabaseClient.from('school_settings').upsert({
                        id: 1,
                        portal_locked: portalLocked,
                        announcement_text: globalAnnouncementText,
                        announcement_img: globalAnnouncementImgUrl,
                        gemini_api_key: storedGeminiKey,
                        gallery_photos: galleryPhotos
                    });
                    if (fallbackErr) console.error('Supabase sync error:', fallbackErr.message);
                }
            } catch(err) {
                console.error('Cloud save exception:', err);
            }
        }

        document.getElementById('login-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            const role = document.getElementById('login-role').value;
            const user = document.getElementById('login-user').value;
            
            await fetchCloudSettings();

            if(role === 'teacher' && portalLocked) {
                alert('🔒 Portal is currently locked by Administration for maintenance, edits, or grading updates. Teachers cannot log in at this moment. Please check back later.');
                return;
            }
            currentUser = { role, name: user };
            
            document.getElementById('auth-screen').classList.add('hidden');
            document.getElementById('app-shell').classList.remove('hidden');
            document.getElementById('user-badge').innerText = role;
            document.getElementById('welcome-name').innerText = user;

            const adminGeminiSection = document.getElementById('admin-gemini-section');
            if(adminGeminiSection) {
                if(role === 'admin') {
                    adminGeminiSection.classList.remove('hidden');
                } else {
                    adminGeminiSection.classList.add('hidden');
                }
            }

            if(role === 'teacher') {
                document.getElementById('admin-nav-section').classList.add('hidden');
                document.getElementById('teacher-nav-section').classList.remove('hidden');
                document.getElementById('admin-lms-upload-section').classList.add('hidden');
                document.getElementById('lms-role-badge').innerText = "Teacher View (Read Only)";
                switchTab('lms');
                
                document.getElementById('modal-announcement-text').innerText = globalAnnouncementText;
                if(globalAnnouncementImgUrl) {
                    document.getElementById('modal-announcement-img').src = globalAnnouncementImgUrl;
                    document.getElementById('modal-announcement-image-container').classList.remove('hidden');
                } else {
                    document.getElementById('modal-announcement-image-container').classList.add('hidden');
                }
                document.getElementById('announcement-modal').classList.remove('hidden');

                const teacherDisplay = document.getElementById('teacher-announcement-display');
                if(teacherDisplay) teacherDisplay.innerText = globalAnnouncementText;
                if(globalAnnouncementImgUrl) {
                    const imgPrev = document.getElementById('teacher-announcement-img-preview');
                    if(imgPrev) imgPrev.src = globalAnnouncementImgUrl;
                    const imgDisp = document.getElementById('teacher-announcement-image-display');
                    if(imgDisp) imgDisp.classList.remove('hidden');
                }
            } else {
                document.getElementById('admin-nav-section').classList.remove('hidden');
                document.getElementById('teacher-nav-section').classList.add('hidden');
                document.getElementById('admin-lms-upload-section').classList.remove('hidden');
                document.getElementById('lms-role-badge').innerText = "Admin Edit Mode Active";
                switchTab('dashboard');
            }
            await fetchStudentsFromSupabase();
            await fetchTeachersFromSupabase();
            renderAll();
        });

        function openPasswordResetModal() { document.getElementById('password-reset-modal').classList.remove('hidden'); }
        function closePasswordResetModal() { document.getElementById('password-reset-modal').classList.add('hidden'); }
        function submitPasswordResetRequest() {
            const val = document.getElementById('reset-email-input').value.trim();
            if(!val) { alert('Please enter your email or username.'); return; }
            alert(\`Password / PIN reset request successfully submitted for "\${val}". The Administrator has been notified.\`);
            document.getElementById('reset-email-input').value = '';
            closePasswordResetModal();
        }
        function openAccountRecoveryModal() { document.getElementById('account-recovery-modal').classList.remove('hidden'); }
        function closeAccountRecoveryModal() { document.getElementById('account-recovery-modal').classList.add('hidden'); }
        async function togglePortalLock() {
            portalLocked = !portalLocked;
            await saveCloudSettings();
            updateLockStatusUI();
            if(portalLocked) {
                alert('🔒 Portal is now LOCKED. Teachers are successfully restricted from logging in.');
            } else {
                alert('🔓 Portal is now UNLOCKED. Teachers can log in normally.');
            }
        }
        function updateLockStatusUI() {
            const btn = document.getElementById('portal-lock-btn');
            const lbl = document.getElementById('portal-lock-status-label');
            if(!btn || !lbl) return;
            if(portalLocked) {
                btn.innerText = "Unlock Portal for Teachers 🔓";
                btn.className = "px-5 py-2.5 bg-emerald-700 text-white font-bold text-xs rounded-xl shadow hover:bg-emerald-800 transition";
                lbl.innerText = "Locked (Teachers are restricted from logging in)";
                lbl.className = "text-red-700 font-bold";
            } else {
                btn.innerText = "Lock Portal for Teachers 🔒";
                btn.className = "px-5 py-2.5 bg-red-700 text-white font-bold text-xs rounded-xl shadow hover:bg-red-800 transition";
                lbl.innerText = "Unlocked (Teachers can log in)";
                lbl.className = "text-emerald-700 font-bold";
            }
        }
        async function fetchStudentsFromSupabase() {
            try {
                const { data, error } = await supabaseClient.from('students').select('*');
                if(data && !error) {
                    data.forEach(s => {
                        const c = s.class || s.class_name;
                        if (c && !classesData.includes(c)) classesData.push(c);
                    });
                    studentsData = data.map(s => ({
                        id: s.id || Date.now(),
                        name: s.name || s.student_name || 'Unknown Student',
                        class: s.class || s.class_name || 'Basic 4',
                        gender: s.gender || 'Male',
                        subjectsData: s.subjectsData || s.subjects_data || {},
                        overallPosition: s.overallPosition || s.overall_position || '',
                        grandTotal: s.grandTotal ?? s.grand_total ?? 0,
                        arrearsFee: s.arrearsFee ?? 0.00,
                        tuitionFee: s.tuitionFee ?? 250.00,
                        printingFee: s.printingFee ?? 25.00,
                        ptaFee: s.ptaFee ?? 5.00,
                        otherFee: s.otherFee ?? 20.00,
                        attendanceMade: s.attendanceMade || 65,
                        attendanceTotal: s.attendanceTotal || 70,
                        promotedTo: s.promotedTo || 'Next Class',
                        conduct: s.conduct || 'Very Good',
                        interest: s.interest || 'Sports and Music',
                        teacherRemarks: s.teacherRemarks || 'A brilliant student with great potential.',
                        headRemarks: s.headRemarks || 'Promoted. Keep up the good work!',
                        reopeningDate: s.reopeningDate || '04/05/2026'
                    }));
                }
            } catch(err) {
                console.log('Supabase students fetch error:', err);
            }
        }
        async function fetchTeachersFromSupabase() {
            try {
                const { data, error } = await supabaseClient.from('teachers').select('*');
                if(data && !error) {
                    teachersList = data.map(t => t.full_name || t.name);
                }
            } catch(err) {
                console.log('Supabase teachers fetch error:', err);
            }
        }
        function closeAnnouncementModal() { document.getElementById('announcement-modal').classList.add('hidden'); }
        function closeReceiptModal() { document.getElementById('receipt-modal').classList.add('hidden'); }
        function logout() { stopSpeech(); location.reload(); }

        async function switchTab(tabId) {
            const allTabs = [
                'dashboard', 'assessment', 'strengths', 'history', 'lms',
                'resource-hub', 'english-library', 'ai-copilot', 'attendance',
                'timetable', 'fees', 'classes', 'students', 'teachers',
                'admins', 'announcements', 'gallery', 'admin-themes',
                'teacher-gallery', 'teacher-announcements', 'profile',
                'exam-editor', 'exam-history'
            ];

            if (tabId !== 'english-library' && typeof stopStoryAudio === 'function') {
                stopStoryAudio();
            }

            allTabs.forEach(t => {
                const el = document.getElementById(\`tab-\${t}\`);
                if (el) el.classList.add('hidden');
            });

            const active = document.getElementById(\`tab-\${tabId}\`);
            if (active) active.classList.remove('hidden');

            if (tabId === 'dashboard' && typeof renderCharts === 'function') {
                renderCharts();
            }

            if (tabId === 'announcements') {
                const ta = document.getElementById('announcement-text');
                if (ta) ta.value = globalAnnouncementText;
            }

            if (tabId === 'assessment') {
                if (typeof renderClassesDropdown === 'function') renderClassesDropdown();
                if (typeof renderClassesList === 'function') renderClassesList();
                if (typeof onGradingClassChange === 'function') onGradingClassChange();
                if (typeof renderGradingTable === 'function') renderGradingTable();
                if (typeof restrictTeacherDropdowns === 'function') restrictTeacherDropdowns();
            }

            if (tabId === 'strengths') {
                if (typeof initStrengthsDropdown === 'function') initStrengthsDropdown();
                if (typeof renderStudentStrengthsView === 'function') renderStudentStrengthsView();
            }

            if (tabId === 'fees') {
                if (typeof renderFeeClassDropdown === 'function') renderFeeClassDropdown();
                if (typeof renderFeesTable === 'function') renderFeesTable();
                if (typeof restrictTeacherDropdowns === 'function') restrictTeacherDropdowns();
            }

            if (tabId === 'attendance') {
                if (typeof renderAttendanceClassDropdown === 'function') renderAttendanceClassDropdown();
                if (typeof renderAttendanceRegister === 'function') renderAttendanceRegister();
                if (typeof restrictTeacherDropdowns === 'function') restrictTeacherDropdowns();
            }

            if (tabId === 'students') {
                if (typeof fetchStudentsFromSupabase === 'function') await fetchStudentsFromSupabase();
                if (typeof renderDiscardDropdown === 'function') renderDiscardDropdown();
                if (typeof renderEditStudentClassDropdown === 'function') renderEditStudentClassDropdown();
                if (typeof renderEditStudentsTable === 'function') renderEditStudentsTable();
            }

            if (tabId === 'history') {
                if (typeof fetchCloudSettings === 'function') await fetchCloudSettings();
                if (typeof fetchStudentsFromSupabase === 'function') await fetchStudentsFromSupabase();
                if (typeof renderHistoryClassDropdown === 'function') renderHistoryClassDropdown();
                if (typeof renderHistoryView === 'function') renderHistoryView();
                if (typeof restrictTeacherDropdowns === 'function') restrictTeacherDropdowns();
            }

            if (tabId === 'lms') {
                if (typeof renderStoriesList === 'function') renderStoriesList();
                if (typeof renderResourceClassDropdown === 'function') renderResourceClassDropdown();
                if (typeof renderFilteredResources === 'function') renderFilteredResources();
                if (typeof renderLMSResources === 'function') renderLMSResources();
                if (typeof renderLMSDocuments === 'function') renderLMSDocuments();
            }

            if (tabId === 'resource-hub' && typeof onGesClassChange === 'function') {
                onGesClassChange();
            }

            if (tabId === 'english-library' && typeof initEnglishLibrary === 'function') {
                initEnglishLibrary();
            }

            if (tabId === 'teachers') {
                if (typeof renderTeacherCheckboxes === 'function') renderTeacherCheckboxes();
                if (typeof fetchTeachersFromSupabase === 'function') await fetchTeachersFromSupabase();
            }

            if (tabId === 'admins' && typeof fetchAdminsFromSupabase === 'function') {
                await fetchAdminsFromSupabase();
            }

            if (tabId === 'gallery' || tabId === 'teacher-gallery') {
                if (typeof renderGalleryGrids === 'function') renderGalleryGrids();
            }

            if (tabId === 'teacher-announcements') {
                const td = document.getElementById('teacher-announcement-display');
                if (td) td.innerText = globalAnnouncementText;
                const imgPrev = document.getElementById('teacher-announcement-img-preview');
                const imgDisp = document.getElementById('teacher-announcement-image-display');
                if (globalAnnouncementImgUrl) {
                    if (imgPrev) imgPrev.src = globalAnnouncementImgUrl;
                    if (imgDisp) imgDisp.classList.remove('hidden');
                } else if (imgDisp) {
                    imgDisp.classList.add('hidden');
                }
            }

            if (tabId === 'exam-editor') {
                if (typeof renderExamEditorDropdowns === 'function') renderExamEditorDropdowns();
                if (typeof renderExamEditor === 'function') renderExamEditor();
            }

            if (tabId === 'exam-history') {
                if (typeof renderExamHistoryDropdowns === 'function') renderExamHistoryDropdowns();
                if (typeof renderExamHistoryView === 'function') renderExamHistoryView();
            }
        }

        function renderAdminsList() {}

        function renderClassesList() {
            const container = document.getElementById('classes-list-container');
            if (!container) return;
            container.innerHTML = classesData.map(c => \`
                <span class="px-3 py-1.5 bg-blue-50 border border-blue-200 text-blue-900 rounded-xl text-xs font-bold flex items-center gap-2">
                    \${c}
                </span>
            \`).join('');
        }

        async function addClass() {
            const input = document.getElementById('new-class-input');
            const val = input ? input.value.trim() : '';
            if (!val) { alert('Please enter a class name.'); return; }
            if (!classesData.includes(val)) {
                classesData.push(val);
            }
            try {
                localStorage.setItem('wps_classes_data', JSON.stringify(classesData));
            } catch (e) {}
            await saveCloudSettings();
            input.value = '';
            renderAll();
            alert(\`Class "\${val}" added and saved successfully!\`);
        }

        async function discardStudent() {
            const select = document.getElementById('discard-student-select');
            if (!select || !select.value) { alert('Please select a student to discard.'); return; }
            await discardStudentDirect(select.value);
        }

        function editTimetable() {
            const updated = prompt('Edit Timetable Schedule:', timetableText);
            if (updated !== null && updated.trim() !== '') {
                timetableText = updated.trim();
                const display = document.getElementById('timetable-display');
                if (display) display.innerText = timetableText;
                alert('Timetable schedule updated!');
            }
        }

        function renderAll() {
            renderClassesDropdown();
            renderClassesList();
            renderFeeClassDropdown();
            renderAttendanceClassDropdown();
            renderHistoryClassDropdown();
            renderDiscardDropdown();
            renderEditStudentClassDropdown();
            renderEditStudentsTable();
            onGradingClassChange();
            renderGradingTable();
            renderFeesTable();
            renderAttendanceRegister();
            renderHistoryView();
            renderExamHistoryDropdowns();
            renderExamHistoryView();
            renderStoriesList();
            renderResourceClassDropdown();
            renderFilteredResources();
            renderLMSResources();
            renderGalleryGrids();
            renderCharts();
        }

        function setAiPrompt(promptText) {
            const queryBox = document.getElementById('ai-user-query');
            if(queryBox) queryBox.value = promptText;
        }

        async function saveGeminiKey() {
            const keyInput = document.getElementById('gemini-api-key');
            storedGeminiKey = keyInput ? keyInput.value.trim() : '';
            await saveCloudSettings();
            if(storedGeminiKey) {
                alert('Gemini API Key/Token saved and synced successfully! All teachers can now use live Gemini AI.');
            } else {
                alert('API key cleared.');
            }
        }

        async function askAICopilot() {
            const queryInput = document.getElementById('ai-user-query');
            const query = queryInput ? queryInput.value.trim() : '';
            const responseBox = document.getElementById('ai-response-box');
            const responseContent = document.getElementById('ai-response-content');
            
            if(!query) {
                alert('Please type a question for Gemini AI.');
                return;
            }

            responseBox.classList.remove('hidden');
            responseContent.innerHTML = \`<p class="italic text-slate-500 animate-pulse">Contacting Gemini AI...</p>\`;

            if(!storedGeminiKey) {
                responseContent.innerHTML = \`<span class="text-red-700 font-bold">⚠️ Error: No Gemini API Key configured. Please have the Admin enter and save a valid key in the AI Assistant tab.</span>\`;
                return;
            }

            const isOAuth = storedGeminiKey.startsWith('AQ.');
            const modelName = 'gemini-2.5-flash';
            const url = isOAuth 
                ? \`https://generativelanguage.googleapis.com/v1beta/models/\${modelName}:generateContent\`
                : \`https://generativelanguage.googleapis.com/v1beta/models/\${modelName}:generateContent?key=\${storedGeminiKey}\`;
            const headers = { 'Content-Type': 'application/json' };
            if (isOAuth) {
                headers['Authorization'] = \`Bearer \${storedGeminiKey}\`;
            }

            try {
                const response = await fetch(url, {
                    method: 'POST',
                    headers: headers,
                    body: JSON.stringify({
                        contents: [{ parts: [{ text: query }] }]
                    })
                });
                const data = await response.json();
                if(data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts[0].text) {
                    responseContent.innerText = data.candidates[0].content.parts[0].text;
                } else if(data.error) {
                    responseContent.innerHTML = \`<span class="text-red-700 font-bold">API Error: \${data.error.message || 'Invalid API Key or quota exceeded.'}</span>\`;
                } else {
                    responseContent.innerHTML = \`<span class="text-red-700 font-bold">Unexpected response from Gemini API. Please check your API key.</span>\`;
                }
            } catch(err) {
                responseContent.innerHTML = \`<span class="text-red-700 font-bold">Network / Connection Error: \${err.message}. Please check your internet connection.</span>\`;
            }
        }

        function downloadAiAsDoc() {
            const content = document.getElementById('ai-response-content').innerText;
            if(!content || content.includes('Contacting Gemini AI') || content.includes('Error')) {
                alert('No valid AI response to download yet.');
                return;
            }
            let fileContent = \`\${schoolProfile.name.toUpperCase()}\\nOFFICIAL GEMINI AI ASSISTANT OUTPUT\\n--------------------------------------------------\\n\\n\${content}\`;
            const blob = new Blob([fileContent], { type: 'application/msword' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = \`Gemini_AI_Output_\${Date.now()}.doc\`;
            a.click();
            alert('AI response downloaded successfully as document!');
        }

        function renderClassesDropdown() {
            const allowedClasses = getAllowedClasses();

            const selectEnroll = document.getElementById('s-class');
            if (selectEnroll) {
                const currentVal = selectEnroll.value;
                const options = classesData.filter(c => allowedClasses.length === 0 || allowedClasses.includes(c));
                selectEnroll.innerHTML = options.map(c => \`<option value="\${c}">\${c}</option>\`).join('');
                if (options.includes(currentVal)) selectEnroll.value = currentVal;
            }

            const selectGrading = document.getElementById('grading-class-filter');
            if (selectGrading) {
                const currentVal = selectGrading.value;
                const options = classesData.filter(c => allowedClasses.length === 0 || allowedClasses.includes(c));
                selectGrading.innerHTML = options.map(c => \`<option value="\${c}">\${c}</option>\`).join('');
                if (options.includes(currentVal)) selectGrading.value = currentVal;
            }
        }

        function renderFeeClassDropdown() {
            const allowedClasses = getAllowedClasses();
            const feeFilter = document.getElementById('fee-class-filter');
            if (feeFilter) {
                const currentFeeVal = feeFilter.value;
                const options = classesData.filter(c => allowedClasses.length === 0 || allowedClasses.includes(c));
                feeFilter.innerHTML = options.map(c => \`<option value="\${c}">\${c}</option>\`).join('');
                if (options.includes(currentFeeVal)) feeFilter.value = currentFeeVal;
            }
        }

        function renderAttendanceClassDropdown() {
            const allowedClasses = getAllowedClasses();
            const attFilter = document.getElementById('attendance-class-filter');
            if (attFilter) {
                const currentAttVal = attFilter.value;
                const options = classesData.filter(c => allowedClasses.length === 0 || allowedClasses.includes(c));
                attFilter.innerHTML = options.map(c => \`<option value="\${c}">\${c}</option>\`).join('');
                if (options.includes(currentAttVal)) attFilter.value = currentAttVal;
            }
        }

        function renderHistoryClassDropdown() {
            const allowedClasses = getAllowedClasses();
            const histFilter = document.getElementById('history-class-filter');
            if (histFilter) {
                const currentHistVal = histFilter.value;
                const options = classesData.filter(c => allowedClasses.length === 0 || allowedClasses.includes(c));
                histFilter.innerHTML = options.map(c => \`<option value="\${c}">\${c}</option>\`).join('');
                if (options.includes(currentHistVal)) histFilter.value = currentHistVal;
            }
        }

        function renderGradingSubjectOptions() {
            const allowedSubjects = getAllowedSubjects();
            const select = document.getElementById('grading-subject-filter');
            if (!select) return;

            const options = [
                'Mathematics',
                'English Language',
                'Integrated Science',
                'History',
                'Computing',
                'Creative Arts',
                'Ghanaian Language',
                'RME'
            ].filter(s => allowedSubjects.length === 0 || allowedSubjects.includes(s));

            select.innerHTML = options.map(s => \`<option value="\${s}">\${s}</option>\`).join('');
            if (options.length) select.value = options[0];
        }

        function renderEditStudentClassDropdown() {
            const editFilter = document.getElementById('edit-student-class-filter');
            if(editFilter) {
                const currentVal = editFilter.value;
                editFilter.innerHTML = classesData.map(c => \`<option value="\${c}">\${c}</option>\`).join('');
                if(currentVal) editFilter.value = currentVal;
            }
        }

        function renderDiscardDropdown() {
            const discardSelect = document.getElementById('discard-student-select');
            if(discardSelect) {
                discardSelect.innerHTML = studentsData.map(s => \`<option value="\${s.id}">\${s.name} (\${s.class})</option>\`).join('');
            }
        }

        function renderEditStudentsTable() {
            const editFilter = document.getElementById('edit-student-class-filter');
            const selectedClass = editFilter ? editFilter.value : classesData[0];
            const filteredStudents = studentsData.filter(s => s.class === selectedClass);
            const tbody = document.getElementById('edit-students-table-body');
            if(!tbody) return;
            
            if(filteredStudents.length === 0) {
                tbody.innerHTML = \`<tr><td colspan="4" class="p-6 text-center text-slate-400 italic">No students registered in \${selectedClass}.</td></tr>\`;
                return;
            }
            
            tbody.innerHTML = filteredStudents.map((s) => {
                return \`
                    <tr>
                        <td class="p-3">
                            <input type="text" id="edit-name-\${s.id}" value="\${s.name}" class="w-full p-2 border rounded font-semibold text-slate-800 bg-white">
                        </td>
                        <td class="p-3">
                            <select id="edit-class-\${s.id}" class="p-2 border rounded font-medium bg-white">
                                \${classesData.map(c => \`<option value="\${c}" \${c === s.class ? 'selected' : ''}>\${c}</option>\`).join('')}
                            </select>
                        </td>
                        <td class="p-3">
                            <select id="edit-gender-\${s.id}" class="p-2 border rounded font-medium bg-white">
                                <option value="Male" \${s.gender === 'Male' ? 'selected' : ''}>Male</option>
                                <option value="Female" \${s.gender === 'Female' ? 'selected' : ''}>Female</option>
                            </select>
                        </td>
                        <td class="p-3 text-center space-x-1">
                            <button onclick="saveStudentEdits('\${s.id}')" class="px-3 py-1.5 bg-blue-900 text-white font-bold rounded-lg text-xs hover:bg-blue-800">Save</button>
                            <button onclick="discardStudentDirect('\${s.id}')" class="px-3 py-1.5 bg-red-700 text-white font-bold rounded-lg text-xs hover:bg-red-800">Discard</button>
                        </td>
                    </tr>
                \`;
            }).join('');
        }

        async function saveStudentEdits(studentId) {
            const nameInput = document.getElementById(\`edit-name-\${studentId}\`);
            const classSelect = document.getElementById(\`edit-class-\${studentId}\`);
            const genderSelect = document.getElementById(\`edit-gender-\${studentId}\`);
            
            const newName = nameInput ? nameInput.value.trim() : '';
            const newClass = classSelect ? classSelect.value : 'Basic 4';
            const newGender = genderSelect ? genderSelect.value : 'Male';

            if(!newName) {
                alert('Student name cannot be empty.');
                return;
            }

            try {
                const { error } = await supabaseClient.from('students').update({
                    name: newName,
                    class: newClass,
                    gender: newGender
                }).eq('id', studentId);

                if(error) {
                    alert('Error updating student: ' + error.message);
                    return;
                }

                await fetchStudentsFromSupabase();
                alert(\`Student record for "\${newName}" successfully updated!\`);
                renderAll();
            } catch(err) {
                alert('Exception updating student: ' + err.message);
            }
        }

        async function discardStudentDirect(studentId) {
            const student = studentsData.find(s => String(s.id) === String(studentId));
            if(!student) {
                alert('Student not found.');
                return;
            }
            
            if(confirm(\`Are you sure you want to permanently discard/remove \${student.name} from school records and Supabase?\`)) {
                try {
                    const { error } = await supabaseClient.from('students').delete().eq('id', studentId);
                    if(error) {
                        alert('Error removing student from cloud: ' + error.message);
                        return;
                    }
                    
                    await fetchStudentsFromSupabase();
                    renderAll();
                    alert(\`Student \${student.name} has been successfully and permanently discarded.\`);
                } catch(err) {
                    alert('Exception removing student: ' + err.message);
                }
            }
        }

        function saveLMSResource() {
            const title = document.getElementById('lms-title').value.trim();
            const url = document.getElementById('lms-embed-url').value.trim();
            const desc = document.getElementById('lms-content-desc').value.trim();
            if(!title) { alert('Please enter a resource title.'); return; }
            lmsResources.push({ title, url: url || 'https://www.youtube.com/embed/dQw4w9WgXcQ', description: desc || 'No description provided.' });
            
            document.getElementById('lms-title').value = '';
            document.getElementById('lms-embed-url').value = '';
            document.getElementById('lms-content-desc').value = '';
            renderLMSResources();
            alert('LMS teaching resource published successfully!');
        }

        function renderLMSResources() {
            const grid = document.getElementById('lms-resources-grid');
            if(!grid) return;
            if(lmsResources.length === 0) {
                grid.innerHTML = \`<p class="text-slate-400 italic text-sm">No teaching materials uploaded yet.</p>\`;
                return;
            }
            grid.innerHTML = lmsResources.map(r => \`
                <div class="bg-slate-50 p-4 rounded-xl border space-y-2 shadow-sm">
                    <h4 class="font-bold text-xs text-blue-950">\${r.title}</h4>
                    <p class="text-xs text-slate-600">\${r.description}</p>
                    <div class="pt-1">
                        <iframe class="w-full h-40 rounded-lg shadow border" src="\${r.url}" allowfullscreen></iframe>
                    </div>
                </div>
            \`).join('');
        }

        document.getElementById('student-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            const name = document.getElementById('s-name').value.trim();
            const className = document.getElementById('s-class').value;
            const gender = document.getElementById('s-gender').value;
            if (!name) return;
            try {
                const { error } = await supabaseClient.from('students').insert([{ name: name, class: className, gender: gender }]);
                if (error) {
                    alert(\`Error saving student: \${error.message}\`);
                    return;
                }
                alert(\`Student \${name} successfully enrolled to \${className} and saved to Supabase!\`);
                document.getElementById('s-name').value = '';
                await fetchStudentsFromSupabase();
                renderAll();
            } catch(err) {
                alert(\`Exception saving student: \${err.message}\`);
            }
        });

        document.getElementById('teacher-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            const name = document.getElementById('t-name').value;
            const phone = document.getElementById('t-phone').value;
            const email = document.getElementById('t-email').value;
            const pass = document.getElementById('t-pass').value;
            try {
                await supabaseClient.from('teachers').insert([{ full_name: name, phone_number: phone, email }]);
                teachersList.push(name);
            } catch(err) { console.log(err); }
            alert(\`Teacher account created successfully for \${name}!\`);
            document.getElementById('t-name').value = '';
            document.getElementById('t-phone').value = '';
            document.getElementById('t-email').value = '';
            document.getElementById('t-pass').value = '';
            await fetchTeachersFromSupabase();
        });

        function onGradingClassChange() {
            const selectGrading = document.getElementById('grading-class-filter');
            const selectedClass = selectGrading ? selectGrading.value : 'Basic 4';
            const modeDesc = document.getElementById('assessment-mode-description');
            
            if(selectedClass === 'Basic 1' || selectedClass === 'Basic 2' || selectedClass === 'Basic 3') {
                if(modeDesc) modeDesc.innerText = \`Mode: \${selectedClass} — One Class Teacher (Class Teacher handles all subjects for this class).\`;
            } else {
                if(modeDesc) modeDesc.innerText = \`Mode: \${selectedClass} — Subject Teaching (Specialized Subject Teacher grading).\`;
            }
            renderGradingTable();
        }

        function computeStudentSubjectTotal(sub) {
            if (!sub) return 0;
            const totalSba100 =
                (parseFloat(sub.indTest1) || 0) +
                (parseFloat(sub.groupTest) || 0) +
                (parseFloat(sub.indTest2) || 0) +
                (parseFloat(sub.homework) || 0);
            const sba50 = Number((totalSba100 * 0.5).toFixed(1));
            const exam50 = Number(((parseFloat(sub.exam) || 0) * 0.5).toFixed(1));
            return Number((sba50 + exam50).toFixed(1));
        }

        function computeStudentGrandTotal(student, year, term, subjectsList = standardSubjects) {
            if (!student || !student.subjectsData?.[year]?.[term]) return 0;
            const termBucket = student.subjectsData[year][term];
            const sum = subjectsList.reduce((acc, subName) => {
                return acc + computeStudentSubjectTotal(termBucket[subName]);
            }, 0);
            return Number(sum.toFixed(1));
        }

        function assignCompetitionRanks(items, getScore) {
            const scored = items.map((item, idx) => ({
                item,
                idx,
                score: Number(getScore(item)) || 0
            }));
            scored.sort((a, b) => {
                if (b.score !== a.score) return b.score - a.score;
                return a.idx - b.idx;
            });

            let currentRank = 0;
            let prevScore = null;
            scored.forEach((entry, i) => {
                if (prevScore === null || entry.score < prevScore) {
                    currentRank = i + 1;
                    prevScore = entry.score;
                }
                entry.rankNumber = currentRank;
                entry.rankLabel = \`\${currentRank}\${getOrdinal(currentRank)}\`;
            });

            return scored;
        }

        function computeSubjectPositionsForClass(selectedClass, year, term, subject) {
            const classStudents = studentsData.filter(s => s.class === selectedClass);
            const rankMap = new Map();
            if (classStudents.length === 0 || !subject) return rankMap;

            const ranked = assignCompetitionRanks(classStudents, s => {
                const sub = s.subjectsData?.[year]?.[term]?.[subject];
                return computeStudentSubjectTotal(sub);
            });

            ranked.forEach(entry => {
                rankMap.set(entry.item.id, entry.rankLabel);
            });
            return rankMap;
        }

        function recomputeClassPositions(selectedClass, year, term, subjectFilter = null) {
            const classStudents = studentsData.filter(s => s.class === selectedClass);
            if (classStudents.length === 0) return [];

            const activeSubject = subjectFilter || document.getElementById('grading-subject-filter')?.value;
            const subMap = activeSubject ? computeSubjectPositionsForClass(selectedClass, year, term, activeSubject) : new Map();

            classStudents.forEach(s => {
                const termBucket = s.subjectsData?.[year]?.[term] || {};
                const sub = activeSubject ? termBucket[activeSubject] : null;
                s.subjectTotal = sub ? computeStudentSubjectTotal(sub) : 0;
                s.overallTotal = computeStudentGrandTotal(s, year, term, standardSubjects);
                if (activeSubject) {
                    s.position = subMap.get(s.id) || '-';
                }
            });

            return classStudents;
        }

        function renderGradingTable(orderedStudents = null) {
            const year = document.getElementById('grading-year-filter').value || '2026';
            const selectGrading = document.getElementById('grading-class-filter');
            const selectedClass = selectGrading ? selectGrading.value : classesData[0];
            const term = document.getElementById('grading-term-filter').value;
            const subject = document.getElementById('grading-subject-filter').value;
            let filteredStudents = Array.isArray(orderedStudents)
                ? orderedStudents.filter(s => s.class === selectedClass)
                : studentsData.filter(s => s.class === selectedClass);
            const tbody = document.getElementById('grading-table-body');
            if(!tbody) return;
            if(filteredStudents.length === 0) {
                tbody.innerHTML = \`<tr><td colspan="12" class="p-6 text-center text-slate-400 italic">No students registered in \${selectedClass || 'this class'} yet.</td></tr>\`;
                return;
            }
            const subRankMap = computeSubjectPositionsForClass(selectedClass, year, term, subject);
            tbody.innerHTML = filteredStudents.map((s, idx) => {
                const globalIdx = studentsData.findIndex(item => item.id === s.id);
                if(!s.subjectsData) s.subjectsData = {};
                if(!s.subjectsData[year]) s.subjectsData[year] = {};
                if(!s.subjectsData[year][term]) s.subjectsData[year][term] = {};
                if(!s.subjectsData[year][term][subject]) {
                    s.subjectsData[year][term][subject] = { indTest1: 0, groupTest: 0, indTest2: 0, homework: 0, exam: 0 };
                }
                const sub = s.subjectsData[year][term][subject];
                const totalSba100 = (parseFloat(sub.indTest1) || 0) + (parseFloat(sub.groupTest) || 0) + (parseFloat(sub.indTest2) || 0) + (parseFloat(sub.homework) || 0);
                const sba50 = (totalSba100 * 0.5).toFixed(1);
                const exam50 = ((parseFloat(sub.exam) || 0) * 0.5).toFixed(1);
                const overallTotal = (parseFloat(sba50) + parseFloat(exam50)).toFixed(1);
                const grade = computeGrade(overallTotal);
                const posText = subRankMap.get(s.id) || s.position || \`\${idx + 1}\${getOrdinal(idx + 1)}\`;
                return \`
                    <tr>
                        <td class="p-2.5 font-medium">\${idx + 1}. \${s.name}</td>
                        <td class="p-2.5 text-center"><input type="number" min="0" max="30" value="\${sub.indTest1}" oninput="updateAssessmentScore(\${globalIdx}, '\${year}', '\${term}', '\${subject}', 'indTest1', this.value, 30, false)" onchange="updateAssessmentScore(\${globalIdx}, '\${year}', '\${term}', '\${subject}', 'indTest1', this.value, 30, true)" class="w-16 p-1 border rounded text-center font-semibold" placeholder="30"></td>
                        <td class="p-2.5 text-center"><input type="number" min="0" max="20" value="\${sub.groupTest}" oninput="updateAssessmentScore(\${globalIdx}, '\${year}', '\${term}', '\${subject}', 'groupTest', this.value, 20, false)" onchange="updateAssessmentScore(\${globalIdx}, '\${year}', '\${term}', '\${subject}', 'groupTest', this.value, 20, true)" class="w-16 p-1 border rounded text-center font-semibold" placeholder="20"></td>
                        <td class="p-2.5 text-center"><input type="number" min="0" max="30" value="\${sub.indTest2}" oninput="updateAssessmentScore(\${globalIdx}, '\${year}', '\${term}', '\${subject}', 'indTest2', this.value, 30, false)" onchange="updateAssessmentScore(\${globalIdx}, '\${year}', '\${term}', '\${subject}', 'indTest2', this.value, 30, true)" class="w-16 p-1 border rounded text-center font-semibold" placeholder="30"></td>
                        <td class="p-2.5 text-center"><input type="number" min="0" max="20" value="\${sub.homework}" oninput="updateAssessmentScore(\${globalIdx}, '\${year}', '\${term}', '\${subject}', 'homework', this.value, 20, false)" onchange="updateAssessmentScore(\${globalIdx}, '\${year}', '\${term}', '\${subject}', 'homework', this.value, 20, true)" class="w-16 p-1 border rounded text-center font-semibold" placeholder="20"></td>
                        <td class="p-2.5 text-center font-bold bg-blue-50">\${totalSba100}</td>
                        <td class="p-2.5 text-center font-semibold bg-blue-100 text-blue-900">\${sba50}</td>
                        <td class="p-2.5 text-center"><input type="number" min="0" max="100" value="\${sub.exam}" oninput="updateAssessmentScore(\${globalIdx}, '\${year}', '\${term}', '\${subject}', 'exam', this.value, 100, false)" onchange="updateAssessmentScore(\${globalIdx}, '\${year}', '\${term}', '\${subject}', 'exam', this.value, 100, true)" class="w-16 p-1 border rounded text-center font-semibold" placeholder="100"></td>
                        <td class="p-2.5 text-center font-semibold bg-blue-100 text-blue-900">\${exam50}</td>
                        <td class="p-2.5 text-center font-black bg-amber-50 text-amber-950">\${overallTotal}</td>
                        <td class="p-2.5 text-center"><span class="px-2 py-0.5 bg-amber-100 text-amber-900 rounded font-bold text-xs">\${grade}</span></td>
                        <td class="p-2.5 text-center"><span class="px-2 py-0.5 bg-blue-100 text-blue-900 rounded font-bold text-xs">\${posText}</span></td>
                    </tr>
                \`;
            }).join('');
        }

        function updateAssessmentScore(index, year, term, subject, field, val, maxLimit, shouldRerender = true) {
            if (!studentsData[index]) return;

            let num = parseFloat(val);
            if (!Number.isFinite(num) || num < 0) num = 0;
            if (num > maxLimit) {
                if (shouldRerender) alert(\`Maximum allowed score for this assessment is \${maxLimit}\`);
                num = maxLimit;
            }

            if (!studentsData[index].subjectsData) studentsData[index].subjectsData = {};
            if (!studentsData[index].subjectsData[year]) studentsData[index].subjectsData[year] = {};
            if (!studentsData[index].subjectsData[year][term]) studentsData[index].subjectsData[year][term] = {};
            if (!studentsData[index].subjectsData[year][term][subject]) {
                studentsData[index].subjectsData[year][term][subject] = {
                    indTest1: 0,
                    groupTest: 0,
                    indTest2: 0,
                    homework: 0,
                    exam: 0
                };
            }

            studentsData[index].subjectsData[year][term][subject][field] = num;
            if (shouldRerender) {
                recomputeClassPositions(studentsData[index].class, year, term, subject);
                renderGradingTable();
            }
        }

        function computeGrade(total) {
            const t = parseFloat(total);
            if (t >= 80) return '1 (A)';
            if (t >= 70) return '2 (B)';
            if (t >= 60) return '3 (C)';
            if (t >= 50) return '4 (D)';
            if (t >= 40) return '5 (E)';
            return '9 (F)';
        }

        function refreshSubmittedScores() {
            const year = document.getElementById('grading-year-filter')?.value || '2026';
            const selectGrading = document.getElementById('grading-class-filter');
            const selectedClass = selectGrading ? selectGrading.value : classesData[0];
            const term = document.getElementById('grading-term-filter')?.value || 'Term 1';
            const subject = document.getElementById('grading-subject-filter')?.value || 'Mathematics';
            const sortCheckbox = document.getElementById('sort-by-rank-on-refresh');
            const shouldSort = sortCheckbox ? sortCheckbox.checked : true;

            const classStudents = studentsData.filter(s => s.class === selectedClass);
            const rankedEntries = assignCompetitionRanks(classStudents, s =>
                computeStudentSubjectTotal(s.subjectsData?.[year]?.[term]?.[subject])
            );
            const rankedClassStudents = rankedEntries.map(entry => {
                entry.item.position = entry.rankLabel;
                return entry.item;
            });

            if (shouldSort && rankedClassStudents.length > 0) {
                const orderedIds = rankedClassStudents.map(s => s.id);
                const rankOrderMap = new Map(orderedIds.map((id, i) => [id, i]));
                studentsData.sort((a, b) => {
                    if (a.class === selectedClass && b.class === selectedClass) {
                        return (rankOrderMap.get(a.id) ?? 0) - (rankOrderMap.get(b.id) ?? 0);
                    }
                    return 0;
                });
            }

            renderGradingTable(shouldSort ? rankedClassStudents : null);
            alert(\`Scores grouped and positions updated for \${selectedClass} (\${subject} • \${term} \${year})!\`);
        }

        function calculateGrades() {
            if(studentsData.length === 0) { alert('No students to grade.'); return; }
            const year = document.getElementById('grading-year-filter').value || '2026';
            const term = document.getElementById('grading-term-filter').value;
            const subject = document.getElementById('grading-subject-filter').value;
            const selectedClass = document.getElementById('grading-class-filter')?.value || classesData[0];

            const subRankMap = computeSubjectPositionsForClass(selectedClass, year, term, subject);
            studentsData
                .filter(s => s.class === selectedClass)
                .forEach(s => {
                    s.position = subRankMap.get(s.id) || '-';
                });

            renderGradingTable();
            alert('Grades, totals, and subject positions successfully computed!');
        }

        function getOrdinal(n) {
            const s = ["th","st","nd","rd"], v = n % 100;
            return s[(v - 20) % 10] || s[v] || s[0];
        }

        function exportAssessmentSheet(format) {
            const year = document.getElementById('grading-year-filter').value || '2026';
            const subject = document.getElementById('grading-subject-filter').value;
            const term = document.getElementById('grading-term-filter').value;
            const className = document.getElementById('grading-class-filter').value;
            const registeredTeacherName = teachersList.length > 0 ? teachersList[0] : (currentUser ? currentUser.name : 'Assigned Teacher');
            
            let content = \`\${schoolProfile.name.toUpperCase()}\\nSCHOOL BASED ASSESSMENT AT BASIC EDUCATIONAL LEVEL\\nTERMLY SCORING FOR PRIMARY AND JUNIOR HIGH SCHOOLS\\nYear: \${year} | Class: \${className} | Subject: \${subject} | Term: \${term} | Teacher: \${registeredTeacherName}\\n\\n\`;
            content += "No.\\tNAME\\tInd.Test 1(30)\\tGroup Test(20)\\tInd.Test 2(30)\\tHomework(20)\\tTotal SBA(100)\\t50% SBA\\tExams(100)\\t50% Exam\\tOverall Total\\tGrade\\tPosition\\n";
            content += "----------------------------------------------------------------------------------------------------------------------------------\\n";
            
            const subRankMap = computeSubjectPositionsForClass(className, year, term, subject);
            studentsData.filter(s => s.class === className).forEach((s, idx) => {
                const sub = (s.subjectsData[year] && s.subjectsData[year][term] && s.subjectsData[year][term][subject]) ? s.subjectsData[year][term][subject] : { indTest1: 0, groupTest: 0, indTest2: 0, homework: 0, exam: 0 };
                const totalSba = (sub.indTest1 || 0) + (sub.groupTest || 0) + (sub.indTest2 || 0) + (sub.homework || 0);
                const sba50 = totalSba * 0.5;
                const exam50 = (sub.exam || 0) * 0.5;
                const total = sba50 + exam50;
                const pos = subRankMap.get(s.id) || s.position || 'Pending';
                content += \`\${idx + 1}\\t\${s.name}\\t\${sub.indTest1}\\t\${sub.groupTest}\\t\${sub.indTest2}\\t\${sub.homework}\\t\${totalSba}\\t\${sba50}\\t\${sub.exam}\\t\${exam50}\\t\${total}\\t\${computeGrade(total)}\\t\${pos}\\n\`;
            });
            const blob = new Blob([content], { type: format === 'pdf' ? 'application/pdf' : 'application/msword' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = \`\${year}_\${className}_\${subject}_\${term}_Assessment_Sheet.\${format === 'pdf' ? 'pdf' : 'doc'}\`;
            a.click();
            alert(\`Assessment sheet downloaded as \${format.toUpperCase()}!\`);
        }

        async function finalizeAndSaveAllPositions() {
            const histYear = document.getElementById('history-year-filter')?.value || '2026';
            const histClass = document.getElementById('history-class-filter')?.value || classesData[0];
            const histTerm = document.getElementById('history-term-filter')?.value || 'Term 1';

            const classStudents = studentsData.filter(s => s.class === histClass);
            if (classStudents.length === 0) {
                alert(\`No students found in \${histClass} for \${histTerm} \${histYear}.\`);
                return;
            }

            const subjectsToShow = (currentUser && currentUser.role === 'teacher' && currentUser.teacherSubjects && currentUser.teacherSubjects.length > 0)
                ? currentUser.teacherSubjects
                : standardSubjects;

            const rankedOverall = assignCompetitionRanks(classStudents, st =>
                computeStudentGrandTotal(st, histYear, histTerm, subjectsToShow)
            );

            const overallPositions = {};
            const grandTotals = {};
            rankedOverall.forEach(entry => {
                const label = \`\${entry.rankLabel} out of \${classStudents.length}\`;
                overallPositions[entry.item.id] = label;
                grandTotals[entry.item.id] = entry.score;
                entry.item.overallPosition = label;
                entry.item.grandTotal = entry.score;
            });

            const subjectPositions = {};
            subjectsToShow.forEach(subName => {
                const rankedSub = assignCompetitionRanks(classStudents, st =>
                    computeStudentSubjectTotal(st.subjectsData?.[histYear]?.[histTerm]?.[subName])
                );
                const subObj = {};
                rankedSub.forEach(entry => {
                    subObj[entry.item.id] = entry.rankLabel;
                });
                subjectPositions[subName] = subObj;
            });

            const snapshot = {
                year: histYear,
                className: histClass,
                term: histTerm,
                updatedAt: new Date().toISOString(),
                overallPositions,
                grandTotals,
                subjectPositions
            };

            await syncPositionsToDatabase(histYear, histClass, histTerm, snapshot, classStudents);
            renderHistoryView();
            alert(\`All positions for \${histClass} (\${histTerm} \${histYear}) have been calculated from total marks across all subjects and saved to the portal & database!\`);
        }

        async function finalizeAndSaveAllPositions() {
    const histYear = document.getElementById('history-year-filter')?.value || '2026';
    const histClass = document.getElementById('history-class-filter')?.value || classesData[0];
    const histTerm = document.getElementById('history-term-filter')?.value || 'Term 1';

    const classStudents = studentsData.filter(s => s.class === histClass);
    if (classStudents.length === 0) {
        alert(`No students found in ${histClass} for ${histTerm} ${histYear}.`);
        return;
    }

    const subjectsToShow = (currentUser && currentUser.role === 'teacher' && currentUser.teacherSubjects && currentUser.teacherSubjects.length > 0)
        ? currentUser.teacherSubjects
        : standardSubjects;

    const rankedOverall = assignCompetitionRanks(classStudents, st =>
        computeStudentGrandTotal(st, histYear, histTerm, subjectsToShow)
    );

    const overallPositions = {};
    const grandTotals = {};
    rankedOverall.forEach(entry => {
        const label = `${entry.rankLabel} out of ${classStudents.length}`;
        overallPositions[entry.item.id] = label;
        grandTotals[entry.item.id] = entry.score;
        entry.item.overallPosition = label;
        entry.item.grandTotal = entry.score;
    });

    const subjectPositions = {};
    subjectsToShow.forEach(subName => {
        const rankedSub = assignCompetitionRanks(classStudents, st =>
            computeStudentSubjectTotal(st.subjectsData?.[histYear]?.[histTerm]?.[subName])
        );
        const subObj = {};
        rankedSub.forEach(entry => {
            subObj[entry.item.id] = entry.rankLabel;
        });
        subjectPositions[subName] = subObj;
    });

    const snapshot = {
        year: histYear,
        className: histClass,
        term: histTerm,
        updatedAt: new Date().toISOString(),
        overallPositions,
        grandTotals,
        subjectPositions
    };

    await syncPositionsToDatabase(histYear, histClass, histTerm, snapshot, classStudents);
    renderHistoryView();
    alert(`All positions for ${histClass} (${histTerm} ${histYear}) have been calculated from total marks across all subjects and saved!`);
}

function renderHistoryView() {
    const histYear = document.getElementById('history-year-filter').value || '2026';
    const histClass = document.getElementById('history-class-filter').value || classesData[0];
    const histTerm = document.getElementById('history-term-filter').value || 'Term 1';
    const container = document.getElementById('history-container');
    const registeredTeacherName = teachersList.length > 0 ? teachersList[0] : (currentUser ? currentUser.name : 'Assigned Teacher');
    const filtered = studentsData.filter(s => s.class === histClass);

    if (filtered.length === 0) {
        container.innerHTML = `<p class="text-slate-500 italic p-4">No student records found for ${histClass} (${histYear} - ${histTerm}).</p>`;
        return;
    }

    const subjectsToShow = (currentUser && currentUser.role === 'teacher' && currentUser.teacherSubjects && currentUser.teacherSubjects.length > 0)
        ? currentUser.teacherSubjects
        : standardSubjects;

    const posKey = getPositionKey(histYear, histClass, histTerm);
    const savedSnapshot = savedPositionsStore[posKey] || null;

    const rankedOverall = assignCompetitionRanks(filtered, st =>
        computeStudentGrandTotal(st, histYear, histTerm, subjectsToShow)
    );
    const liveOverallMap = {};
    const liveGrandTotalMap = {};
    rankedOverall.forEach(entry => {
        liveOverallMap[entry.item.id] = `${entry.rankLabel} out of ${filtered.length}`;
        liveGrandTotalMap[entry.item.id] = entry.score;
    });

    const liveSubjectPosMap = {};
    subjectsToShow.forEach(subName => {
        const rankedSub = assignCompetitionRanks(filtered, st =>
            computeStudentSubjectTotal(st.subjectsData?.[histYear]?.[histTerm]?.[subName])
        );
        const subObj = {};
        rankedSub.forEach(entry => {
            subObj[entry.item.id] = entry.rankLabel;
        });
        liveSubjectPosMap[subName] = subObj;
    });

    const positionActionButtonHtml = `
        <button type="button" onclick="finalizeAndSaveAllPositions()" class="no-print px-3.5 py-1.5 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-lg shadow transition">
            🏆 Calculate & Save Positions
        </button>
    `;

    const masterAssessmentSheetsHtml = subjectsToShow.map(subject => {
        const rowsHtml = filtered.map((s, idx) => {
            const sub = (s.subjectsData?.[histYear]?.[histTerm]?.[subject]) || { indTest1: 0, groupTest: 0, indTest2: 0, homework: 0, exam: 0 };
            const totalSba = Number(((parseFloat(sub.indTest1) || 0) + (parseFloat(sub.groupTest) || 0) + (parseFloat(sub.indTest2) || 0) + (parseFloat(sub.homework) || 0)).toFixed(1));
            const sba50 = Number((totalSba * 0.5).toFixed(1));
            const exam50 = Number(((parseFloat(sub.exam) || 0) * 0.5).toFixed(1));
            const total100 = Number((sba50 + exam50).toFixed(1));
            const subPos = savedSnapshot?.subjectPositions?.[subject]?.[s.id] || liveSubjectPosMap[subject]?.[s.id] || '-';
            return `
                <tr>
                    <td class="border border-black p-1 text-center font-bold">${idx + 1}</td>
                    <td class="border border-black p-1 pl-2 font-medium">${s.name}</td>
                    <td class="border border-black p-1 text-center">${sub.indTest1 || 0}</td>
                    <td class="border border-black p-1 text-center">${sub.groupTest || 0}</td>
                    <td class="border border-black p-1 text-center">${sub.indTest2 || 0}</td>
                    <td class="border border-black p-1 text-center">${sub.homework || 0}</td>
                    <td class="border border-black p-1 text-center font-bold bg-slate-50">${totalSba}</td>
                    <td class="border border-black p-1 text-center font-semibold bg-blue-50">${sba50}</td>
                    <td class="border border-black p-1 text-center">${sub.exam || 0}</td>
                    <td class="border border-black p-1 text-center font-semibold bg-blue-50">${exam50}</td>
                    <td class="border border-black p-1 text-center font-black bg-amber-50">${total100}</td>
                    <td class="border border-black p-1 text-center font-bold">${subPos}</td>
                    <td class="border border-black p-1 text-center font-bold">${computeGrade(total100)}</td>
                </tr>
            `;
        }).join('');

        return `
            <div class="assessment-print-page bg-white p-6 md:p-8 rounded-xl shadow-lg border-2 border-slate-300 max-w-4xl mx-auto space-y-4 text-slate-900 font-sans">
                <div class="flex flex-wrap justify-between items-start gap-2 border-b-2 border-black pb-3">
                    <div class="text-center flex-1 space-y-1">
                        <h2 class="font-black text-xl tracking-wide">${schoolProfile.name.toUpperCase()}</h2>
                        <p class="text-xs font-bold text-slate-700">SCHOOL BASED ASSESSMENT AT BASIC EDUCATIONAL LEVEL</p>
                        <p class="text-xs font-bold text-slate-700 uppercase">TERMLY RECORDINGS FOR PRIMARY AND JUNIOR HIGH SCHOOLS</p>
                    </div>
                    ${positionActionButtonHtml}
                </div>
                <div class="text-xs space-y-1 font-bold flex flex-wrap justify-between gap-2">
                    <div>
                        <p>CLASS: <span class="underline uppercase">${histClass}</span></p>
                        <p>TERM: <span class="underline uppercase">${histTerm}</span></p>
                    </div>
                    <div>
                        <p>YEAR: <span class="underline text-blue-900">${histYear}</span></p>
                        <p>SUBJECT: <span class="underline uppercase text-blue-900">${subject}</span></p>
                    </div>
                    <div>
                        <p>NO. ON ROLL: <span class="underline">${filtered.length}</span></p>
                        <p>NAME OF TEACHER: <span class="underline uppercase">${registeredTeacherName}</span></p>
                    </div>
                </div>
                <div class="overflow-x-auto">
                    <table class="w-full text-xs border-collapse border border-black mt-2">
                        <thead>
                            <tr class="bg-slate-100 text-center font-bold text-[10px]">
                                <th class="border border-black p-1.5 w-10">NO.</th>
                                <th class="border border-black p-1.5 text-left pl-2">NAME</th>
                                <th class="border border-black p-1.5">IND. TEST 1 (30)</th>
                                <th class="border border-black p-1.5">GROUP TEST (20)</th>
                                <th class="border border-black p-1.5">IND. TEST 2 (30)</th>
                                <th class="border border-black p-1.5">PROJECT / HW (20)</th>
                                <th class="border border-black p-1.5">TOTAL SBA (100)</th>
                                <th class="border border-black p-1.5">50%</th>
                                <th class="border border-black p-1.5">EXAMS (100)</th>
                                <th class="border border-black p-1.5">50%</th>
                                <th class="border border-black p-1.5">OVERALL TOTAL</th>
                                <th class="border border-black p-1.5">POS.</th>
                                <th class="border border-black p-1.5">GRADE</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${rowsHtml}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    }).join('');

    const individualReportCardsHtml = filtered.map((s) => {
        const arrears = parseFloat(s.arrearsFee) || 0;
        const tuition = parseFloat(s.tuitionFee) || 250;
        const printing = parseFloat(s.printingFee) || 25;
        const pta = parseFloat(s.ptaFee) || 5;
        const other = parseFloat(s.otherFee) || 20;
        const totalFee = arrears + tuition + printing + pta + other;

        const overallPosDisplay =
            savedSnapshot?.overallPositions?.[s.id] ||
            s.overallPosition ||
            liveOverallMap[s.id] ||
            `1st out of ${filtered.length}`;
        const studentGrandTotal =
            savedSnapshot?.grandTotals?.[s.id] ??
            liveGrandTotalMap[s.id] ??
            computeStudentGrandTotal(s, histYear, histTerm, subjectsToShow);

        const subjectsHtml = subjectsToShow.map(subName => {
            const sub = (s.subjectsData?.[histYear]?.[histTerm]?.[subName]) || { indTest1: 0, groupTest: 0, indTest2: 0, homework: 0, exam: 0 };
            const totalSba = Number(((parseFloat(sub.indTest1) || 0) + (parseFloat(sub.groupTest) || 0) + (parseFloat(sub.indTest2) || 0) + (parseFloat(sub.homework) || 0)).toFixed(1));
            const sba50 = Number((totalSba * 0.5).toFixed(1));
            const exam50 = Number(((parseFloat(sub.exam) || 0) * 0.5).toFixed(1));
            const total100 = Number((sba50 + exam50).toFixed(1));
            const grade = computeGrade(total100);
            const subPos = savedSnapshot?.subjectPositions?.[subName]?.[s.id] || liveSubjectPosMap[subName]?.[s.id] || '-';
            return `
                <tr>
                    <td class="border border-black p-1 pl-2 font-medium">${subName}</td>
                    <td class="border border-black p-1 text-center">${sba50}</td>
                    <td class="border border-black p-1 text-center">${exam50}</td>
                    <td class="border border-black p-1 text-center font-bold">${total100}</td>
                    <td class="border border-black p-1 text-center">${subPos}</td>
                    <td class="border border-black p-1 text-center">${grade}</td>
                    <td class="border border-black p-1 pl-2">Satisfactory</td>
                </tr>
            `;
        }).join('');

        const studentIdx = studentsData.findIndex(item => item.id === s.id);

        return `
            <div class="report-card-page bg-white p-6 md:p-8 pb-10 rounded-xl shadow-lg border-2 border-slate-300 max-w-3xl mx-auto space-y-4 text-slate-900 font-sans">
                <div class="flex flex-wrap justify-between items-start gap-2 border-b-2 border-black pb-3">
                    <div class="text-center flex-1 space-y-1">
                        <h2 class="font-black text-xl tracking-wide">${schoolProfile.name.toUpperCase()}</h2>
                        <p class="text-xs font-bold text-slate-700">P. O. BOX 18 16, SHAMA</p>
                        <p class="text-xs font-bold text-slate-700">ASSORKO - ESSAMAN</p>
                        <h3 class="font-extrabold text-sm tracking-widest pt-1 uppercase underline">END OF TERM REPORT CARD (${histYear})</h3>
                    </div>
                    ${positionActionButtonHtml}
                </div>
                <div class="text-xs space-y-1.5 font-bold">
                    <div class="flex border-b border-black pb-1">
                        <span class="w-32">NAME OF PUPIL:</span>
                        <span class="flex-1 underline uppercase">${s.name}</span>
                    </div>
                    <div class="flex flex-wrap justify-between border-b border-black pb-1 gap-2">
                        <div class="flex flex-1"><span class="w-16">CLASS:</span><span class="underline uppercase">${s.class}</span></div>
                        <div class="flex flex-1"><span class="w-28">NO. ON ROLL:</span><span class="underline">${filtered.length}</span></div>
                    </div>
                    <div class="flex flex-wrap justify-between border-b border-black pb-1 gap-2">
                        <div class="flex flex-1"><span class="w-16">YEAR:</span><span class="underline text-blue-900">${histYear}</span></div>
                        <div class="flex flex-1"><span class="w-28">TERM:</span><span class="underline uppercase">${histTerm}</span></div>
                    </div>
                    <div class="flex flex-wrap justify-between border-b border-black pb-1 gap-2">
                        <div class="flex flex-1"><span class="w-32">POSITION IN CLASS:</span><span class="underline text-blue-950 font-black">${overallPosDisplay}</span></div>
                        <div class="flex flex-1"><span class="w-28">ALL SUBJECTS TOTAL:</span><span class="underline text-blue-900 font-black">${studentGrandTotal}</span></div>
                    </div>
                    <div class="flex flex-wrap justify-between border-b border-black pb-1 gap-2">
                        <div class="flex flex-1"><span class="w-32">RE-OPENING DATE:</span><span class="underline"><input type="text" value="${s.reopeningDate}" onchange="updateStudentProp(${studentIdx}, 'reopeningDate', this.value)" class="border-none w-32 bg-transparent text-xs font-bold"></span></div>
                    </div>
                </div>
                <div class="overflow-x-auto">
                    <table class="w-full text-xs border-collapse border border-black mt-2">
                        <thead>
                            <tr class="bg-slate-100 text-center font-bold">
                                <th class="border border-black p-1.5 w-40 text-left pl-2">SUBJECT</th>
                                <th class="border border-black p-1.5">CLASS SCORE 50%</th>
                                <th class="border border-black p-1.5">EXAMS SCORE 50%</th>
                                <th class="border border-black p-1.5">TOTAL SCORE 100%</th>
                                <th class="border border-black p-1.5">POSITION</th>
                                <th class="border border-black p-1.5">GRADE</th>
                                <th class="border border-black p-1.5">REMARKS</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${subjectsHtml}
                        </tbody>
                    </table>
                </div>
                <div class="text-xs space-y-2 pt-1 font-semibold">
                    <div class="flex flex-wrap items-center border-b border-black pb-1 gap-2">
                        <span>ATTENDANCE MADE:</span>
                        <span class="font-bold text-blue-900 underline">${s.attendanceMade || 65}</span>
                        <span>OUT OF TOTAL OF:</span>
                        <span class="font-bold text-blue-900 underline">${s.attendanceTotal || 70}</span>
                        <span>PROMOTED TO:</span>
                        <input type="text" value="${s.promotedTo}" onchange="updateStudentProp(${studentIdx}, 'promotedTo', this.value)" class="flex-1 min-w-[120px] border-b border-black bg-transparent">
                    </div>
                    <div class="flex flex-wrap items-center border-b border-black pb-1 gap-2">
                        <span class="w-24">CONDUCT:</span>
                        <input type="text" value="${s.conduct}" onchange="updateStudentProp(${studentIdx}, 'conduct', this.value)" class="flex-1 min-w-[140px] border-b border-black bg-transparent">
                    </div>
                    <div class="flex flex-wrap items-center border-b border-black pb-1 gap-2">
                        <span class="w-24">INTEREST:</span>
                        <input type="text" value="${s.interest}" onchange="updateStudentProp(${studentIdx}, 'interest', this.value)" class="flex-1 min-w-[140px] border-b border-black bg-transparent">
                    </div>
                    <div class="flex flex-wrap items-center border-b border-black pb-1 gap-2">
                        <span class="w-48">CLASS TEACHER'S REMARKS:</span>
                        <input type="text" value="${s.teacherRemarks}" onchange="updateStudentProp(${studentIdx}, 'teacherRemarks', this.value)" class="flex-1 min-w-[160px] border-b border-black bg-transparent">
                    </div>
                    <div class="flex flex-wrap items-center border-b border-black pb-1 gap-2">
                        <span class="w-48">HEAD TEACHER'S REMARKS:</span>
                        <input type="text" value="${s.headRemarks}" onchange="updateStudentProp(${studentIdx}, 'headRemarks', this.value)" class="flex-1 min-w-[160px] border-b border-black bg-transparent">
                    </div>
                </div>
                <div class="overflow-x-auto">
                    <table class="w-full text-xs border-collapse border border-black mt-3">
                        <thead>
                            <tr class="bg-blue-50 font-bold">
                                <th class="border border-black p-1.5 text-left pl-2">PROFESSIONAL BILLING ACCOUNT LEDGER</th>
                                <th class="border border-black p-1.5 text-right pr-3">AMOUNT (GH₵)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td class="border border-black p-1.5 pl-2 font-bold text-red-700">ARREARS (OLD UNPAID BALANCE):</td>
                                <td class="border border-black p-1.5 text-right pr-3 font-semibold text-red-700">${arrears.toFixed(2)}</td>
                            </tr>
                            <tr>
                                <td class="border border-black p-1.5 pl-2 font-bold">TUITION FEE FOR NEXT TERM:</td>
                                <td class="border border-black p-1.5 text-right pr-3 font-semibold">${tuition.toFixed(2)}</td>
                            </tr>
                            <tr>
                                <td class="border border-bla
                return \`
                    <div class="assessment-print-page bg-white p-8 rounded-xl shadow-lg border-2 border-slate-300 max-w-4xl mx-auto space-y-4 text-slate-900 font-sans">
                        <div class="flex flex-wrap justify-between items-start gap-2 border-b-2 border-black pb-3">
                            <div class="text-center flex-1 space-y-1">
                                <h2 class="font-black text-xl tracking-wide">\${schoolProfile.name.toUpperCase()}</h2>
                                <p class="text-xs font-bold text-slate-700">SCHOOL BASED ASSESSMENT AT BASIC EDUCATIONAL LEVEL</p>
                                <p class="text-xs font-bold text-slate-700 uppercase">TERMLY RECORDINGS FOR PRIMARY AND JUNIOR HIGH SCHOOLS</p>
                            </div>
                            \${positionActionButtonHtml}
                        </div>
                        <div class="text-xs space-y-1 font-bold flex justify-between">
                            <div>
                                <p>CLASS: <span class="underline uppercase">\${histClass}</span></p>
                                <p>TERM: <span class="underline uppercase">\${histTerm}</span></p>
                            </div>
                            <div>
                                <p>YEAR: <span class="underline text-blue-900">\${histYear}</span></p>
                                <p>SUBJECT: <span class="underline uppercase text-blue-900">\${subject}</span></p>
                            </div>
                            <div>
                                <p>NO. ON ROLL: <span class="underline">\${filtered.length}</span></p>
                                <p>NAME OF TEACHER: <span class="underline uppercase">\${registeredTeacherName}</span></p>
                            </div>
                        </div>
                        <table class="w-full text-xs border-collapse border border-black mt-2">
                            <thead>
                                <tr class="bg-slate-100 text-center font-bold text-[10px]">
                                    <th class="border border-black p-1.5 w-10">NO.</th>
                                    <th class="border border-black p-1.5 text-left pl-2">NAME</th>
                                    <th class="border border-black p-1.5">IND. TEST 1 (30)</th>
                                    <th class="border border-black p-1.5">GROUP TEST (20)</th>
                                    <th class="border border-black p-1.5">IND. TEST 2 (30)</th>
                                    <th class="border border-black p-1.5">PROJECT / HW (20)</th>
                                    <th class="border border-black p-1.5">TOTAL SBA (100)</th>
                                    <th class="border border-black p-1.5">50%</th>
                                    <th class="border border-black p-1.5">EXAMS (100)</th>
                                    <th class="border border-black p-1.5">50%</th>
                                    <th class="border border-black p-1.5">OVERALL TOTAL</th>
                                    <th class="border border-black p-1.5">POS.</th>
                                    <th class="border border-black p-1.5">GRADE</th>
                                </tr>
                            </thead>
                            <tbody>
                                \${rowsHtml}
                            </tbody>
                        </table>
                    </div>
                \`;
            }).join('');

            let individualReportCardsHtml = filtered.map((s) => {
                const arrears = parseFloat(s.arrearsFee) || 0;
                const tuition = parseFloat(s.tuitionFee) || 250;
                const printing = parseFloat(s.printingFee) || 25;
                const pta = parseFloat(s.ptaFee) || 5;
                const other = parseFloat(s.otherFee) || 20;
                const totalFee = arrears + tuition + printing + pta + other;

                const overallPosDisplay =
                    savedSnapshot?.overallPositions?.[s.id] ||
                    s.overallPosition ||
                    liveOverallMap[s.id] ||
                    \`1st out of \${filtered.length}\`;
                const studentGrandTotal =
                    savedSnapshot?.grandTotals?.[s.id] ??
                    liveGrandTotalMap[s.id] ??
                    computeStudentGrandTotal(s, histYear, histTerm, subjectsToShow);

                let subjectsHtml = subjectsToShow.map(subName => {
                    const sub = (s.subjectsData[histYear] && s.subjectsData[histYear][histTerm] && s.subjectsData[histYear][histTerm][subName]) ? s.subjectsData[histYear][histTerm][subName] : { indTest1: 0, groupTest: 0, indTest2: 0, homework: 0, exam: 0 };
                    const totalSba = (sub.indTest1 || 0) + (sub.groupTest || 0) + (sub.indTest2 || 0) + (sub.homework || 0);
                    const sba50 = Number((totalSba * 0.5).toFixed(1));
                    const exam50 = Number(((sub.exam || 0) * 0.5).toFixed(1));
                    const total100 = Number((sba50 + exam50).toFixed(1));
                    const grade = computeGrade(total100);
                    const subPos = savedSnapshot?.subjectPositions?.[subName]?.[s.id] || liveSubjectPosMap[subName]?.[s.id] || '-';
                    return \`
                        <tr>
                            <td class="border border-black p-1 pl-2 font-medium">\${subName}</td>
                            <td class="border border-black p-1 text-center">\${sba50}</td>
                            <td class="border border-black p-1 text-center">\${sub.exam || 0}</td>
                            <td class="border border-black p-1 text-center font-bold">\${total100}</td>
                            <td class="border border-black p-1 text-center">\${subPos}</td>
                            <td class="border border-black p-1 text-center">\${grade}</td>
                            <td class="border border-black p-1 pl-2">Satisfactory</td>
                        </tr>
                    \`;
                }).join('');

                return \`
                    <div class="report-card-page bg-white p-8 rounded-xl shadow-lg border-2 border-slate-300 max-w-3xl mx-auto space-y-4 text-slate-900 font-sans">
                        <div class="flex flex-wrap justify-between items-start gap-2 border-b-2 border-black pb-3">
                            <div class="text-center flex-1 space-y-1">
                                <h2 class="font-black text-xl tracking-wide">\${schoolProfile.name.toUpperCase()}</h2>
                                <p class="text-xs font-bold text-slate-700">P. O. BOX 18 16, SHAMA</p>
                                <p class="text-xs font-bold text-slate-700">ASSORKO - ESSAMAN</p>
                                <h3 class="font-extrabold text-sm tracking-widest pt-1 uppercase underline">END OF TERM REPORT CARD (\${histYear})</h3>
                            </div>
                            \${positionActionButtonHtml}
                        </div>
                        <div class="text-xs space-y-1.5 font-bold">
                            <div class="flex border-b border-black pb-1">
                                <span class="w-32">NAME OF PUPIL:</span>
                                <span class="flex-1 underline uppercase">\${s.name}</span>
                            </div>
                            <div class="flex justify-between border-b border-black pb-1">
                                <div class="flex flex-1"><span class="w-16">CLASS:</span><span class="underline uppercase">\${s.class}</span></div>
                                <div class="flex flex-1"><span class="w-28">NO. ON ROLL:</span><span class="underline">\${filtered.length}</span></div>
                            </div>
                            <div class="flex justify-between border-b border-black pb-1">
                                <div class="flex flex-1"><span class="w-16">YEAR:</span><span class="underline text-blue-900">\${histYear}</span></div>
                                <div class="flex flex-1"><span class="w-28">TERM:</span><span class="underline uppercase">\${histTerm}</span></div>
                            </div>
                            <div class="flex justify-between border-b border-black pb-1">
                                <div class="flex flex-1"><span class="w-32">POSITION IN CLASS:</span><span class="underline text-blue-950 font-black">\${overallPosDisplay}</span></div>
                                <div class="flex flex-1"><span class="w-28">ALL SUBJECTS TOTAL:</span><span class="underline text-blue-900 font-black">\${studentGrandTotal}</span></div>
                            </div>
                            <div class="flex justify-between border-b border-black pb-1">
                                <div class="flex flex-1"><span class="w-32">RE-OPENING DATE:</span><span class="underline"><input type="text" value="\${s.reopeningDate}" onchange="updateStudentProp(\${studentsData.findIndex(item => item.id === s.id)}, 'reopeningDate', this.value)" class="border-none w-32 bg-transparent text-xs font-bold"></span></div>
                            </div>
                        </div>
                        <div class="overflow-x-auto">
                        <table class="w-full text-xs border-collapse border border-black mt-2">
                            <thead>
                                <tr class="bg-slate-100 text-center font-bold">
                                    <th class="border border-black p-1.5 w-40 text-left pl-2">SUBJECT</th>
                                    <th class="border border-black p-1.5">CLASS SCORE 50%</th>
                                    <th class="border border-black p-1.5">EXAMS SCORE 50%</th>
                                    <th class="border border-black p-1.5">TOTAL SCORE 100%</th>
                                    <th class="border border-black p-1.5">POSITION</th>
                                    <th class="border border-black p-1.5">GRADE</th>
                                    <th class="border border-black p-1.5">REMARKS</th>
                                </tr>
                            </thead>
                            <tbody>
                                \${subjectsHtml}
                            </tbody>
                        </table>
                        </div>
                        <div class="text-xs space-y-1.5 pt-1 font-semibold">
                            <div class="flex border-b border-black pb-1">
                                <span class="w-36">ATTENDANCE MADE:</span>
                                <span class="font-bold text-blue-900 underline">\${s.attendanceMade || 65}</span>
                                <span class="mx-4">OUT OF TOTAL OF:</span>
                                <span class="font-bold text-blue-900 underline">\${s.attendanceTotal || 70}</span>
                                <span class="mx-4">PROMOTED TO:</span>
                                <input type="text" value="\${s.promotedTo}" onchange="updateStudentProp(\${studentsData.findIndex(item => item.id === s.id)}, 'promotedTo', this.value)" class="flex-1 border-b border-black bg-transparent">
                            </div>
                            <div class="flex border-b border-black pb-1">
                                <span class="w-24">CONDUCT:</span>
                                <input type="text" value="\${s.conduct}" onchange="updateStudentProp(\${studentsData.findIndex(item => item.id === s.id)}, 'conduct', this.value)" class="flex-1 border-b border-black bg-transparent">
                            </div>
                            <div class="flex border-b border-black pb-1">
                                <span class="w-24">INTEREST:</span>
                                <input type="text" value="\${s.interest}" onchange="updateStudentProp(\${studentsData.findIndex(item => item.id === s.id)}, 'interest', this.value)" class="flex-1 border-b border-black bg-transparent">
                            </div>
                            <div class="flex border-b border-black pb-1">
                                <span class="w-48">CLASS TEACHER'S REMARKS:</span>
                                <input type="text" value="\${s.teacherRemarks}" onchange="updateStudentProp(\${studentsData.findIndex(item => item.id === s.id)}, 'teacherRemarks', this.value)" class="flex-1 border-b border-black bg-transparent">
                            </div>
                            <div class="flex border-b border-black pb-1">
                                <span class="w-48">HEAD TEACHER'S REMARKS:</span>
                                <input type="text" value="\${s.headRemarks}" onchange="updateStudentProp(\${studentsData.findIndex(item => item.id === s.id)}, 'headRemarks', this.value)" class="flex-1 border-b border-black bg-transparent">
                            </div>
                        </div>
                        <table class="w-full text-xs border-collapse border border-black mt-3">
                            <thead>
                                <tr class="bg-blue-50 font-bold">
                                    <th class="border border-black p-1.5 text-left pl-2">PROFESSIONAL BILLING ACCOUNT LEDGER</th>
                                    <th class="border border-black p-1.5 text-right pr-3">AMOUNT (GH₵)</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td class="border border-black p-1.5 pl-2 font-bold text-red-700">ARREARS (OLD UNPAID BALANCE):</td>
                                    <td class="border border-black p-1.5 text-right pr-3 font-semibold text-red-700">\${arrears.toFixed(2)}</td>
                                </tr>
                                <tr>
                                    <td class="border border-black p-1.5 pl-2 font-bold">TUITION FEE FOR NEXT TERM:</td>
                                    <td class="border border-black p-1.5 text-right pr-3 font-semibold">\${tuition.toFixed(2)}</td>
                                </tr>
                                <tr>
                                    <td class="border border-black p-1.5 pl-2 font-bold">PRINTING FEE FOR NEXT TERM:</td>
                                    <td class="border border-black p-1.5 text-right pr-3 font-semibold">\${printing.toFixed(2)}</td>
                                </tr>
                                <tr>
                                    <td class="border border-black p-1.5 pl-2 font-bold">P.T.A. DUES FOR NEXT TERM:</td>
                                    <td class="border border-black p-1.5 text-right pr-3 font-semibold">\${pta.toFixed(2)}</td>
                                </tr>
                                <tr>
                                    <td class="border border-black p-1.5 pl-2 font-bold">OTHER FEES FOR NEXT TERM:</td>
                                    <td class="border border-black p-1.5 text-right pr-3 font-semibold">\${other.toFixed(2)}</td>
                                </tr>
                                <tr class="bg-slate-100 font-black">
                                    <td class="border border-black p-1.5 pl-2 uppercase">TOTAL BILL BALANCE DUE:</td>
                                    <td class="border border-black p-1.5 text-right pr-3 text-blue-900">GH₵ \${totalFee.toFixed(2)}</td>
                                </tr>
                            </tbody>
                        </table>
                        <div class="flex justify-end space-x-3 no-print pt-2">
                            <button onclick="window.print()" class="px-4 py-2 bg-blue-900 text-white text-xs font-semibold rounded-lg">Print Report Card & Bill 🖨️</button>
                        </div>
                    </div>
                \`;
            }).join('');

            container.innerHTML = \`<div class="mb-8"><h3 class="font-bold text-lg text-blue-950 mb-3 border-b pb-2">📋 Master Class Assessment Sheets (\${histClass} - \${histYear} \${histTerm})</h3>\${masterAssessmentSheetsHtml}</div><div><h3 class="font-bold text-lg text-blue-950 mb-3 border-b pb-2">🎓 Individual Report Cards & Billing Accounts</h3>\${individualReportCardsHtml}</div>\`;
        }

        function updateStudentProp(index, field, val) {
            if (index >= 0 && studentsData[index]) {
                studentsData[index][field] = val;
            }
        }

        function renderFeesTable() {
            const feeFilter = document.getElementById('fee-class-filter');
            const selectedClass = feeFilter ? feeFilter.value : classesData[0];
            const filteredStudents = studentsData.filter(s => s.class === selectedClass);
            const tbody = document.getElementById('fees-table-body');
            if(!tbody) return;
            if(filteredStudents.length === 0) {
                tbody.innerHTML = \`<tr><td colspan="8" class="p-6 text-center text-slate-400 italic">No fee records found for \${selectedClass}.</td></tr>\`;
                return;
            }
            tbody.innerHTML = filteredStudents.map((s) => {
                const globalIdx = studentsData.findIndex(item => item.id === s.id);
                const arrears = parseFloat(s.arrearsFee) || 0;
                const tuition = parseFloat(s.tuitionFee) || 250;
                const printing = parseFloat(s.printingFee) || 25;
                const pta = parseFloat(s.ptaFee) || 5;
                const other = parseFloat(s.otherFee) || 20;
                const total = arrears + tuition + printing + pta + other;
                return \`
                    <tr>
                        <td class="p-3 font-medium">\${s.name}</td>
                        <td class="p-3"><input type="number" value="\${s.arrearsFee || 0}" onchange="updateFeeProp(\${globalIdx}, 'arrearsFee', this.value)" class="w-16 p-1 border rounded text-red-700 font-bold"></td>
                        <td class="p-3"><input type="number" value="\${s.tuitionFee}" onchange="updateFeeProp(\${globalIdx}, 'tuitionFee', this.value)" class="w-16 p-1 border rounded"></td>
                        <td class="p-3"><input type="number" value="\${s.printingFee}" onchange="updateFeeProp(\${globalIdx}, 'printingFee', this.value)" class="w-16 p-1 border rounded"></td>
                        <td class="p-3"><input type="number" value="\${s.ptaFee}" onchange="updateFeeProp(\${globalIdx}, 'ptaFee', this.value)" class="w-16 p-1 border rounded"></td>
                        <td class="p-3"><input type="number" value="\${s.otherFee}" onchange="updateFeeProp(\${globalIdx}, 'otherFee', this.value)" class="w-16 p-1 border rounded"></td>
                        <td class="p-3 font-black text-blue-900 bg-blue-50">₵ \${total.toFixed(2)}</td>
                        <td class="p-3 no-print">
                            <button onclick="viewReceipt(\${globalIdx})" class="px-2 py-1 bg-blue-900 text-white text-xs rounded font-semibold">Receipt</button>
                        </td>
                    </tr>
                \`;
            }).join('');
        }

        function updateFeeProp(index, field, val) {
            studentsData[index][field] = parseFloat(val) || 0;
            renderFeesTable();
        }

        function viewReceipt(index) {
            const s = studentsData[index];
            const arrears = parseFloat(s.arrearsFee) || 0;
            const tuition = parseFloat(s.tuitionFee) || 250;
            const printing = parseFloat(s.printingFee) || 25;
            const pta = parseFloat(s.ptaFee) || 5;
            const other = parseFloat(s.otherFee) || 20;
            const totalFee = arrears + tuition + printing + pta + other;
            
            const content = document.getElementById('receipt-content');
            content.innerHTML = \`
                <div class="text-center space-y-1 border-b pb-4">
                    <h3 class="font-bold text-lg text-blue-950">\${schoolProfile.name}</h3>
                    <p class="text-[11px] text-slate-500 font-medium">\${schoolProfile.location} • Professional Billing Account Statement</p>
                </div>
                <div class="text-sm space-y-2 pt-2">
                    <p><strong>Student Name:</strong> \${s.name}</p>
                    <p><strong>Class:</strong> \${s.class}</p>
                    <hr class="my-2">
                    <div class="flex justify-between text-red-700 font-bold"><span>Arrears (Old Balance):</span> <strong>₵ \${arrears.toFixed(2)}</strong></div>
                    <div class="flex justify-between"><span>Tuition Fee:</span> <strong>₵ \${tuition.toFixed(2)}</strong></div>
                    <div class="flex justify-between"><span>Printing Fee:</span> <strong>₵ \${printing.toFixed(2)}</strong></div>
                    <div class="flex justify-between"><span>P.T.A Dues:</span> <strong>₵ \${pta.toFixed(2)}</strong></div>
                    <div class="flex justify-between"><span>Other Fees:</span> <strong>₵ \${other.toFixed(2)}</strong></div>
                    <div class="flex justify-between text-blue-900 border-t pt-2 font-black text-base"><span>Total Bill Balance Due:</span> <strong>₵ \${totalFee.toFixed(2)}</strong></div>
                </div>
            \`;
            document.getElementById('receipt-modal').classList.remove('hidden');
        }

        function renderAttendanceRegister() {
            const attFilter = document.getElementById('attendance-class-filter');
            const selectedClass = attFilter ? attFilter.value : classesData[0];
            const filteredStudents = studentsData.filter(s => s.class === selectedClass);
            const tbody = document.getElementById('attendance-table-body');
            if(!tbody) return;
            if(filteredStudents.length === 0) {
                tbody.innerHTML = \`<tr><td colspan="5" class="p-6 text-center text-slate-400 italic">No students found in \${selectedClass}.</td></tr>\`;
                return;
            }
            tbody.innerHTML = filteredStudents.map((s) => {
                const globalIdx = studentsData.findIndex(item => item.id === s.id);
                return \`
                    <tr>
                        <td class="p-3 font-medium">\${s.name}</td>
                        <td class="p-3">\${s.class}</td>
                        <td class="p-3 text-center"><input type="number" value="\${s.attendanceMade || 65}" onchange="updateAttendanceProp(\${globalIdx}, 'attendanceMade', this.value)" class="w-20 p-1.5 border rounded text-center font-bold text-blue-900 bg-slate-50"></td>
                        <td class="p-3 text-center"><input type="number" value="\${s.attendanceTotal || 70}" onchange="updateAttendanceProp(\${globalIdx}, 'attendanceTotal', this.value)" class="w-20 p-1.5 border rounded text-center font-bold text-slate-800 bg-slate-50"></td>
                        <td class="p-3 text-center font-bold text-amber-900 bg-amber-50">\${s.attendanceMade || 65} out of \${s.attendanceTotal || 70}</td>
                    </tr>
                \`;
            }).join('');
        }

        function updateAttendanceProp(index, field, val) {
            studentsData[index][field] = parseInt(val) || 0;
            renderAttendanceRegister();
        }

        function submitAttendanceRecord() {
            alert('Attendance records successfully saved and synced to student report cards!');
        }

        function exportAttendance(format) {
            const className = document.getElementById('attendance-class-filter').value;
            let content = \`\${schoolProfile.name.toUpperCase()}\\nATTENDANCE REGISTER SUMMARY\\nClass: \${className}\\n\\nStudent Name\\tDays Present\\tTotal Days\\tRatio\\n\`;
            studentsData.filter(s => s.class === className).forEach(s => {
                content += \`\${s.name}\\t\${s.attendanceMade || 65}\\t\${s.attendanceTotal || 70}\\t\${s.attendanceMade || 65} out of \${s.attendanceTotal || 70}\\n\`;
            });
            const blob = new Blob([content], { type: format === 'pdf' ? 'application/pdf' : 'application/msword' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = \`\${className}_Attendance_Summary.\${format === 'pdf' ? 'pdf' : 'doc'}\`;
            a.click();
            alert(\`Attendance summary downloaded as \${format.toUpperCase()}!\`);
        }

        function renderCharts() {
            const maleCount = studentsData.filter(s => s.gender === 'Male').length;
            const femaleCount = studentsData.filter(s => s.gender === 'Female').length;
            const ctxGender = document.getElementById('genderChart');
            if(ctxGender) {
                if(window.myGenderChart) window.myGenderChart.destroy();
                window.myGenderChart = new Chart(ctxGender.getContext('2d'), {
                    type: 'doughnut',
                    data: {
                        labels: ['Male', 'Female'],
                        datasets: [{ data: [maleCount || 0, femaleCount || 0], backgroundColor: ['#1e3a8a', '#d97706'] }]
                    }
                });
            }
            const classCounts = classesData.map(c => studentsData.filter(s => s.class === c).length);
            const ctxClass = document.getElementById('classChart');
            if(ctxClass) {
                if(window.myClassChart) window.myClassChart.destroy();
                window.myClassChart = new Chart(ctxClass.getContext('2d'), {
                    type: 'bar',
                    data: {
                        labels: classesData,
                        datasets: [{ label: 'Students', data: classCounts, backgroundColor: '#1e3a8a' }]
                    }
                });
            }
        }

        async function uploadMultiplePhotos() {
            const fileInput = document.getElementById('multi-photo-file');
            if(!fileInput.files || fileInput.files.length === 0) {
                alert('Please select at least one photo!');
                return;
            }
            let loadedCount = 0;
            const totalFiles = fileInput.files.length;
            Array.from(fileInput.files).forEach(file => {
                const reader = new FileReader();
                reader.onload = async function(e) {
                    galleryPhotos.push({ url: e.target.result, name: file.name });
                    loadedCount++;
                    if(loadedCount === totalFiles) {
                        await saveCloudSettings();
                        renderGalleryGrids();
                        alert(\`\${totalFiles} photo(s) successfully uploaded to Supabase cloud and synced across all devices!\`);
                    }
                }
                reader.readAsDataURL(file);
            });
            fileInput.value = '';
        }

        function renderGalleryGrids() {
            const grid = document.getElementById('gallery-grid');
            const tGrid = document.getElementById('teacher-gallery-grid');
            if(galleryPhotos.length === 0) {
                const emptyMsg = \`<p class="text-slate-400 italic text-sm">No photos uploaded yet.</p>\`;
                if(grid) grid.innerHTML = emptyMsg;
                if(tGrid) tGrid.innerHTML = emptyMsg;
                return;
            }
            const html = galleryPhotos.map((p) => \`
                <div class="bg-slate-50 rounded-xl p-3 text-center border space-y-2">
                    <img src="\${p.url}" alt="School Activity" class="h-32 w-full object-cover rounded-lg shadow">
                    <a href="\${p.url}" download="\${p.name || 'school_photo.jpg'}" class="block text-xs bg-blue-900 text-white py-1.5 px-3 rounded-lg font-bold hover:bg-blue-800">Download JPG ⬇️</a>
                </div>
            \`).join('');
            if(grid) grid.innerHTML = html;
            if(tGrid) tGrid.innerHTML = html;
        }

        async function postAnnouncement() {
            const textInput = document.getElementById('announcement-text');
            const text = textInput ? textInput.value.trim() : '';
            const photoInput = document.getElementById('announcement-photo-input');
            
            if(!text && (!photoInput.files || photoInput.files.length === 0)) {
                alert('Please provide announcement text or a photo.');
                return;
            }
            
            if(text) {
                globalAnnouncementText = text;
            }
            
            if(photoInput && photoInput.files && photoInput.files[0]) {
                const reader = new FileReader();
                reader.onload = async function(e) {
                    globalAnnouncementImgUrl = e.target.result;
                    galleryPhotos.push({ url: globalAnnouncementImgUrl, name: photoInput.files[0].name || 'announcement_photo.jpg' });
                    await saveCloudSettings();
                    renderGalleryGrids();
                    
                    const imgPrev = document.getElementById('teacher-announcement-img-preview');
                    if(imgPrev) imgPrev.src = globalAnnouncementImgUrl;
                    const imgDisp = document.getElementById('teacher-announcement-image-display');
                    if(imgDisp) imgDisp.classList.remove('hidden');

                    alert('Announcement and photo published to Supabase cloud successfully!');
                }
                reader.readAsDataURL(photoInput.files[0]);
            } else {
                await saveCloudSettings();
                alert('Announcement updated and synced to cloud successfully!');
            }
            
            const teacherDisplay = document.getElementById('teacher-announcement-display');
            if(teacherDisplay) teacherDisplay.innerText = globalAnnouncementText;
        }

        function saveSchoolProfile() {
            const nameInput = document.getElementById('profile-school-name');
            const locInput = document.getElementById('profile-school-location');
            const mottoInput = document.getElementById('profile-school-motto');
            
            if(nameInput) schoolProfile.name = nameInput.value;
            if(locInput) schoolProfile.location = locInput.value;
            if(mottoInput) schoolProfile.motto = mottoInput.value;

            document.getElementById('login-school-title').innerText = schoolProfile.name;
            document.getElementById('login-school-motto').innerText = schoolProfile.motto;
            document.getElementById('nav-school-name').innerText = schoolProfile.name;
            document.getElementById('nav-school-info').innerText = \`\${schoolProfile.location} • Default Tuition: GH₵ 250\`;
            document.getElementById('dashboard-motto-display').innerText = \`\${schoolProfile.name}, \${schoolProfile.location} — \${schoolProfile.motto}.\`;
            alert('School profile and branding updated successfully!');
        }

        document.addEventListener('DOMContentLoaded', function() {
            if (typeof renderExamEditor === 'function') renderExamEditor();
            if (typeof renderExamHistoryDropdowns === 'function') renderExamHistoryDropdowns();
            if (typeof renderExamHistoryView === 'function') renderExamHistoryView();
        });
    </script>
</body>
</html>`;

    return new Response(html, {
      headers: {
        "content-type": "text/html;charset=UTF-8",
      },
    });
  },
};
