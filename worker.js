<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wesley Preparatory School - Portal</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"></script>
    <!-- Multi-format file parsers (Excel, Word, PDF) for Billing Bulk Upload -->
    <script src="https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/mammoth@1.6.0/mammoth.browser.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
    <style>
        :root {
            --primary: #1e3a8a;
            --accent: #991b1b;
        }

        /* PURE CSS LOGIN ANIMATIONS (OFFLINE-SAFE & NON-BLOCKING) */
        #login-animation-layer {
            position: fixed;
            inset: 0;
            pointer-events: none;
            overflow: hidden;
            z-index: 1;
        }

        .anim-particle {
            position: absolute;
            top: -12%;
            user-select: none;
            pointer-events: none;
            animation: fallDrift linear infinite;
        }

        @keyframes fallDrift {
            0% {
                transform: translateY(-10vh) translateX(0) rotate(0deg);
                opacity: 0;
            }
            10% {
                opacity: 0.95;
            }
            50% {
                transform: translateY(50vh) translateX(22px) rotate(180deg);
            }
            90% {
                opacity: 0.9;
            }
            100% {
                transform: translateY(112vh) translateX(-18px) rotate(360deg);
                opacity: 0;
            }
        }

        .twinkle-bulb {
            width: 12px;
            height: 18px;
            border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
            display: inline-block;
            animation: bulbTwinkle 1.4s ease-in-out infinite alternate;
        }

        @keyframes bulbTwinkle {
            0% { opacity: 0.35; transform: scale(0.92); filter: brightness(0.8); }
            100% { opacity: 1; transform: scale(1.12); filter: brightness(1.4); box-shadow: 0 0 14px currentColor; }
        }

        .firework-burst {
            position: absolute;
            width: 10px;
            height: 10px;
            border-radius: 9999px;
            animation: fireworkPop 2.4s ease-out infinite;
        }

        @keyframes fireworkPop {
            0% { transform: scale(0.1); opacity: 1; box-shadow: 0 0 0 0 #fbbf24, 0 0 0 0 #ef4444, 0 0 0 0 #38bdf8, 0 0 0 0 #34d399; }
            60% {
                opacity: 1;
                box-shadow:
                    -45px -45px 0 3px #fbbf24,
                    45px -45px 0 3px #ef4444,
                    -45px 45px 0 3px #38bdf8,
                    45px 45px 0 3px #34d399,
                    0 -60px 0 3px #f472b6,
                    0 60px 0 3px #a78bfa,
                    -60px 0 0 3px #fde047,
                    60px 0 0 3px #60a5fa;
            }
            100% {
                transform: scale(1.25);
                opacity: 0;
                box-shadow:
                    -70px -70px 0 0 transparent,
                    70px -70px 0 0 transparent,
                    -70px 70px 0 0 transparent,
                    70px 70px 0 0 transparent,
                    0 -85px 0 0 transparent,
                    0 85px 0 0 transparent,
                    -85px 0 0 0 transparent,
                    85px 0 0 0 transparent;
            }
        }

        .float-sway {
            position: absolute;
            animation: floatSway 6s ease-in-out infinite alternate;
        }

        @keyframes floatSway {
            0% { transform: translateY(0px) rotate(-6deg); }
            100% { transform: translateY(-24px) rotate(8deg); }
        }

        @media print {
            @page report-card {
                size: A4 portrait;
                margin: 6mm;
            }
            @page assessment {
                size: A4 landscape;
                margin: 6mm;
            }

            nav,
            button,
            .no-print,
            #sidebar,
            .sidebar,
            aside,
            header,
            header.app-header,
            #login-animation-layer {
                display: none !important;
            }

            body,
            html,
            #app-shell,
            #app-container,
            main {
                background: #ffffff !important;
                color: #000000 !important;
                margin: 0 !important;
                padding: 0 !important;
                width: 100% !important;
                height: auto !important;
                overflow: visible !important;
                -webkit-print-color-adjust: exact !important;
                print-color-adjust: exact !important;
            }

            .container,
            .main-content,
            .card,
            #history-container {
                box-shadow: none !important;
                border: none !important;
                margin: 0 !important;
                padding: 0 !important;
                width: 100% !important;
                max-width: 100% !important;
            }

            body.print-only-master .report-card-page,
            body.print-only-master .report-cover-page {
                display: none !important;
            }

            body.print-only-reports .assessment-print-page {
                display: none !important;
            }

            #sba-print-header {
                display: block !important;
                margin-bottom: 6px !important;
            }

            #sba-table-wrapper,
            #sba-table-wrapper .overflow-x-auto {
                overflow: visible !important;
            }

            thead {
                display: table-header-group !important;
            }

            tr {
                page-break-inside: avoid !important;
                break-inside: avoid !important;
            }

            td input {
                border: none !important;
                background: transparent !important;
                padding: 0 !important;
                width: 100% !important;
                text-align: center !important;
                font-size: 10.5pt !important;
                font-weight: 700 !important;
            }

            .report-cover-page,
            .report-card-page,
            .report-card,
            .report-sheet {
                page: report-card;
                page-break-after: always !important;
                break-after: page !important;
                page-break-inside: avoid !important;
                break-inside: avoid !important;
                width: 100% !important;
                max-width: 100% !important;
                font-size: 12pt;
                line-height: 1.55;
                padding: 4mm !important;
                margin: 0 !important;
                box-shadow: none !important;
                border: 1px solid #000 !important;
                border-radius: 0 !important;
                box-sizing: border-box !important;
            }
            .report-card-page h2 { font-size: 18pt; }
            .report-card-page h3 { font-size: 13pt; }
            .report-card-page table { font-size: 11pt; width: 100%; border-collapse: collapse; }
            .report-card-page th,
            .report-card-page td { padding: 5px 6px; height: 24px; }

            .assessment-print-page {
                page: assessment;
                page-break-after: always !important;
                break-after: page !important;
                page-break-inside: avoid !important;
                break-inside: avoid !important;
                width: 100% !important;
                max-width: 100% !important;
                font-size: 11pt;
                padding: 4mm !important;
                margin: 0 !important;
                box-shadow: none !important;
                border: 1px solid #000 !important;
                border-radius: 0 !important;
                overflow: visible !important;
                box-sizing: border-box !important;
            }
            .assessment-print-page h2 { font-size: 18pt; }
            .assessment-print-page table {
                font-size: 11pt;
                width: 100%;
                border-collapse: collapse;
            }
            .assessment-print-page th,
            .assessment-print-page td {
                padding: 7px 8px;
                height: 30px;
                border: 1px solid #000;
            }
            .assessment-print-page thead th { font-size: 10.5pt; }

            .assessment-print-page:last-child,
            .report-card-page:last-child,
            .report-card:last-child,
            .report-sheet:last-child {
                page-break-after: auto !important;
                break-after: auto !important;
            }

            body.printing-flashcards * {
                visibility: hidden;
            }
            body.printing-flashcards #flashcards-print-sheet,
            body.printing-flashcards #flashcards-print-sheet * {
                visibility: visible;
            }
            body.printing-flashcards #flashcards-print-sheet {
                position: fixed;
                left: 0;
                top: 0;
                width: 100%;
                display: grid !important;
                grid-template-columns: repeat(2, 1fr);
                gap: 16px;
                padding: 15mm;
                background: white;
            }
            .flashcard-print-box {
                border: 2px dashed #1e3a8a;
                border-radius: 12px;
                padding: 16px;
                page-break-inside: avoid;
                min-height: 180px;
                display: flex;
                flex-direction: column;
                justify-content: space-between;
            }
        }

        .flashcard-scene {
            perspective: 1000px;
        }
        .flashcard-inner {
            position: relative;
            width: 100%;
            height: 260px;
            transition: transform 0.6s;
            transform-style: preserve-3d;
            cursor: pointer;
        }
        .flashcard-inner.is-flipped {
            transform: rotateY(180deg);
        }
        .flashcard-face {
            position: absolute;
            width: 100%;
            height: 100%;
            -webkit-backface-visibility: hidden;
            backface-visibility: hidden;
            border-radius: 20px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 24px;
            text-align: center;
            box-shadow: 0 10px 25px rgba(15, 23, 42, 0.08);
        }
        .flashcard-back {
            transform: rotateY(180deg);
        }

        .watery-card {
            background: rgba(255, 255, 255, 0.75);
            backdrop-filter: blur(14px);
            -webkit-backdrop-filter: blur(14px);
            border: 1.5px solid rgba(59, 130, 246, 0.25);
            border-radius: 24px;
            box-shadow: 0 10px 30px rgba(30, 58, 138, 0.12);
            position: relative;
            overflow: hidden;
            z-index: 1;
        }

        .watery-card::before {
            content: '';
            position: absolute;
            width: 220%;
            height: 220%;
            top: calc(100% - var(--fill-pct, 50%));
            left: -60%;
            background: linear-gradient(180deg, rgba(59, 130, 246, 0.18) 0%, rgba(30, 58, 138, 0.3) 100%);
            border-radius: 43%;
            animation: waterSlosh 9s infinite linear;
            z-index: 0;
            pointer-events: none;
            transition: top 1s ease-in-out;
        }

        .watery-card::after {
            content: '';
            position: absolute;
            width: 220%;
            height: 220%;
            top: calc(100% - var(--fill-pct, 50%) + 3%);
            left: -60%;
            background: linear-gradient(180deg, rgba(147, 197, 253, 0.3) 0%, rgba(37, 99, 235, 0.22) 100%);
            border-radius: 46%;
            animation: waterSlosh 13s infinite linear reverse;
            z-index: 0;
            pointer-events: none;
            transition: top 1s ease-in-out;
        }

        @keyframes waterSlosh {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }

        .watery-card-content {
            position: relative;
            z-index: 2;
        }
    </style>
</head>
<body class="bg-slate-50 text-slate-800 font-sans min-h-screen flex flex-col">
    <!-- AUTH & LOGIN SCREEN -->
    <div id="auth-screen" class="fixed inset-0 bg-slate-900/90 z-50 flex items-center justify-center p-4">
        <div id="login-animation-layer" aria-hidden="true"></div>

        <div class="relative z-10 bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl max-w-md w-full p-8 border-t-4 border-blue-900">
            <div class="text-center mb-6 flex flex-col items-center">
                <div class="w-24 h-24 mb-3 rounded-full bg-amber-50 border-4 border-blue-900 shadow-lg flex items-center justify-center relative overflow-hidden">
                    <img src="badge.jpg" alt="Wesley Prep School Badge" class="w-full h-full object-cover" onerror="handleBadgeError(this)">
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
                    <input type="text" id="login-user" required autocomplete="username" class="w-full p-3 border rounded-xl bg-slate-50 focus:ring-2 focus:ring-blue-900" placeholder="Enter your email or username">
                </div>
                <div>
                    <label class="block text-xs font-semibold uppercase text-slate-600 mb-1">Access PIN / Password</label>
                    <input type="password" id="login-pass" required autocomplete="current-password" class="w-full p-3 border rounded-xl bg-slate-50 focus:ring-2 focus:ring-blue-900" placeholder="••••">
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
                <button type="button" onclick="submitPasswordResetRequest()" class="px-4 py-2 bg-blue-900 text-white rounded-xl text-xs font-semibold">Send Request</button>
                <button type="button" onclick="closePasswordResetModal()" class="px-4 py-2 bg-slate-200 text-slate-800 rounded-xl text-xs font-semibold">Cancel</button>
            </div>
        </div>
    </div>

    <!-- ACCOUNT RECOVERY MODAL -->
    <div id="account-recovery-modal" class="hidden fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 border-t-4 border-amber-500 space-y-4">
            <h3 class="font-bold text-lg text-amber-900">Account Access Recovery</h3>
            <p class="text-xs text-slate-500">If you are locked out or experiencing authentication issues, contact the IT Administrator or Headmaster at Assorko-Essaman office for instant PIN restoration.</p>
            <div class="flex justify-end">
                <button type="button" onclick="closeAccountRecoveryModal()" class="px-4 py-2 bg-amber-600 text-white rounded-xl text-xs font-semibold">Understood</button>
            </div>
        </div>
    </div>

    <!-- ANNOUNCEMENT & BIRTHDAY POPUP MODAL -->
    <div id="announcement-modal" class="hidden fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 border-t-4 border-amber-500 space-y-4">
            <div class="flex justify-between items-center">
                <h3 class="font-bold text-lg text-blue-900">Priority Notice &amp; Staff Birthdays</h3>
                <span class="text-xs bg-amber-100 text-amber-800 px-2.5 py-1 rounded-full font-bold">Important</span>
            </div>
            <div id="modal-announcement-image-container" class="hidden text-center">
                <img id="modal-announcement-img" src="" alt="Announcement" class="max-h-56 mx-auto rounded-xl shadow-md object-cover border">
            </div>
            <div id="modal-announcement-text" class="text-slate-700 bg-slate-50 p-4 rounded-xl border text-sm leading-relaxed">
                Welcome to Wesley Preparatory School Portal.
            </div>
            <div class="flex justify-end">
                <button type="button" onclick="closeAnnouncementModal()" class="px-5 py-2 bg-blue-900 text-white font-semibold rounded-xl text-sm">Understood &amp; Close</button>
            </div>
        </div>
    </div>

    <!-- RECEIPT MODAL POPUP -->
    <div id="receipt-modal" class="hidden fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 border-t-4 border-blue-900 space-y-4 relative">
            <div id="receipt-content" class="space-y-4 text-slate-800"></div>
            <div class="flex justify-end space-x-3 no-print pt-2 border-t">
                <button type="button" onclick="window.print()" class="px-4 py-2 bg-slate-800 text-white text-xs font-semibold rounded-lg">Print Receipt</button>
                <button type="button" onclick="closeReceiptModal()" class="px-4 py-2 bg-blue-900 text-white text-xs font-semibold rounded-lg">Close</button>
            </div>
        </div>
    </div>

    <!-- HIDDEN PRINT SHEET FOR FLASHCARDS -->
    <div id="flashcards-print-sheet" class="hidden"></div>

    <!-- MAIN APP SHELL -->
    <div id="app-shell" class="hidden flex-1 flex flex-col">
        <!-- TOP NAVBAR -->
        <header id="theme-header" class="app-header bg-blue-950 text-white shadow-md px-6 py-3 flex justify-between items-center no-print border-b-2 border-amber-500 transition-colors duration-300">
            <div class="flex items-center space-x-3">
                <div class="w-10 h-10 rounded-full bg-white border border-amber-400 flex items-center justify-center overflow-hidden shadow relative">
                    <img src="badge.jpg" alt="Badge" class="w-full h-full object-cover" onerror="handleBadgeError(this, true)">
                </div>
                <div>
                    <h2 id="nav-school-name" class="font-bold text-base leading-tight">Wesley Preparatory School</h2>
                    <p id="nav-school-info" class="text-[11px] text-amber-200 font-medium">Assorko-Essaman • Default Tuition: GH₵ 250</p>
                </div>
            </div>
            <div class="flex items-center space-x-4">
                <span id="user-badge" class="px-3 py-1 bg-blue-900 text-xs rounded-full font-medium uppercase tracking-wider border border-blue-700">Admin</span>
                <button type="button" onclick="logout()" class="text-xs bg-red-700 hover:bg-red-800 px-3 py-2 rounded-lg font-semibold transition">Logout</button>
            </div>
        </header>

        <!-- DASHBOARD CONTAINER -->
        <div class="flex-1 flex flex-col md:flex-row bg-gradient-to-br from-blue-100/70 via-slate-50 to-indigo-100/60">
            <!-- SIDEBAR NAVIGATION -->
            <aside id="sidebar" class="sidebar w-full md:w-64 bg-white/90 backdrop-blur-md border-r border-slate-200 p-4 space-y-2 no-print">
                <button type="button" onclick="switchTab('dashboard')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Dashboard &amp; Charts</span></button>
                <button type="button" onclick="switchTab('assessment')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>SBA &amp; Exam Grading</span></button>
                <button type="button" onclick="switchTab('performance')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Student Performance Analysis</span></button>
                <button type="button" onclick="switchTab('strengths')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Student Strengths Overview</span></button>
                <button type="button" onclick="switchTab('history')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Student History &amp; Reports</span></button>
                <button type="button" onclick="switchTab('lms')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>LMS &amp; Teacher Training Hub</span></button>
                <button type="button" onclick="switchTab('resource-hub')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Teachers' Resources Hub (GES)</span></button>
                <button type="button" onclick="switchTab('english-library')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>English Library Hub</span></button>
                <button type="button" onclick="switchTab('ai-copilot')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Live Gemini AI Assistant</span></button>
                <button type="button" onclick="switchTab('attendance')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Attendance Register</span></button>
                <button type="button" onclick="switchTab('timetable')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Timetable &amp; Time Mgmt</span></button>

                <div id="admin-nav-section" class="pt-4 border-t border-slate-200 space-y-2">
                    <p class="px-4 text-xs font-bold uppercase tracking-wider text-slate-400">Administration</p>
                    <button type="button" onclick="switchTab('billing')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Admin Billing System</span></button>
                    <button type="button" onclick="switchTab('headteacher-items')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Headteacher Class Items</span></button>
                    <button type="button" onclick="switchTab('holiday')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Login Holiday Animations</span></button>
                    <button type="button" onclick="switchTab('students')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Student Enrollment &amp; Status</span></button>
                    <button type="button" onclick="switchTab('teachers')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Teacher Accounts</span></button>
                    <button type="button" onclick="switchTab('admins')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Admin Accounts</span></button>
                    <button type="button" onclick="switchTab('classes')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Manage Classes (Nursery - JHS)</span></button>
                    <button type="button" onclick="switchTab('announcements')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Announcements &amp; Portal Lock</span></button>
                    <button type="button" onclick="switchTab('gallery')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Photo Gallery &amp; JPG Uploads</span></button>
                    <button type="button" onclick="switchTab('admin-themes')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Portal Header Color Themes</span></button>
                    <button type="button" onclick="switchTab('profile')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>School Profile &amp; Branding</span></button>
                </div>

                <div id="teacher-nav-section" class="hidden pt-4 border-t border-slate-200 space-y-2">
                    <p class="px-4 text-xs font-bold uppercase tracking-wider text-slate-400">Staff Portal</p>
                    <button type="button" onclick="switchTab('assessment')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>SBA &amp; Exam Grading</span></button>
                    <button type="button" onclick="switchTab('performance')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Student Performance Analysis</span></button>
                    <button type="button" onclick="switchTab('strengths')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Student Strengths Overview</span></button>
                    <button type="button" onclick="switchTab('history')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Student History &amp; Reports</span></button>
                    <button type="button" onclick="switchTab('attendance')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Attendance Register</span></button>
                    <button type="button" onclick="switchTab('lms')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Teaching Hub &amp; Resources</span></button>
                    <button type="button" onclick="switchTab('resource-hub')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Teachers' Resources Hub (GES)</span></button>
                    <button type="button" onclick="switchTab('english-library')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>English Library Hub</span></button>
                    <button type="button" onclick="switchTab('ai-copilot')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Live Gemini AI Assistant</span></button>
                    <button type="button" onclick="switchTab('timetable')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Manage Timetable</span></button>
                    <button type="button" onclick="switchTab('teacher-gallery')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>School Photo Gallery</span></button>
                    <button type="button" onclick="switchTab('teacher-announcements')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>View Announcements</span></button>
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
                        <div id="card-gender" class="watery-card p-6" style="--fill-pct: 50%;">
                            <div class="watery-card-content">
                                <h3 class="font-bold text-slate-800 mb-4">Student Gender Distribution (Active Registry)</h3>
                                <div class="h-64 flex items-center justify-center relative">
                                    <canvas id="genderChart"></canvas>
                                </div>
                            </div>
                        </div>
                        <div id="card-class" class="watery-card p-6" style="--fill-pct: 50%;">
                            <div class="watery-card-content">
                                <h3 class="font-bold text-slate-800 mb-4">Class Enrollment Quantity</h3>
                                <div class="h-64 flex items-center justify-center relative">
                                    <canvas id="classChart"></canvas>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- ADMIN BILLING SYSTEM (ADMIN ONLY) -->
                <section id="tab-billing" class="hidden space-y-6">
                    <div class="bg-white p-6 rounded-2xl shadow border border-slate-100 space-y-6">
                        <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b pb-4">
                            <div>
                                <h2 class="text-xl font-bold text-slate-900">Admin Billing System — Bill Every Student</h2>
                                <p class="text-xs text-slate-500 mt-1">Manage fee categories, bill every active student across the school, bill an individual student or whole class, record payments, and import arrears from CSV, Excel, PDF, or Word.</p>
                            </div>
                            <div class="flex flex-wrap gap-2">
                                <button type="button" onclick="saveFeeCategories()" class="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold rounded-xl shadow">Save Fee Categories to Cloud</button>
                            </div>
                        </div>

                        <!-- 1. EDITABLE FEE CATEGORIES -->
                        <div class="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
                            <div class="flex justify-between items-center">
                                <h3 class="font-bold text-sm text-blue-950 uppercase tracking-wider">1. Fee Categories &amp; Standard Rates (GHC)</h3>
                                <span class="text-[11px] text-slate-500">Edit default amounts below and click "Save Fee Categories to Cloud"</span>
                            </div>
                            <div id="billing-fee-categories-grid" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3"></div>
                        </div>

                        <!-- 2. BILL SINGLE STUDENT / WHOLE CLASS OR EVERY STUDENT / CUSTOM BILL -->
                        <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
                            <!-- Bill a Single Student -->
                            <div class="bg-blue-50/50 p-5 rounded-2xl border border-blue-200 space-y-3 flex flex-col justify-between">
                                <div class="space-y-3">
                                    <h3 class="font-bold text-sm text-blue-950">2A. Bill a Single Student</h3>
                                    <div>
                                        <label class="block text-xs font-bold text-slate-600 mb-1">Select Student</label>
                                        <select id="bill-single-student-select" onchange="onSingleBillStudentChange()" class="w-full p-2.5 border rounded-xl text-xs bg-white font-semibold"></select>
                                    </div>
                                    <div id="single-student-admission-alert" class="hidden p-2.5 rounded-xl bg-amber-100 border border-amber-300 text-[11px] font-bold text-amber-950"></div>
                                    <div class="grid grid-cols-2 gap-2">
                                        <div>
                                            <label class="block text-xs font-bold text-slate-600 mb-1">Academic Year</label>
                                            <input type="text" id="bill-single-year" value="2026" list="academic-years-list" onchange="onSingleBillStudentChange()" class="w-full p-2 border rounded-xl text-xs bg-white font-semibold">
                                        </div>
                                        <div>
                                            <label class="block text-xs font-bold text-slate-600 mb-1">Term</label>
                                            <select id="bill-single-term" onchange="onSingleBillStudentChange()" class="w-full p-2 border rounded-xl text-xs bg-white font-semibold">
                                                <option value="Term 1">Term 1</option>
                                                <option value="Term 2">Term 2</option>
                                                <option value="Term 3">Term 3</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div>
                                        <label class="block text-xs font-bold text-slate-600 mb-1">Select Fee Categories</label>
                                        <div id="bill-single-categories-checks" class="max-h-44 overflow-y-auto bg-white p-2.5 rounded-xl border space-y-1.5 text-xs"></div>
                                    </div>
                                </div>
                                <button type="button" onclick="createBillForStudent()" class="w-full py-2.5 bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs rounded-xl shadow mt-3">Create Bill</button>
                            </div>

                            <!-- Bill a Whole Class OR Bill Every Student -->
                            <div class="bg-emerald-50/50 p-5 rounded-2xl border border-emerald-200 space-y-3 flex flex-col justify-between">
                                <div class="space-y-3">
                                    <h3 class="font-bold text-sm text-emerald-950">2B. Bill Class or Every Student</h3>
                                    <div>
                                        <label class="block text-xs font-bold text-slate-600 mb-1">Select Class</label>
                                        <select id="bill-class-select" class="w-full p-2.5 border rounded-xl text-xs bg-white font-semibold"></select>
                                    </div>
                                    <div class="grid grid-cols-2 gap-2">
                                        <div>
                                            <label class="block text-xs font-bold text-slate-600 mb-1">Academic Year</label>
                                            <input type="text" id="bill-class-year" value="2026" list="academic-years-list" class="w-full p-2 border rounded-xl text-xs bg-white font-semibold">
                                        </div>
                                        <div>
                                            <label class="block text-xs font-bold text-slate-600 mb-1">Term</label>
                                            <select id="bill-class-term" class="w-full p-2 border rounded-xl text-xs bg-white font-semibold">
                                                <option value="Term 1">Term 1</option>
                                                <option value="Term 2">Term 2</option>
                                                <option value="Term 3">Term 3</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div>
                                        <label class="block text-xs font-bold text-slate-600 mb-1">Select Fee Categories</label>
                                        <div id="bill-class-categories-checks" class="max-h-44 overflow-y-auto bg-white p-2.5 rounded-xl border space-y-1.5 text-xs"></div>
                                    </div>
                                    <p class="text-[11px] text-emerald-900 italic">Note: Admission Fee is automatically added for any billed student whose admission fee is unpaid or returning after &gt;1 year.</p>
                                </div>
                                <div class="space-y-2 mt-3">
                                    <button type="button" onclick="createBillForClass()" class="w-full py-2.5 bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow">Bill Selected Class</button>
                                    <button type="button" onclick="createBillForEveryStudent()" class="w-full py-2.5 bg-blue-950 hover:bg-blue-900 text-amber-200 font-bold text-xs rounded-xl shadow border border-amber-400/50">Bill Every Student (Whole School)</button>
                                </div>
                            </div>

                            <!-- Bill Specific / Custom Amount -->
                            <div class="bg-amber-50/50 p-5 rounded-2xl border border-amber-200 space-y-3 flex flex-col justify-between">
                                <div class="space-y-3">
                                    <h3 class="font-bold text-sm text-amber-950">2C. Bill Specific / Custom Amount</h3>
                                    <div>
                                        <label class="block text-xs font-bold text-slate-600 mb-1">Select Student(s) (Hold Ctrl/Cmd for multiple)</label>
                                        <select id="bill-custom-students-select" multiple class="w-full h-24 p-2 border rounded-xl text-xs bg-white font-semibold"></select>
                                    </div>
                                    <div class="grid grid-cols-2 gap-2">
                                        <div>
                                            <label class="block text-xs font-bold text-slate-600 mb-1">Year</label>
                                            <input type="text" id="bill-custom-year" value="2026" list="academic-years-list" class="w-full p-2 border rounded-xl text-xs bg-white font-semibold">
                                        </div>
                                        <div>
                                            <label class="block text-xs font-bold text-slate-600 mb-1">Term</label>
                                            <select id="bill-custom-term" class="w-full p-2 border rounded-xl text-xs bg-white font-semibold">
                                                <option value="Term 1">Term 1</option>
                                                <option value="Term 2">Term 2</option>
                                                <option value="Term 3">Term 3</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div class="grid grid-cols-2 gap-2">
                                        <div>
                                            <label class="block text-xs font-bold text-slate-600 mb-1">Custom Category Name</label>
                                            <input type="text" id="bill-custom-category" placeholder="e.g. Excursion / Uniform" class="w-full p-2 border rounded-xl text-xs bg-white font-semibold">
                                        </div>
                                        <div>
                                            <label class="block text-xs font-bold text-slate-600 mb-1">Amount (GHC)</label>
                                            <input type="number" step="0.01" id="bill-custom-amount" placeholder="50.00" class="w-full p-2 border rounded-xl text-xs bg-white font-semibold">
                                        </div>
                                    </div>
                                </div>
                                <button type="button" onclick="createCustomBill()" class="w-full py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl shadow mt-3">Create Custom Bill</button>
                            </div>
                        </div>

                        <!-- 3. RECORD PAYMENT & BULK UPLOAD ARREARS (CSV, EXCEL, PDF, WORD) -->
                        <div class="grid grid-cols-1 lg:grid-cols-2 gap-5 pt-2">
                            <!-- Record Payment -->
                            <div class="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
                                <h3 class="font-bold text-sm text-blue-950 uppercase tracking-wider">3. Record Payment</h3>
                                <div>
                                    <label class="block text-xs font-bold text-slate-600 mb-1">Select Unpaid / Partial Bill Item</label>
                                    <select id="payment-bill-select" class="w-full p-2.5 border rounded-xl text-xs bg-white font-semibold"></select>
                                </div>
                                <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                    <div>
                                        <label class="block text-xs font-bold text-slate-600 mb-1">Amount Paid (GHC)</label>
                                        <input type="number" step="0.01" id="payment-amount-input" placeholder="0.00" class="w-full p-2 border rounded-xl text-xs bg-white font-bold">
                                    </div>
                                    <div>
                                        <label class="block text-xs font-bold text-slate-600 mb-1">Payment Method</label>
                                        <select id="payment-method-select" class="w-full p-2 border rounded-xl text-xs bg-white font-semibold">
                                            <option value="cash">Cash</option>
                                            <option value="momo">Mobile Money (MoMo)</option>
                                            <option value="bank">Bank Transfer</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label class="block text-xs font-bold text-slate-600 mb-1">Receipt / Note</label>
                                        <input type="text" id="payment-notes-input" placeholder="Optional note" class="w-full p-2 border rounded-xl text-xs bg-white">
                                    </div>
                                </div>
                                <button type="button" onclick="recordPayment()" class="px-5 py-2.5 bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs rounded-xl shadow">Record Payment</button>
                            </div>

                            <!-- Bulk Upload Arrears (CSV, Excel, PDF, Word, TXT) -->
                            <div class="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
                                <div class="flex justify-between items-center">
                                    <h3 class="font-bold text-sm text-blue-950 uppercase tracking-wider">4. Bulk Upload Arrears (CSV, Excel, PDF, Word)</h3>
                                    <button type="button" onclick="downloadSampleArrearsCSV()" class="text-[11px] font-bold text-blue-900 underline">Download CSV Template</button>
                                </div>
                                <p class="text-xs text-slate-600">
                                    Accepted formats: <strong>.csv, .xlsx, .xls, .pdf, .docx, .txt</strong>.<br>
                                    Columns: <code class="bg-white px-1.5 py-0.5 rounded border text-[11px]">student_name,class,year,term,category,amount,amount_paid,notes</code>
                                </p>
                                <div class="flex flex-col sm:flex-row gap-2 items-center pt-1">
                                    <input type="file" id="arrears-csv-file" accept=".csv,.xlsx,.xls,.pdf,.doc,.docx,.txt" class="block w-full text-xs text-slate-500 file:mr-3 file:py-2 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-blue-900 file:text-white hover:file:bg-blue-800">
                                    <button type="button" onclick="uploadArrearsCSV()" class="px-5 py-2.5 bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow whitespace-nowrap">Import &amp; Upload File</button>
                                </div>
                                <div id="arrears-upload-status" class="text-xs font-semibold text-slate-700"></div>
                            </div>
                        </div>

                        <!-- 5. STUDENT BILL VIEW -->
                        <div class="bg-white p-5 rounded-2xl border-2 border-blue-900/20 space-y-4">
                            <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b pb-3">
                                <div>
                                    <h3 class="font-bold text-base text-blue-950">5. Individual Student Billing Statement &amp; Admission Status</h3>
                                    <p class="text-xs text-slate-500">Select a student to inspect their photo, active/inactive admission status, total billed, total paid, and remaining balance.</p>
                                </div>
                                <div class="w-full md:w-72">
                                    <select id="view-student-bill-select" onchange="renderStudentBill()" class="w-full p-2.5 border rounded-xl text-xs bg-slate-50 font-bold text-blue-950"></select>
                                </div>
                            </div>
                            <div id="student-bill-view-container"></div>
                        </div>
                    </div>
                </section>

                <!-- HEADTEACHER CLASS ITEMS / REMARKS TAG TAB -->
                <section id="tab-headteacher-items" class="hidden space-y-6">
                    <div class="bg-white p-6 rounded-2xl shadow border border-slate-100 space-y-5">
                        <div class="border-b pb-4">
                            <h2 class="text-xl font-bold text-slate-900">Headteacher Class Items, Directives &amp; Report Card Notes</h2>
                            <p class="text-xs text-slate-500 mt-1">Add official Headteacher items, termly requirements, or general remarks for any class. When submitted, they automatically save to student history and appear on every student's report card in that class.</p>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-2xl border">
                            <div>
                                <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Academic Year</label>
                                <input type="text" id="ht-item-year" value="2026" list="academic-years-list" onchange="renderHeadteacherItemsPreview()" class="w-full p-2.5 border rounded-xl text-xs bg-white font-bold">
                            </div>
                            <div>
                                <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Select Class</label>
                                <select id="ht-item-class" onchange="renderHeadteacherItemsPreview()" class="w-full p-2.5 border rounded-xl text-xs bg-white font-bold"></select>
                            </div>
                            <div>
                                <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Select Term</label>
                                <select id="ht-item-term" onchange="renderHeadteacherItemsPreview()" class="w-full p-2.5 border rounded-xl text-xs bg-white font-bold">
                                    <option value="Term 1">Term 1</option>
                                    <option value="Term 2">Term 2</option>
                                    <option value="Term 3">Term 3</option>
                                </select>
                            </div>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Headteacher's Official Remark (For All Students in Class)</label>
                                <input type="text" id="ht-class-remark" placeholder="e.g. Good performance this term. Keep striving for excellence!" class="w-full p-3 border rounded-xl text-xs bg-slate-50 font-semibold">
                            </div>
                            <div>
                                <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Next Term Items / Requirements / Special Notice</label>
                                <input type="text" id="ht-class-items" placeholder="e.g. Bring 2 exercise books, mathematical set, and re-opening levies." class="w-full p-3 border rounded-xl text-xs bg-slate-50 font-semibold">
                            </div>
                        </div>

                        <div class="flex justify-end">
                            <button type="button" onclick="submitHeadteacherClassItems()" class="px-6 py-3 bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs rounded-xl shadow-lg">Submit to Student History &amp; Report Cards</button>
                        </div>

                        <div id="ht-items-preview-box" class="bg-amber-50/60 border border-amber-200 rounded-2xl p-4 space-y-2 text-xs"></div>
                    </div>
                </section>

                <!-- HOLIDAY ANIMATION TAB (ADMIN) -->
                <section id="tab-holiday" class="hidden space-y-6">
                    <div class="bg-white p-6 rounded-2xl shadow border border-slate-100 space-y-6">
                        <div class="border-b pb-4">
                            <h2 class="text-xl font-bold text-slate-900">Holiday &amp; Seasonal Login Animation Manager</h2>
                            <p class="text-xs text-slate-500 mt-1">Select a festive or academic theme animation. Once saved, everyone logging into the portal will see the pure-CSS animated overlay on the login screen.</p>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                            <div class="md:col-span-2">
                                <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Select Login Screen Animation Theme</label>
                                <select id="holiday-theme-select" onchange="previewHolidayAnimation()" class="w-full p-3 border rounded-xl text-sm bg-slate-50 font-bold text-blue-950">
                                    <option value="None">None (Clean Standard Login)</option>
                                    <option value="Christmas">Christmas (Snowflakes, Tree, Twinkling Lights &amp; Banner)</option>
                                    <option value="Easter">Easter (Bouncing Easter Eggs &amp; Bunnies)</option>
                                    <option value="New Year">New Year (Celebration Fireworks &amp; Sparkles)</option>
                                    <option value="Independence Day">Independence Day (6th March Ghana Red, Gold &amp; Green)</option>
                                    <option value="Educational/Study">Educational / Study (Floating Books, Pencils &amp; Stars)</option>
                                </select>
                            </div>
                            <div>
                                <button type="button" onclick="saveActiveAnimation()" class="w-full py-3 bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs rounded-xl shadow-lg">Save &amp; Activate</button>
                            </div>
                        </div>

                        <div class="space-y-2">
                            <div class="flex justify-between items-center">
                                <span class="text-xs font-bold uppercase text-slate-600">Live Animation Preview</span>
                                <span id="holiday-active-status-badge" class="px-3 py-1 bg-emerald-100 text-emerald-900 text-xs font-bold rounded-full">Active Cloud Theme: None</span>
                            </div>
                            <div id="holiday-preview-stage" class="relative w-full h-72 rounded-2xl bg-slate-900 overflow-hidden border-2 border-blue-950 flex items-center justify-center">
                                <div id="holiday-preview-layer" class="absolute inset-0 pointer-events-none overflow-hidden"></div>
                                <div class="relative z-10 bg-white/90 px-6 py-4 rounded-xl text-center shadow-lg max-w-xs">
                                    <p class="text-xs font-black text-blue-950 uppercase">Login Form Area</p>
                                    <p class="text-[11px] text-slate-600 mt-1">Animations stay non-blocking behind the login box.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- STUDENT PERFORMANCE ANALYSIS TAB (ADMIN + TEACHER) -->
                <section id="tab-performance" class="hidden space-y-6">
                    <div class="bg-white p-6 rounded-2xl shadow border border-slate-100 space-y-5">
                        <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b pb-4">
                            <div>
                                <h2 class="text-xl font-bold text-slate-900">Student Performance Analysis &amp; Teacher Recommendations</h2>
                                <p class="text-xs text-slate-500 mt-1">Automated subject diagnostics computing overall averages, top 2 strongest subjects, bottom 2 weakest subjects, term trends, and tailored intervention plans.</p>
                            </div>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-2xl border">
                            <div>
                                <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Academic Year</label>
                                <input type="text" id="perf-year-filter" value="2026" list="academic-years-list" onchange="renderPerformanceTab()" class="w-full p-2.5 border rounded-xl text-xs bg-white font-bold">
                            </div>
                            <div>
                                <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Select Class</label>
                                <select id="perf-class-filter" onchange="renderPerformanceTab()" class="w-full p-2.5 border rounded-xl text-xs bg-white font-bold"></select>
                            </div>
                            <div>
                                <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Select Term</label>
                                <select id="perf-term-filter" onchange="renderPerformanceTab()" class="w-full p-2.5 border rounded-xl text-xs bg-white font-bold">
                                    <option value="Term 1">Term 1</option>
                                    <option value="Term 2">Term 2</option>
                                    <option value="Term 3">Term 3</option>
                                </select>
                            </div>
                        </div>

                        <div id="performance-cards-grid" class="grid grid-cols-1 md:grid-cols-2 gap-5"></div>
                    </div>
                </section>

                <!-- TAB: ENGLISH LIBRARY HUB -->
                <section id="tab-english-library" class="hidden space-y-6">
                    <div class="bg-white p-6 rounded-2xl shadow border border-slate-100 space-y-4">
                        <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b pb-4">
                            <div>
                                <h2 class="text-xl font-bold text-slate-900">English Library Hub (GES Reading &amp; Audio Reader)</h2>
                                <p class="text-xs text-slate-500 mt-1">Interactive storybooks with GES reading level tags, font controls, Web Speech narration, and post-reading comprehension checks.</p>
                            </div>
                            <div class="flex flex-wrap gap-2 items-center">
                                <label class="text-xs font-bold uppercase text-slate-600">Select Story:</label>
                                <select id="library-story-select" onchange="loadLibraryStory()" class="p-2.5 border rounded-xl text-xs bg-slate-50 font-bold text-blue-950"></select>
                            </div>
                        </div>

                        <div class="flex flex-wrap justify-between items-center gap-3 bg-slate-50 p-4 rounded-xl border">
                            <div class="flex flex-wrap items-center gap-2">
                                <span id="story-ges-level-badge" class="px-3 py-1 bg-blue-900 text-white text-xs font-bold rounded-full">GES Level: Basic 4 - 6</span>
                                <span id="story-strand-badge" class="px-3 py-1 bg-amber-100 text-amber-900 text-xs font-bold rounded-full">Strand: Reading &amp; Comprehension</span>
                                <span id="story-duration-badge" class="px-3 py-1 bg-emerald-100 text-emerald-900 text-xs font-bold rounded-full">~2 mins read</span>
                            </div>
                            <div class="flex items-center gap-2">
                                <span class="text-xs font-bold text-slate-600">Font Size:</span>
                                <button type="button" onclick="changeReaderFontSize(-2)" class="px-3 py-1 bg-white border rounded-lg text-xs font-bold hover:bg-slate-100">A-</button>
                                <button type="button" onclick="resetReaderFontSize()" class="px-3 py-1 bg-white border rounded-lg text-xs font-bold hover:bg-slate-100">Reset</button>
                                <button type="button" onclick="changeReaderFontSize(2)" class="px-3 py-1 bg-white border rounded-lg text-xs font-bold hover:bg-slate-100">A+</button>
                            </div>
                        </div>

                        <div class="bg-blue-950 text-white p-4 rounded-2xl shadow-md space-y-3">
                            <div class="flex flex-wrap justify-between items-center gap-3">
                                <div class="flex items-center gap-3">
                                    <button type="button" id="audio-play-pause-btn" onclick="toggleStoryAudio()" class="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs rounded-xl shadow transition flex items-center gap-2">
                                        Play Narration
                                    </button>
                                    <button type="button" onclick="stopStoryAudio()" class="px-3 py-2 bg-blue-800 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition">
                                        Stop
                                    </button>
                                    <span id="audio-engine-status" class="text-[11px] text-amber-200 font-medium">Web Speech Synthesis Ready</span>
                                </div>

                                <div class="flex items-center gap-2">
                                    <label for="audio-speed-select" class="text-xs font-bold text-blue-200">Speed:</label>
                                    <select id="audio-speed-select" onchange="changeAudioSpeed()" class="p-1.5 rounded-lg bg-blue-900 border border-blue-700 text-white text-xs font-bold">
                                        <option value="0.75">0.75x</option>
                                        <option value="1.0" selected>1.0x</option>
                                        <option value="1.25">1.25x</option>
                                        <option value="1.5">1.5x</option>
                                    </select>
                                </div>
                            </div>

                            <div class="flex items-center gap-3">
                                <span id="audio-current-pct" class="text-[11px] font-mono text-blue-200 w-10">0%</span>
                                <input type="range" id="audio-progress-scrubber" min="0" max="100" value="0" oninput="scrubStoryAudio(this.value)" class="flex-1 accent-amber-500 cursor-pointer h-2 bg-blue-800 rounded-lg">
                                <span class="text-[11px] font-mono text-blue-200 w-10 text-right">100%</span>
                            </div>
                        </div>

                        <div class="bg-amber-50/40 border border-amber-200/80 rounded-2xl p-6 space-y-4">
                            <div class="border-b border-amber-200 pb-3">
                                <h3 id="story-title" class="text-2xl font-black text-blue-950">Story Title</h3>
                                <p id="story-author" class="text-xs font-semibold text-slate-500 mt-1">Author / GES Adapted Reader</p>
                            </div>
                            <div id="story-content-body" style="font-size: 16px;" class="leading-relaxed text-slate-800 space-y-4 font-serif"></div>
                        </div>

                        <div class="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4">
                            <div class="flex justify-between items-center border-b pb-3">
                                <div>
                                    <h3 class="font-bold text-base text-blue-950">GES Post-Reading Comprehension Check</h3>
                                    <p class="text-xs text-slate-500">Answer the questions below based on the passage and click Submit to check your score.</p>
                                </div>
                                <span id="comprehension-score-badge" class="hidden px-3 py-1 bg-emerald-100 text-emerald-900 font-bold text-xs rounded-full">Score: 0/0</span>
                            </div>
                            <div id="comprehension-questions-container" class="space-y-4"></div>
                            <div class="flex gap-3 pt-2">
                                <button type="button" onclick="gradeComprehensionQuiz()" class="px-5 py-2.5 bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs rounded-xl shadow">Submit &amp; Check Answers</button>
                                <button type="button" onclick="resetComprehensionQuiz()" class="px-4 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-xs rounded-xl">Reset Quiz</button>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- TAB: TEACHERS' RESOURCES HUB (GES STANDARD) -->
                <section id="tab-resource-hub" class="hidden space-y-6">
                    <div class="bg-white p-6 rounded-2xl shadow border border-slate-100 space-y-5">
                        <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b pb-4">
                            <div>
                                <h2 class="text-xl font-bold text-slate-900">Teachers' Resources Hub (GES Standard Curriculum)</h2>
                                <p class="text-xs text-slate-500 mt-1">Cascading filters from Nursery to JHS 1 with class-assigned subjects, TLM lesson delivery guides, and printable flashcards.</p>
                            </div>
                            <div class="flex gap-2 bg-slate-100 p-1 rounded-xl">
                                <button type="button" id="btn-view-tlm" onclick="switchResourceHubView('tlm')" class="px-4 py-2 rounded-lg text-xs font-bold bg-blue-900 text-white shadow">TLMs Guide View</button>
                                <button type="button" id="btn-view-flashcards" onclick="switchResourceHubView('flashcards')" class="px-4 py-2 rounded-lg text-xs font-bold text-slate-700 hover:bg-white">Interactive Flashcards</button>
                            </div>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-2xl border">
                            <div>
                                <label class="block text-xs font-bold uppercase text-slate-600 mb-1">1. Select Class (Nursery – JHS 1)</label>
                                <select id="ges-class-filter" onchange="onGesClassChange()" class="w-full p-2.5 border rounded-xl text-xs bg-white font-bold text-blue-950">
                                    <option value="Nursery 1">Nursery 1</option>
                                    <option value="Nursery 2">Nursery 2</option>
                                    <option value="KG 1">KG 1</option>
                                    <option value="KG 2">KG 2</option>
                                    <option value="Basic 1">Basic 1</option>
                                    <option value="Basic 2">Basic 2</option>
                                    <option value="Basic 3">Basic 3</option>
                                    <option value="Basic 4" selected>Basic 4</option>
                                    <option value="Basic 5">Basic 5</option>
                                    <option value="Basic 6">Basic 6</option>
                                    <option value="JHS 1">JHS 1</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-xs font-bold uppercase text-slate-600 mb-1">2. Select Subject (Class Assigned)</label>
                                <select id="ges-subject-filter" onchange="onGesSubjectChange()" class="w-full p-2.5 border rounded-xl text-xs bg-white font-bold text-blue-950"></select>
                            </div>
                            <div>
                                <label class="block text-xs font-bold uppercase text-slate-600 mb-1">3. Select Curriculum Topic</label>
                                <select id="ges-topic-filter" onchange="renderGesResourceContent()" class="w-full p-2.5 border rounded-xl text-xs bg-white font-bold text-blue-950"></select>
                            </div>
                        </div>

                        <div class="bg-blue-50 border border-blue-200 rounded-xl p-4 flex flex-wrap justify-between items-center gap-3 text-xs">
                            <div>
                                <span class="font-bold text-blue-950 uppercase">Strand:</span>
                                <span id="ges-meta-strand" class="text-slate-800 font-semibold ml-1">--</span>
                            </div>
                            <div>
                                <span class="font-bold text-blue-950 uppercase">Sub-Strand:</span>
                                <span id="ges-meta-substrand" class="text-slate-800 font-semibold ml-1">--</span>
                            </div>
                            <div>
                                <span class="px-3 py-1 bg-amber-200 text-amber-950 font-bold rounded-full" id="ges-meta-code">GES Standard</span>
                            </div>
                        </div>

                        <div id="ges-tlm-view" class="space-y-4">
                            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div class="bg-slate-50 p-4 rounded-xl border space-y-2">
                                    <h4 class="font-bold text-xs uppercase text-blue-950">Performance Objective</h4>
                                    <p id="tlm-objective" class="text-xs text-slate-700 leading-relaxed">--</p>
                                </div>
                                <div class="bg-amber-50/70 p-4 rounded-xl border border-amber-200 space-y-2">
                                    <h4 class="font-bold text-xs uppercase text-amber-950">Low-Cost / Local Materials Needed</h4>
                                    <ul id="tlm-materials" class="text-xs text-slate-700 list-disc pl-4 space-y-1"></ul>
                                </div>
                                <div class="bg-emerald-50/70 p-4 rounded-xl border border-emerald-200 space-y-2">
                                    <h4 class="font-bold text-xs uppercase text-emerald-950">Teacher Preparation</h4>
                                    <p id="tlm-preparation" class="text-xs text-slate-700 leading-relaxed">--</p>
                                </div>
                            </div>

                            <div class="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
                                <h4 class="font-bold text-sm text-blue-950 border-b pb-2">GES Lesson Delivery Steps</h4>
                                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div class="p-4 rounded-xl bg-blue-50/50 border border-blue-100 space-y-1.5">
                                        <span class="px-2.5 py-0.5 bg-blue-900 text-white text-[10px] font-bold rounded-full uppercase">Phase 1: Starter (10 mins)</span>
                                        <p id="tlm-step-starter" class="text-xs text-slate-700 leading-relaxed pt-1">--</p>
                                    </div>
                                    <div class="p-4 rounded-xl bg-indigo-50/50 border border-indigo-100 space-y-1.5">
                                        <span class="px-2.5 py-0.5 bg-indigo-900 text-white text-[10px] font-bold rounded-full uppercase">Phase 2: Main Activity (35 mins)</span>
                                        <p id="tlm-step-main" class="text-xs text-slate-700 leading-relaxed pt-1">--</p>
                                    </div>
                                    <div class="p-4 rounded-xl bg-amber-50/50 border border-amber-100 space-y-1.5">
                                        <span class="px-2.5 py-0.5 bg-amber-700 text-white text-[10px] font-bold rounded-full uppercase">Phase 3: Plenary / Reflection (15 mins)</span>
                                        <p id="tlm-step-plenary" class="text-xs text-slate-700 leading-relaxed pt-1">--</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div id="ges-flashcards-view" class="hidden space-y-5">
                            <div class="flex flex-wrap justify-between items-center gap-3">
                                <p class="text-xs font-semibold text-slate-600">Click the flashcard below to flip between Prompt/Term (Front) and Explanation/Answer (Back).</p>
                                <button type="button" onclick="printFlashcardsSheet()" class="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow flex items-center gap-2">
                                    Print Flashcards (A4 / Manila Sheet)
                                </button>
                            </div>

                            <div class="max-w-xl mx-auto space-y-4">
                                <div class="flashcard-scene" onclick="flipCurrentFlashcard()">
                                    <div id="flashcard-inner" class="flashcard-inner">
                                        <div class="flashcard-face bg-gradient-to-br from-blue-950 to-blue-800 text-white border-2 border-amber-400">
                                            <span class="text-[10px] uppercase tracking-widest text-amber-300 font-bold mb-2">FRONT • CLICK TO FLIP</span>
                                            <h3 id="flashcard-front-text" class="text-xl font-black leading-snug">--</h3>
                                        </div>
                                        <div class="flashcard-face flashcard-back bg-amber-50 text-slate-900 border-2 border-blue-900">
                                            <span class="text-[10px] uppercase tracking-widest text-blue-900 font-bold mb-2">BACK • ANSWER / TLM NOTE</span>
                                            <p id="flashcard-back-text" class="text-base font-semibold leading-relaxed">--</p>
                                        </div>
                                    </div>
                                </div>

                                <div class="flex justify-between items-center bg-slate-100 p-3 rounded-xl">
                                    <button type="button" onclick="prevFlashcard()" class="px-4 py-2 bg-white border hover:bg-slate-50 text-slate-800 font-bold text-xs rounded-lg shadow-sm">Previous</button>
                                    <span id="flashcard-counter" class="text-xs font-black text-blue-950">Card 1 of 4</span>
                                    <button type="button" onclick="nextFlashcard()" class="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs rounded-lg shadow-sm">Next</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- TAB: SBA & EXAM GRADING -->
                <section id="tab-assessment" class="hidden space-y-6">
                    <div class="bg-white p-6 rounded-2xl shadow border border-slate-100 space-y-4 no-print">
                        <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div>
                                <h2 class="text-xl font-bold text-slate-900">Termly SBA &amp; Exam Assessment Capture</h2>
                                <p id="assessment-mode-description" class="text-xs text-slate-500">Basic 1-3: One Class Teacher Mode. Basic 4-JHS: Subject Teaching Mode.</p>
                            </div>
                            <button type="button" onclick="calculateGrades()" class="px-5 py-2.5 bg-blue-900 text-white font-semibold rounded-xl hover:bg-blue-800 transition shadow">Compute Totals, Grades &amp; Subject Positions</button>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-4 gap-4 pt-2 border-t">
                            <div>
                                <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Academic Year (Select or Type)</label>
                                <input type="text" id="grading-year-filter" value="2026" list="academic-years-list" onchange="renderGradingTable()" class="p-2.5 border rounded-xl w-full text-sm bg-slate-50 font-medium">
                                <datalist id="academic-years-list">
                                    <option value="2026">
                                    <option value="2027">
                                    <option value="2028">
                                    <option value="2029">
                                    <option value="2030">
                                </datalist>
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
                                <select id="grading-subject-filter" onchange="renderGradingTable()" class="p-2.5 border rounded-xl w-full text-sm bg-slate-50 font-medium"></select>
                            </div>
                        </div>
                    </div>

                    <div id="sba-table-wrapper" class="bg-white rounded-2xl shadow overflow-hidden border border-slate-100">
                        <div id="sba-print-header" class="hidden text-center border-b-2 border-slate-900 pb-2 pt-2 px-3">
                            <h3 id="sba-print-school" class="text-lg font-black text-blue-950 uppercase">WESLEY PREPARATORY SCHOOL</h3>
                            <p id="sba-print-sub" class="text-[10px] font-bold text-slate-700 uppercase">TERMLY SBA &amp; EXAMINATION ASSESSMENT SHEET</p>
                            <p id="sba-print-meta" class="text-[10px] font-bold text-slate-900 mt-0.5"></p>
                        </div>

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
                                        <th class="p-2.5">Subject Position</th>
                                    </tr>
                                </thead>
                                <tbody id="grading-table-body" class="divide-y divide-slate-100">
                                    <tr><td colspan="12" class="p-6 text-center text-slate-400 italic">No students found for this class.</td></tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div class="flex justify-start no-print">
                        <button type="button" onclick="refreshSubmittedScores()" class="px-5 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold rounded-xl text-xs transition flex items-center gap-2 shadow">
                            Refresh / Edit Submitted Scores for this Class &amp; Term
                        </button>
                    </div>

                    <div class="flex flex-wrap justify-between items-center gap-3 pt-2 no-print">
                        <div class="flex flex-wrap gap-2">
                            <button type="button" onclick="printDocument('sba')" class="px-4 py-2 bg-emerald-700 text-white text-xs font-semibold rounded-lg hover:bg-emerald-600">Print SBA Sheet (Landscape)</button>
                            <button type="button" onclick="exportAssessmentSheet('pdf')" class="px-4 py-2 bg-slate-800 text-white text-xs font-semibold rounded-lg hover:bg-slate-700">Download Assessment PDF</button>
                            <button type="button" onclick="exportAssessmentSheet('doc')" class="px-4 py-2 bg-blue-800 text-white text-xs font-semibold rounded-lg hover:bg-blue-700">Download Assessment Word</button>
                        </div>
                        <button type="button" onclick="finalizeReports()" class="px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl shadow-lg transition">Finalize &amp; Save Assessment Sheet to Report Cards</button>
                    </div>
                </section>

                <!-- TAB: STUDENT STRENGTHS & PERFORMANCE -->
                <section id="tab-strengths" class="hidden space-y-6">
                    <div class="bg-white p-6 rounded-2xl shadow border border-slate-100 space-y-4">
                        <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div>
                                <h2 class="text-xl font-bold text-slate-900">Student Strengths &amp; Academic Performance Overview</h2>
                                <p class="text-xs text-slate-500">Automatically analyzes and breaks down academic scores and strengths across Term 1, Term 2, Term 3, and overall cumulative averages.</p>
                            </div>
                            <div>
                                <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Select Student</label>
                                <select id="strengths-student-select" onchange="renderStudentStrengthsView()" class="p-2.5 border rounded-xl text-sm bg-slate-50 font-medium w-64"></select>
                            </div>
                        </div>

                        <div id="strengths-analysis-container" class="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t">
                            <div class="bg-slate-50 p-5 rounded-2xl border space-y-3 shadow-sm">
                                <h3 class="font-bold text-xs uppercase text-slate-500 tracking-wider">Term Scores Breakdown</h3>
                                <div class="space-y-2 text-sm">
                                    <div class="flex justify-between"><span>Term 1 Average:</span> <strong id="str-t1">--</strong></div>
                                    <div class="flex justify-between"><span>Term 2 Average:</span> <strong id="str-t2">--</strong></div>
                                    <div class="flex justify-between"><span>Term 3 Average:</span> <strong id="str-t3">--</strong></div>
                                    <div class="border-t pt-2 flex justify-between font-bold text-blue-900 text-base"><span>Cumulative Average:</span> <strong id="str-cum">--</strong></div>
                                </div>
                            </div>
                            <div class="bg-slate-50 p-5 rounded-2xl border md:col-span-2 space-y-3 shadow-sm">
                                <h3 class="font-bold text-xs uppercase text-slate-500 tracking-wider">Competency &amp; Academic Strengths Evaluation</h3>
                                <div class="space-y-3">
                                    <div>
                                        <label class="block text-xs font-bold text-slate-700">Assigned Class / Subject Teacher</label>
                                        <p id="str-assigned-teacher" class="text-sm font-bold text-blue-900 bg-white p-3 rounded-xl border mt-1">Select a student above to view assigned teacher.</p>
                                    </div>
                                    <div>
                                        <label class="block text-xs font-bold text-slate-700">Primary Academic Strengths</label>
                                        <p id="str-academic-strengths" class="text-sm font-medium text-slate-900 bg-white p-3 rounded-xl border mt-1">Select a student above to generate strengths analysis.</p>
                                    </div>
                                    <div>
                                        <label class="block text-xs font-bold text-slate-700">Key Focus / Recommended Intervention</label>
                                        <p id="str-recommendation" class="text-sm font-medium text-slate-900 bg-white p-3 rounded-xl border mt-1">--</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- TAB: STUDENT HISTORY & SUBMITTED ASSESSMENT SHEETS -->
                <section id="tab-history" class="hidden space-y-6">
                    <div class="bg-white p-6 rounded-2xl shadow border border-slate-100 space-y-4 no-print">
                        <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div>
                                <h2 class="text-xl font-bold text-slate-900">Student History &amp; Full Class Assessment Sheets (Year Archive)</h2>
                                <p class="text-xs text-slate-500">View official master class assessment sheets, report card front covers (with auto-filled student name, class &amp; badge), and individual end-of-term report cards.</p>
                            </div>
                            <div class="flex flex-wrap gap-2 items-center no-print">
                                <button type="button" id="admin-compute-positions-btn" onclick="computeAndSaveClassPositions()" class="hidden px-4 py-2.5 bg-amber-600 hover:bg-amber-700 text-white text-xs font-black rounded-xl shadow-md transition flex items-center gap-1.5">
                                    Compute All Positions &amp; Totals (1st – Last)
                                </button>
                                <button type="button" onclick="printDocument('master')" class="px-4 py-2.5 bg-blue-900 text-white text-xs font-semibold rounded-xl hover:bg-blue-800">Print Assessment Sheet (Landscape)</button>
                                <button type="button" onclick="printDocument('reports')" class="px-4 py-2.5 bg-slate-800 text-white text-xs font-semibold rounded-xl hover:bg-slate-700">Print Report Cards (Portrait)</button>
                            </div>
                        </div>

                        <div class="flex flex-wrap gap-4 pt-2 border-t items-center justify-between">
                            <div class="flex flex-wrap gap-4 items-center">
                                <div>
                                    <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Academic Year (Select or Type)</label>
                                    <input type="text" id="history-year-filter" value="2026" list="academic-years-list" onchange="renderHistoryView()" class="p-2 border rounded-xl text-sm bg-slate-50 font-medium w-40">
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

                            <div class="flex flex-wrap gap-3 items-center">
                                <div class="bg-blue-50 p-3 rounded-xl border border-blue-200 flex items-center space-x-2">
                                    <input type="checkbox" id="include-cover-toggle" checked onchange="renderHistoryView()" class="w-4 h-4 text-blue-900 rounded">
                                    <label for="include-cover-toggle" class="text-xs font-bold text-blue-950 cursor-pointer">Include Report Card Front Cover</label>
                                </div>
                                <div class="bg-amber-50 p-3 rounded-xl border border-amber-200 flex items-center space-x-2">
                                    <input type="checkbox" id="include-photos-toggle" checked onchange="renderHistoryView()" class="w-4 h-4 text-blue-900 rounded">
                                    <label for="include-photos-toggle" class="text-xs font-bold text-amber-950 cursor-pointer">Include Passport Photos</label>
                                </div>
                            </div>
                        </div>

                        <div id="admin-reopening-date-box" class="hidden pt-3 border-t flex flex-col sm:flex-row sm:items-end justify-between gap-3 bg-blue-50/70 p-4 rounded-xl border border-blue-200">
                            <div class="space-y-1">
                                <label for="admin-global-reopening-date" class="block text-xs font-black uppercase text-blue-950">Actual Reopening Date (Applies to All Report Cards Across Every Class)</label>
                                <p class="text-[11px] text-slate-600">Enter the actual reopening date once here so all classes and teachers see it on every report card.</p>
                            </div>
                            <div class="flex items-center gap-2">
                                <input type="text" id="admin-global-reopening-date" value="04/05/2026" placeholder="e.g. 04/05/2026" class="p-2.5 border border-blue-300 rounded-xl text-xs font-bold bg-white text-blue-950 w-44 text-center">
                                <button type="button" onclick="applyGlobalReopeningDateToAllReports()" class="px-4 py-2.5 bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold rounded-xl shadow transition whitespace-nowrap">Set for All Classes</button>
                            </div>
                        </div>
                    </div>

                    <div id="history-container" class="space-y-8">
                        <p class="text-slate-500 italic p-4">No finalized assessment sheets or reports found. Click "Finalize &amp; Save Assessment Sheet" from the SBA grading tab.</p>
                    </div>
                </section>

                <!-- TAB: LMS & TEACHER TRAINING HUB -->
                <section id="tab-lms" class="hidden space-y-6">
                    <div class="bg-white p-6 rounded-2xl shadow border border-slate-100 space-y-6">
                        <div class="border-b pb-4 flex justify-between items-center">
                            <div>
                                <h2 class="text-xl font-bold text-slate-900">LMS &amp; Professional Teacher Training Hub</h2>
                                <p class="text-xs text-slate-500 mt-1">Curriculum resources, downloadable PDF/Word handouts, classroom control methodologies, and problem-solving strategies.</p>
                            </div>
                            <span id="lms-role-badge" class="px-3 py-1 bg-amber-100 text-amber-900 text-xs font-bold rounded-full">Admin Edit Mode Active</span>
                        </div>

                        <div id="admin-lms-upload-section" class="bg-blue-50/60 p-5 rounded-xl border border-blue-200 space-y-4">
                            <h3 class="font-bold text-sm text-blue-950">Upload PDF, Word Handout, or Teaching Document (Admin Only)</h3>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                                <div>
                                    <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Document Title</label>
                                    <input type="text" id="lms-doc-title" placeholder="e.g. Basic 4 Mathematics Syllabus &amp; Handout" class="p-2.5 border rounded-xl text-xs bg-white font-medium w-full">
                                </div>
                                <div>
                                    <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Select File (PDF, Word DOCX, etc.)</label>
                                    <input type="file" id="lms-doc-file" accept=".pdf,.doc,.docx,.txt" class="block w-full text-xs text-slate-500 file:mr-2 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-blue-900 file:text-white hover:file:bg-blue-800">
                                </div>
                            </div>
                            <div>
                                <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Description / Teaching Guidelines</label>
                                <textarea id="lms-doc-desc" rows="2" placeholder="Brief summary of what teachers will find in this document..." class="w-full p-3 border rounded-xl text-xs bg-white"></textarea>
                            </div>
                            <div class="flex justify-end">
                                <button type="button" onclick="uploadLMSDocument()" class="px-6 py-2.5 bg-blue-900 text-white font-bold rounded-xl text-xs hover:bg-blue-800 shadow">Upload Document to Cloud</button>
                            </div>
                        </div>

                        <div class="space-y-4 pt-2">
                            <h3 class="font-bold text-sm text-slate-900 border-b pb-2">Downloadable PDF &amp; Word Document Vault for Teachers</h3>
                            <div id="lms-documents-grid" class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div class="bg-slate-50 p-4 rounded-xl border flex justify-between items-center">
                                    <div>
                                        <h4 class="font-bold text-xs text-blue-950">Sample Curriculum Guide (PDF)</h4>
                                        <p class="text-[11px] text-slate-600">Official syllabus breakdown for core subjects.</p>
                                    </div>
                                    <span class="text-xs text-slate-400 italic">Default</span>
                                </div>
                            </div>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t">
                            <div class="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3 shadow-sm">
                                <div class="flex items-center space-x-2 text-blue-900 font-bold text-sm">
                                    <h4>Classroom Control &amp; Discipline</h4>
                                </div>
                                <ul class="text-xs text-slate-700 space-y-2 list-disc pl-4">
                                    <li><strong>Proactive Engagement:</strong> Keep lessons fast-paced with interactive questioning to prevent downtime.</li>
                                    <li><strong>Non-Verbal Cues:</strong> Use eye contact, proximity, and hand gestures rather than shouting to regain attention.</li>
                                    <li><strong>Clear Routine:</strong> Establish entry, seating, and transition procedures from Day 1.</li>
                                </ul>
                            </div>
                            <div class="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3 shadow-sm">
                                <div class="flex items-center space-x-2 text-blue-900 font-bold text-sm">
                                    <h4>Types of Students &amp; Profiles</h4>
                                </div>
                                <ul class="text-xs text-slate-700 space-y-2 list-disc pl-4">
                                    <li><strong>The Visual Learner:</strong> Learns best through diagrams, charts, and colored notes.</li>
                                    <li><strong>The Auditory Learner:</strong> Thrives on verbal instructions, read-alouds, and discussions.</li>
                                    <li><strong>The Kinesthetic Learner:</strong> Needs physical movement and hands-on manipulative practice.</li>
                                </ul>
                            </div>
                            <div class="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3 shadow-sm">
                                <div class="flex items-center space-x-2 text-blue-900 font-bold text-sm">
                                    <h4>Problem-Solving Strategies</h4>
                                </div>
                                <ul class="text-xs text-slate-700 space-y-2 list-disc pl-4">
                                    <li><strong>Root-Cause Analysis:</strong> Is poor performance due to comprehension gaps or home stress? Speak privately.</li>
                                    <li><strong>Differentiated Tasks:</strong> Break complex problems into smaller, scaffolded steps.</li>
                                    <li><strong>Peer Tutoring:</strong> Pair high-performing pupils with peers needing reinforcement.</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- TAB: LIVE GEMINI AI ASSISTANT -->
                <section id="tab-ai-copilot" class="hidden space-y-6">
                    <div class="bg-white p-6 rounded-2xl shadow border border-slate-100 space-y-4">
                        <div class="flex justify-between items-center border-b pb-4">
                            <div>
                                <h2 class="text-xl font-bold text-slate-900">Live Gemini AI Assistant</h2>
                                <p class="text-xs text-slate-500 mt-1">Ask any question on teaching, lesson planning, student support, or general knowledge. Powered live by the Gemini API.</p>
                            </div>
                            <span class="px-3 py-1 bg-emerald-100 text-emerald-900 text-xs font-bold rounded-full">Gemini AI Active</span>
                        </div>

                        <div id="admin-gemini-section" class="hidden bg-amber-50 p-4 rounded-xl border border-amber-200 space-y-2">
                            <label class="block text-xs font-bold uppercase text-amber-900">Admin: Enter School Gemini API Key:</label>
                            <div class="flex gap-2">
                                <input type="password" id="gemini-api-key" placeholder="Paste your Gemini API Key here..." class="p-2.5 border rounded-xl text-xs bg-white font-medium flex-1">
                                <button type="button" onclick="saveGeminiKey()" class="px-4 py-2 bg-amber-700 text-white font-bold rounded-xl text-xs hover:bg-amber-800">Save &amp; Sync Key</button>
                            </div>
                            <p class="text-[11px] text-amber-800">Get a free Gemini API key from <a href="https://aistudio.google.com/" target="_blank" rel="noopener noreferrer" class="underline font-bold">Google AI Studio</a>. Once saved by Admin, all teachers can use Gemini live.</p>
                        </div>

                        <div class="space-y-3">
                            <label class="block text-xs font-bold uppercase text-slate-600">Quick-Select Prompt:</label>
                            <div class="flex flex-wrap gap-2">
                                <button type="button" onclick="setAiPrompt('Create a 45-minute lesson plan for Basic 5 Science on Ecosystems and Food Chains.')" class="px-3 py-1.5 bg-slate-100 hover:bg-blue-50 hover:text-blue-900 border rounded-xl text-xs font-semibold transition">Basic 5 Science Lesson Plan</button>
                                <button type="button" onclick="setAiPrompt('Give me 5 engaging classroom management tips for primary school teachers.')" class="px-3 py-1.5 bg-slate-100 hover:bg-blue-50 hover:text-blue-900 border rounded-xl text-xs font-semibold transition">Classroom Management Tips</button>
                                <button type="button" onclick="setAiPrompt('How do I explain long division clearly to Basic 4 students?')" class="px-3 py-1.5 bg-slate-100 hover:bg-blue-50 hover:text-blue-900 border rounded-xl text-xs font-semibold transition">Long Division Teaching Guide</button>
                            </div>
                        </div>

                        <div class="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
                            <h3 class="text-sm font-bold text-slate-800">Custom Lesson Plan Builder</h3>
                            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                                <div>
                                    <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Grade Level</label>
                                    <select id="prompt-grade" class="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-xs font-medium">
                                        <option value="">Select Class...</option>
                                        <option value="Nursery 1">Nursery 1</option>
                                        <option value="Nursery 2">Nursery 2</option>
                                        <option value="KG 1">KG 1</option>
                                        <option value="KG 2">KG 2</option>
                                        <option value="Basic 1">Basic 1</option>
                                        <option value="Basic 2">Basic 2</option>
                                        <option value="Basic 3">Basic 3</option>
                                        <option value="Basic 4">Basic 4</option>
                                        <option value="Basic 5">Basic 5</option>
                                        <option value="Basic 6">Basic 6</option>
                                        <option value="JHS 1">JHS 1</option>
                                    </select>
                                </div>
                                <div>
                                    <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Subject</label>
                                    <select id="prompt-subject" class="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-xs font-medium">
                                        <option value="">Select Subject...</option>
                                        <option value="Mathematics">Mathematics</option>
                                        <option value="Science">Science</option>
                                        <option value="English Language">English Language</option>
                                        <option value="Religious and Moral Education">Religious and Moral Education</option>
                                        <option value="Computing">Computing</option>
                                        <option value="Creative Arts">Creative Arts</option>
                                        <option value="Ghanaian Language">Ghanaian Language</option>
                                        <option value="History">History</option>
                                        <option value="Social Studies">Social Studies</option>
                                        <option value="Career Technology">Career Technology</option>
                                    </select>
                                </div>
                                <div>
                                    <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Lesson Goal or Topic</label>
                                    <input type="text" id="prompt-goal" placeholder="e.g., Fraction concepts" class="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-xs">
                                </div>
                            </div>
                            <div class="flex justify-end">
                                <button type="button" onclick="generateCustomPrompt()" class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition shadow">
                                    Build &amp; Generate Custom Lesson Plan
                                </button>
                            </div>
                        </div>

                        <div class="space-y-2 pt-2">
                            <label class="block text-xs font-bold uppercase text-slate-600">Type Your Question for Gemini:</label>
                            <textarea id="ai-user-query" rows="4" class="w-full p-4 border rounded-xl text-sm bg-slate-50 focus:ring-2 focus:ring-blue-900" placeholder="Ask anything, e.g., Create quiz questions for RME or summarize teaching strategies..."></textarea>
                            <div class="flex justify-end">
                                <button type="button" onclick="askAICopilot()" class="px-6 py-3 bg-blue-900 text-white font-bold rounded-xl text-xs hover:bg-blue-800 shadow transition flex items-center gap-2">
                                    Ask Gemini AI
                                </button>
                            </div>
                        </div>

                        <div id="ai-response-box" class="hidden mt-6 p-5 bg-blue-50/70 border border-blue-200 rounded-2xl space-y-3 text-slate-800">
                            <div class="flex justify-between items-center border-b pb-2">
                                <div class="flex items-center space-x-2 text-blue-900 font-bold text-sm">
                                    <h3>Gemini AI Response</h3>
                                </div>
                                <div class="flex gap-2">
                                    <button type="button" onclick="downloadAiAsDoc()" class="px-3 py-1.5 bg-blue-900 text-white text-xs font-semibold rounded-lg hover:bg-blue-800 transition">Download PDF / Doc</button>
                                    <button type="button" onclick="window.print()" class="px-3 py-1.5 bg-slate-800 text-white text-xs font-semibold rounded-lg hover:bg-slate-700 transition">Print</button>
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
                            <button type="button" onclick="submitAttendanceRecord()" class="px-6 py-3 bg-blue-900 text-white font-bold rounded-xl text-xs hover:bg-blue-800 shadow transition">Save Attendance to Student Records &amp; Reports</button>
                            <div class="flex gap-2">
                                <button type="button" onclick="exportAttendance('pdf')" class="px-4 py-2 bg-slate-800 text-white text-xs font-semibold rounded-lg">Download Attendance PDF</button>
                                <button type="button" onclick="exportAttendance('doc')" class="px-4 py-2 bg-blue-800 text-white text-xs font-semibold rounded-lg">Download Attendance Worksheet</button>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- TAB: TIMETABLE & TIME MANAGEMENT -->
                <section id="tab-timetable" class="hidden space-y-6">
                    <div class="bg-white p-6 rounded-2xl shadow border border-slate-100 space-y-4">
                        <div class="flex justify-between items-center">
                            <div>
                                <h2 class="text-xl font-bold text-slate-900">Timetable &amp; Time Management</h2>
                                <p class="text-xs text-slate-500">Build, adjust, and edit class and subject schedules.</p>
                            </div>
                            <button type="button" onclick="editTimetable()" class="px-4 py-2 bg-blue-900 text-white text-xs font-semibold rounded-lg">Edit Timetable Schedule</button>
                        </div>
                        <div id="timetable-display" class="p-4 bg-blue-50 rounded-xl border border-blue-100 text-sm text-blue-900 font-medium whitespace-pre-line">
                            Current Schedule: Morning Devotion (07:30 - 08:00) | Core Subjects &amp; Practical Sessions (08:00 - 14:00).
                        </div>
                    </div>
                </section>

                <!-- TAB: MANAGE CLASSES -->
                <section id="tab-classes" class="hidden space-y-6">
                    <div class="bg-white p-6 rounded-2xl shadow border border-slate-100 space-y-4">
                        <h2 class="text-xl font-bold text-slate-900">Manage School Classes (Nursery - JHS)</h2>
                        <p class="text-xs text-slate-500">Add new classes or modify existing class levels in the system.</p>
                        <div class="flex gap-3">
                            <input type="text" id="new-class-input" placeholder="e.g. Nursery 1, KG 1, Basic 1, JHS 1" class="p-3 border rounded-xl flex-1">
                            <button type="button" onclick="addClass()" class="px-6 py-3 bg-blue-900 text-white font-bold rounded-xl hover:bg-blue-800">Add Class</button>
                        </div>
                        <div class="mt-4">
                            <h3 class="font-bold text-sm text-slate-700 mb-2">Active Classes List:</h3>
                            <div id="classes-list-container" class="flex flex-wrap gap-2"></div>
                        </div>
                    </div>
                </section>

                <!-- TAB: STUDENT ENROLLMENT & EDIT / DISCARD -->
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
                                <div class="md:col-span-3">
                                    <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Student Passport Photo (Optional)</label>
                                    <input type="file" id="s-photo" accept="image/*" class="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100">
                                </div>
                                <button type="submit" class="md:col-span-3 py-3 bg-blue-900 text-white font-bold rounded-xl hover:bg-blue-800 transition">Save Student to Database</button>
                            </form>
                        </div>

                        <div class="pt-6 border-t space-y-4">
                            <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                <div>
                                    <h3 class="text-lg font-bold text-slate-900">Edit Student Roster, Admission Status &amp; Passport Photos</h3>
                                    <p class="text-xs text-slate-500">Edit student details, upload passport photos, mark students Active / Inactive (preserves scores), or permanently discard records.</p>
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
                                            <th class="p-3 w-16 text-center">Photo</th>
                                            <th class="p-3">Student Name</th>
                                            <th class="p-3">Class</th>
                                            <th class="p-3">Gender</th>
                                            <th class="p-3">Admission / Status</th>
                                            <th class="p-3">Change Photo</th>
                                            <th class="p-3 text-center">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody id="edit-students-table-body" class="divide-y divide-slate-100 text-sm">
                                        <tr><td colspan="7" class="p-6 text-center text-slate-400 italic">No students found.</td></tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- TAB: TEACHER ACCOUNTS -->
                <section id="tab-teachers" class="hidden space-y-6">
                    <div class="bg-white rounded-2xl shadow p-6 mb-6 border border-slate-100">
                        <h3 class="font-bold text-lg text-blue-950 mb-4">Register New Teacher</h3>
                        <form id="teacher-form" class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input type="text" id="t-name" placeholder="Full Name *" required class="p-3 border rounded-xl">
                            <input type="email" id="t-email" placeholder="Email *" required class="p-3 border rounded-xl">
                            <input type="password" id="t-password" placeholder="Password / PIN *" required class="p-3 border rounded-xl">
                            <input type="text" id="t-phone" placeholder="Phone Number" class="p-3 border rounded-xl">
                            <div class="md:col-span-2">
                                <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Assigned Class(es)</label>
                                <div id="teacher-class-checkboxes" class="flex flex-wrap gap-3"></div>
                            </div>
                            <div class="md:col-span-2">
                                <label class="block text-xs font-bold uppercase text-slate-600 mb-1">Subjects (leave empty if teacher handles ALL subjects)</label>
                                <div id="teacher-subject-checkboxes" class="flex flex-wrap gap-3"></div>
                            </div>
                            <button type="submit" class="md:col-span-2 py-3 bg-blue-900 text-white font-bold rounded-xl hover:bg-blue-800 transition">Register Teacher</button>
                        </form>
                    </div>

                    <div class="bg-white p-6 rounded-2xl shadow border border-slate-100 space-y-6">
                        <div class="pt-4 border-t">
                            <h3 class="font-bold text-sm text-slate-900 mb-3">Registered Teachers &amp; Assignments List</h3>
                            <div id="teachers-list-container" class="space-y-2"></div>
                        </div>
                    </div>
                </section>

                <!-- TAB: ADMIN ACCOUNTS -->
                <section id="tab-admins" class="hidden space-y-6">
                    <div class="bg-white rounded-2xl shadow p-6 mb-6 border border-slate-100">
                        <h3 class="font-bold text-lg text-blue-950 mb-4">Register New Administrator / Headmaster Account</h3>
                        <form id="admin-reg-form" class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input type="text" id="a-name" placeholder="Full Name *" required class="p-3 border rounded-xl">
                            <input type="email" id="a-email" placeholder="Admin Email *" required class="p-3 border rounded-xl">
                            <input type="password" id="a-password" placeholder="Admin Password / PIN *" required class="p-3 border rounded-xl">
                            <input type="text" id="a-phone" placeholder="Phone Number" class="p-3 border rounded-xl">
                            <button type="submit" class="md:col-span-2 py-3 bg-blue-900 text-white font-bold rounded-xl hover:bg-blue-800 transition">Register Administrator</button>
                        </form>
                    </div>

                    <div class="bg-white p-6 rounded-2xl shadow border border-slate-100 space-y-6">
                        <div class="pt-4 border-t">
                            <h3 class="font-bold text-sm text-slate-900 mb-3">Registered Administrators List</h3>
                            <div id="admins-list-container" class="space-y-2"></div>
                        </div>
                    </div>
                </section>

                <!-- TAB: ANNOUNCEMENTS & PORTAL LOCK -->
                <section id="tab-announcements" class="hidden space-y-6">
                    <div class="bg-white p-6 rounded-2xl shadow border border-slate-100 space-y-6">
                        <div>
                            <h2 class="text-xl font-bold text-slate-900">Publish Priority Announcement &amp; Birthday Celebration</h2>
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
                                <button type="button" onclick="postAnnouncement()" class="px-6 py-2.5 bg-blue-900 text-white font-bold rounded-xl">Publish Announcement &amp; Photo to Cloud</button>
                            </div>
                        </div>

                        <div class="pt-6 border-t space-y-3">
                            <h3 class="text-lg font-bold text-slate-900">Teacher Portal Access Restriction</h3>
                            <p class="text-xs text-slate-500">Lock the portal to restrict teachers from logging in while you perform system edits, grade updates, or maintenance.</p>

                            <div class="p-4 bg-amber-50 border border-amber-300 rounded-xl flex items-center justify-between">
                                <div>
                                    <h4 class="font-bold text-xs text-amber-950 uppercase">Current Status: <span id="portal-lock-status-label" class="text-emerald-700 font-bold">Unlocked (Teachers can log in)</span></h4>
                                </div>
                                <button type="button" id="portal-lock-btn" onclick="togglePortalLock()" class="px-5 py-2.5 bg-red-700 text-white font-bold text-xs rounded-xl shadow hover:bg-red-800 transition">Lock Portal for Teachers</button>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- TAB: PHOTO GALLERY & MULTIPLE JPG UPLOADS -->
                <section id="tab-gallery" class="hidden space-y-6">
                    <div class="bg-white p-6 rounded-2xl shadow border border-slate-100 space-y-4">
                        <h2 class="text-xl font-bold text-slate-900">School Photo Gallery &amp; Multiple JPG Uploads</h2>
                        <p class="text-xs text-slate-500">Select multiple event photos, sports pictures, or class activities to upload simultaneously to the cloud. All photos can be downloaded in JPG format by any teacher on any device.</p>

                        <div class="flex flex-col md:flex-row gap-3 items-center">
                            <input type="file" id="multi-photo-file" accept="image/*" multiple class="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100">
                            <button type="button" onclick="uploadMultiplePhotos()" class="px-6 py-2.5 bg-blue-900 text-white font-bold rounded-xl whitespace-nowrap">Upload Photos to Cloud (JPG)</button>
                        </div>

                        <div id="gallery-grid" class="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                            <p class="text-slate-400 italic text-sm">No photos uploaded yet.</p>
                        </div>
                    </div>
                </section>

                <!-- TAB: HOLIDAY & EVENT THEMES -->
                <section id="tab-admin-themes" class="hidden space-y-6">
                    <div class="bg-white p-6 rounded-2xl shadow border border-slate-100 space-y-6">
                        <div>
                            <h2 class="text-xl font-bold text-slate-900">Ghanaian Holidays &amp; Event Header Color Themes</h2>
                            <p class="text-xs text-slate-500 mt-1">Select professional motifs and national holiday color schemes or export/import custom configurations.</p>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <button type="button" onclick="setTheme('navy')" class="p-5 rounded-2xl border-2 border-blue-900 bg-blue-50 text-left transition hover:shadow-md space-y-1">
                                <h4 class="font-bold text-blue-900 text-sm">Standard School Navy</h4>
                                <p class="text-xs text-slate-600">Classic professional navy &amp; blue tones.</p>
                            </button>
                            <button type="button" onclick="setTheme('independence')" class="p-5 rounded-2xl border-2 border-red-600 bg-amber-50 text-left transition hover:shadow-md space-y-1">
                                <h4 class="font-bold text-red-600 text-sm">Independence Day (6th March)</h4>
                                <p class="text-xs text-slate-600">Red, Gold &amp; Green national heritage theme.</p>
                            </button>
                            <button type="button" onclick="setTheme('constitution')" class="p-5 rounded-2xl border-2 border-amber-800 bg-amber-50 text-left transition hover:shadow-md space-y-1">
                                <h4 class="font-bold text-amber-800 text-sm">Constitution Day / Republic</h4>
                                <p class="text-xs text-slate-600">Burgundy &amp; Gold executive theme.</p>
                            </button>
                            <button type="button" onclick="setTheme('farmers')" class="p-5 rounded-2xl border-2 border-emerald-700 bg-emerald-50 text-left transition hover:shadow-md space-y-1">
                                <h4 class="font-bold text-emerald-700 text-sm">Farmer's Day Celebration</h4>
                                <p class="text-xs text-slate-600">Agrarian Green &amp; Gold harvest motif.</p>
                            </button>
                            <button type="button" onclick="setTheme('christmas')" class="p-5 rounded-2xl border-2 border-red-700 bg-red-50 text-left transition hover:shadow-md space-y-1">
                                <h4 class="font-bold text-red-700 text-sm">Christmas &amp; End of Year</h4>
                                <p class="text-xs text-slate-600">Festive Red &amp; Pine Green celebration theme.</p>
                            </button>
                            <button type="button" onclick="setTheme('slate')" class="p-5 rounded-2xl border-2 border-slate-700 bg-slate-100 text-left transition hover:shadow-md space-y-1">
                                <h4 class="font-bold text-slate-700 text-sm">Modern Slate Professional</h4>
                                <p class="text-xs text-slate-600">Clean neutral grey &amp; slate corporate look.</p>
                            </button>
                        </div>

                        <div class="border-t pt-4 flex flex-wrap gap-4 items-center">
                            <button type="button" onclick="exportThemeJson()" class="px-5 py-2.5 bg-slate-800 text-white font-semibold text-xs rounded-xl hover:bg-slate-900 shadow">Export Theme JSON</button>
                            <label class="px-5 py-2.5 bg-slate-200 text-slate-800 font-semibold text-xs rounded-xl hover:bg-slate-300 cursor-pointer shadow">
                                Import Theme JSON <input type="file" accept=".json" onchange="importThemeJson(event)" class="hidden">
                            </label>
                        </div>
                    </div>
                </section>

                <!-- TAB: TEACHER PHOTO GALLERY -->
                <section id="tab-teacher-gallery" class="hidden space-y-6">
                    <div class="bg-white p-6 rounded-2xl shadow border border-slate-100">
                        <h2 class="text-xl font-bold text-slate-900">School Photo Gallery &amp; Class Activities</h2>
                        <p class="text-xs text-slate-500 mb-4">View and download school event photos uploaded in JPG format directly to your device.</p>
                        <div id="teacher-gallery-grid" class="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                            <p class="text-slate-400 italic text-sm">No photos uploaded by administration yet.</p>
                        </div>
                    </div>
                </section>

                <!-- TAB: TEACHER ANNOUNCEMENTS VIEW -->
                <section id="tab-teacher-announcements" class="hidden space-y-6">
                    <div class="bg-white p-6 rounded-2xl shadow border border-slate-100 space-y-4">
                        <h2 class="text-xl font-bold text-slate-900">Official School Announcements &amp; Birthdays</h2>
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
                        <h2 class="text-xl font-bold text-slate-900">School Profile, Motto &amp; Branding Settings</h2>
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

                        <button type="button" onclick="saveSchoolProfile()" class="px-6 py-3 bg-blue-900 text-white font-bold rounded-xl hover:bg-blue-800">Save School Profile &amp; Branding</button>
                    </div>
                </section>
            </main>
        </div>
    </div>

    <script>
        const SUPABASE_URL = 'https://lhqacoxyfyklxjhabzfe.supabase.co';
        const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxocWFjb3h5ZnlrbHhqaGFiemZlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTI1MTA2NTksImV4cCI6MjEwODA4NjY1OX0.w7eqLoS5uKKCGpTxGunl2iD3oDEzRxPaUQ2EbhsGSDA';
        const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

        if (window.pdfjsLib) {
            window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
        }

        function toSafeNumber(val, fallback = 0) {
            if (val === null || val === undefined || val === '') return fallback;
            const n = Number(val);
            return Number.isFinite(n) ? n : fallback;
        }

        function getActiveStudents() {
            return (studentsData || []).filter(s => (s.active_status || 'active') !== 'inactive');
        }

        function escapeHtml(str) {
            const div = document.createElement('div');
            div.textContent = String(str ?? '');
            return div.innerHTML;
        }

        function getFallbackBadgeHtml(compact = false) {
            if (compact) {
                return `
                    <div class="w-full h-full bg-blue-950 text-amber-300 flex flex-col items-center justify-center text-center leading-none select-none">
                        <span class="text-[9px] font-black tracking-tight">WPS</span>
                        <span class="text-[6px] font-bold text-amber-100 mt-0.5">PREP</span>
                    </div>
                `;
            }
            return `
                <div class="w-full h-full bg-blue-950 flex flex-col items-center justify-center text-center p-1 select-none">
                    <span class="text-[8px] font-bold tracking-tighter uppercase text-amber-300">WESLEY PREP. SCH.</span>
                    <div class="w-7 h-7 my-0.5 rounded-full border border-amber-400 bg-amber-100 flex items-center justify-center text-[7px] font-black text-blue-950 shadow">WPS</div>
                    <span class="text-[7px] font-bold tracking-tight text-amber-200">ASSORKO-ESSAMAN</span>
                </div>
            `;
        }

        function handleBadgeError(imgEl, compact = false) {
            if (!imgEl || !imgEl.parentElement) return;
            if (imgEl.dataset.badgeFallbackApplied) return;
            imgEl.dataset.badgeFallbackApplied = '1';
            imgEl.style.display = 'none';
            const fallbackWrapper = document.createElement('div');
            fallbackWrapper.className = 'w-full h-full';
            fallbackWrapper.innerHTML = getFallbackBadgeHtml(compact);
            imgEl.parentElement.appendChild(fallbackWrapper);
        }

        function renderBadgeImgHtml(compact = false, extraClasses = '') {
            const safeCompact = compact ? 'true' : 'false';
            return `<img src="badge.jpg" alt="Wesley Prep School Badge" class="w-full h-full object-cover ${extraClasses}" onerror="handleBadgeError(this, ${safeCompact})">`;
        }

        let currentUser = null;
        let portalLocked = false;
        let globalAnnouncementText = "Welcome to Wesley Preparatory School. Please ensure all student records and SBA scores are updated promptly.";
        let globalAnnouncementImgUrl = "";
        let globalReopeningDate = localStorage.getItem('wps_global_reopening_date') || '04/05/2026';
        let activeLoginAnimation = localStorage.getItem('wps_active_animation') || 'None';

        const defaultFeeCategories = [
            { name: 'School Fees', amount: 250 },
            { name: 'Printing Fee', amount: 30 },
            { name: 'Sports Fee', amount: 10 },
            { name: 'PTA Dues', amount: 10 },
            { name: 'Admission Fee', amount: 100 },
            { name: 'Maintenance Fee', amount: 0 },
            { name: 'Exam Fee', amount: 0 },
            { name: 'Library Fee', amount: 0 },
            { name: 'ICT Fee', amount: 0 },
            { name: 'Furniture Fee', amount: 0 },
            { name: 'Transport Fee', amount: 0 },
            { name: 'Other', amount: 0 }
        ];

        let feeCategories = (() => {
            try {
                const saved = JSON.parse(localStorage.getItem('wps_fee_categories'));
                return Array.isArray(saved) && saved.length > 0 ? saved : JSON.parse(JSON.stringify(defaultFeeCategories));
            } catch (e) {
                return JSON.parse(JSON.stringify(defaultFeeCategories));
            }
        })();

        let billsData = [];
        let paymentsData = [];
        let headteacherClassItems = (() => {
            try {
                const saved = JSON.parse(localStorage.getItem('wps_ht_class_items'));
                return saved && typeof saved === 'object' ? saved : {};
            } catch (e) {
                return {};
            }
        })();

        const defaultClassesData = ['Nursery 1', 'Nursery 2', 'KG 1', 'KG 2', 'Basic 1', 'Basic 2', 'Basic 3', 'Basic 4', 'Basic 5', 'Basic 6', 'JHS 1'];
        let classesData = (() => {
            try {
                const saved = JSON.parse(localStorage.getItem('wps_classes_data'));
                return Array.isArray(saved) && saved.length > 0 ? saved : [...defaultClassesData];
            } catch (e) {
                return [...defaultClassesData];
            }
        })();

        let schoolProfile = (() => {
            try {
                const saved = JSON.parse(localStorage.getItem('wps_school_profile'));
                return saved && typeof saved === 'object' ? {
                    name: saved.name || "Wesley Preparatory School",
                    location: saved.location || "Assorko-Essaman",
                    motto: saved.motto || "Knowledge and Integrity"
                } : {
                    name: "Wesley Preparatory School",
                    location: "Assorko-Essaman",
                    motto: "Knowledge and Integrity"
                };
            } catch (e) {
                return {
                    name: "Wesley Preparatory School",
                    location: "Assorko-Essaman",
                    motto: "Knowledge and Integrity"
                };
            }
        })();

        let timetableText = localStorage.getItem('wps_timetable_text') || "Current Schedule: Morning Devotion (07:30 - 08:00) | Core Subjects & Practical Sessions (08:00 - 14:00).";

        let studentsData = [
            { id: 101, name: "Benaiah Mensah", class: "Basic 4", gender: "Male", subjectsData: {}, arrearsFee: 0, tuitionFee: 250, printingFee: 25, ptaFee: 5, otherFee: 20, attendanceMade: 65, attendanceTotal: 70, admission_date: "2025-09-01", admission_fee_paid: true, last_active_year: "2026", last_active_term: "Term 1", active_status: "active" },
            { id: 102, name: "Blessing Arthur", class: "Basic 4", gender: "Female", subjectsData: {}, arrearsFee: 0, tuitionFee: 250, printingFee: 25, ptaFee: 5, otherFee: 20, attendanceMade: 68, attendanceTotal: 70, admission_date: "2026-01-10", admission_fee_paid: false, last_active_year: "2026", last_active_term: "Term 1", active_status: "active" },
            { id: 103, name: "Ekua Kwansewaa", class: "Basic 5", gender: "Female", subjectsData: {}, arrearsFee: 0, tuitionFee: 250, printingFee: 25, ptaFee: 5, otherFee: 20, attendanceMade: 67, attendanceTotal: 70, admission_date: "2024-09-01", admission_fee_paid: true, last_active_year: "2026", last_active_term: "Term 1", active_status: "active" },
            { id: 104, name: "Kingsford Baidoo", class: "Basic 5", gender: "Male", subjectsData: {}, arrearsFee: 0, tuitionFee: 250, printingFee: 25, ptaFee: 5, otherFee: 20, attendanceMade: 64, attendanceTotal: 70, admission_date: "2024-09-01", admission_fee_paid: true, last_active_year: "2026", last_active_term: "Term 1", active_status: "active" },
            { id: 105, name: "Lordina Botchway", class: "Basic 6", gender: "Female", subjectsData: {}, arrearsFee: 0, tuitionFee: 250, printingFee: 25, ptaFee: 5, otherFee: 20, attendanceMade: 69, attendanceTotal: 70, admission_date: "2023-09-01", admission_fee_paid: true, last_active_year: "2026", last_active_term: "Term 1", active_status: "active" },
            { id: 106, name: "Harriet Opoku", class: "Basic 1", gender: "Female", subjectsData: {}, arrearsFee: 0, tuitionFee: 250, printingFee: 25, ptaFee: 5, otherFee: 20, attendanceMade: 66, attendanceTotal: 70, admission_date: "2026-01-10", admission_fee_paid: false, last_active_year: "2026", last_active_term: "Term 1", active_status: "active" },
            { id: 107, name: "Regina Quayson", class: "Basic 2", gender: "Female", subjectsData: {}, arrearsFee: 0, tuitionFee: 250, printingFee: 25, ptaFee: 5, otherFee: 20, attendanceMade: 65, attendanceTotal: 70, admission_date: "2025-09-01", admission_fee_paid: true, last_active_year: "2026", last_active_term: "Term 1", active_status: "active" },
            { id: 108, name: "Samuel Aduofue", class: "Basic 3", gender: "Male", subjectsData: {}, arrearsFee: 0, tuitionFee: 250, printingFee: 25, ptaFee: 5, otherFee: 20, attendanceMade: 68, attendanceTotal: 70, admission_date: "2025-09-01", admission_fee_paid: true, last_active_year: "2026", last_active_term: "Term 1", active_status: "active" }
        ];

        let teachersList = [
            { id: 1, name: "Prince Mensah", email: "pm309mensah@gmail.com", password: "teacher123", assignment: "Mathematics & Science (Basic 4, 5 & 6)", teacherClass: ["Basic 4", "Basic 5", "Basic 6"], teacherSubjects: ["MATHEMATICS", "SCIENCE"] },
            { id: 2, name: "Margaret Aidoo", email: "margaret@wps.com", password: "teacher123", assignment: "R.M.E & History (Basic 4, 5 & 6)", teacherClass: ["Basic 4", "Basic 5", "Basic 6"], teacherSubjects: ["R. M. E.", "HISTORY"] },
            { id: 3, name: "Priscilla Annan", email: "priscilla@wps.com", password: "teacher123", assignment: "Computing & Creative Arts (Basic 4, 5 & 6)", teacherClass: ["Basic 4", "Basic 5", "Basic 6"], teacherSubjects: ["COMPUTING", "CREATIVE ARTS"] },
            { id: 4, name: "Naa Loretta", email: "naa@wps.com", password: "teacher123", assignment: "Ghanaian Language & English Language (Basic 4, 5 & 6)", teacherClass: ["Basic 4", "Basic 5", "Basic 6"], teacherSubjects: ["GHANAIAN LANGUAGE", "ENGLISH LANGUAGE"] },
            { id: 5, name: "Charity Mensah", email: "charity@wps.com", password: "teacher123", assignment: "Basic 1 Class Teacher", teacherClass: ["Basic 1"], teacherSubjects: ["ENGLISH LANGUAGE", "MATHEMATICS", "SCIENCE", "R. M. E.", "CREATIVE ARTS", "HISTORY", "COMPUTING", "GHANAIAN LANGUAGE"] },
            { id: 6, name: "Idris Munierah", email: "idris@wps.com", password: "teacher123", assignment: "Basic 2 Class Teacher", teacherClass: ["Basic 2"], teacherSubjects: ["ENGLISH LANGUAGE", "MATHEMATICS", "SCIENCE", "R. M. E.", "CREATIVE ARTS", "HISTORY", "COMPUTING", "GHANAIAN LANGUAGE"] },
            { id: 7, name: "Elisha Quansah", email: "elisha@wps.com", password: "teacher123", assignment: "Basic 3 Class Teacher", teacherClass: ["Basic 3"], teacherSubjects: ["ENGLISH LANGUAGE", "MATHEMATICS", "SCIENCE", "R. M. E.", "CREATIVE ARTS", "HISTORY", "COMPUTING", "GHANAIAN LANGUAGE"] }
        ];

        let adminsList = [
            { id: 1, name: "Headmaster", email: "head@wps.com", password: "HeadJ8303" },
            { id: 2, name: "Prince Mensah", email: "pm309mensah@gmail.com", password: "admin123" }
        ];

        let galleryPhotos = [];
        let storedGeminiKey = "";
        let lmsDocuments = [];
        let activeThemeColor = 'navy';

        const nurserySubjects = [
            'PICTURE READING AND COLORING',
            'WRITING',
            'LITERACY',
            'NUMERACY',
            'PHONICS',
            'COLOR FUN'
        ];

        const kg1Subjects = [
            'LANGUAGE AND LITERACY',
            'MATHEMATICS',
            'O.W.O.P',
            'CREATIVE ARTS',
            'PHONICS'
        ];

        const kg2Subjects = [
            'LITERACY',
            'NUMERACY',
            'MATHEMATICS',
            'PHONICS',
            'PICTURE READING AND COLORING',
            'O.W.O.P',
            'CREATIVE ARTS'
        ];

        const primarySubjects = [
            'ENGLISH LANGUAGE',
            'MATHEMATICS',
            'SCIENCE',
            'R. M. E.',
            'CREATIVE ARTS',
            'HISTORY',
            'COMPUTING',
            'GHANAIAN LANGUAGE'
        ];

        const jhsSubjects = [
            'ENGLISH LANGUAGE',
            'MATHEMATICS',
            'INTEGRATED SCIENCE',
            'SOCIAL STUDIES',
            'R. M. E.',
            'CAREER TECHNOLOGY',
            'CREATIVE ARTS & DESIGN',
            'COMPUTING',
            'GHANAIAN LANGUAGE'
        ];

        const standardSubjects = Array.from(new Set([
            ...primarySubjects,
            ...jhsSubjects,
            ...nurserySubjects,
            ...kg1Subjects,
            ...kg2Subjects
        ]));

        function applyProfileToUI() {
            const nameEl = document.getElementById('profile-school-name');
            const locEl = document.getElementById('profile-school-location');
            const mottoEl = document.getElementById('profile-school-motto');
            if (nameEl) nameEl.value = schoolProfile.name;
            if (locEl) locEl.value = schoolProfile.location;
            if (mottoEl) mottoEl.value = schoolProfile.motto;

            const navName = document.getElementById('nav-school-name');
            const navInfo = document.getElementById('nav-school-info');
            const dashMotto = document.getElementById('dashboard-motto-display');
            const loginTitle = document.getElementById('login-school-title');
            const loginMotto = document.getElementById('login-school-motto');
            const sbaPrintSchool = document.getElementById('sba-print-school');
            const sbaPrintMotto = document.getElementById('sba-print-motto-line');

            if (navName) navName.innerText = schoolProfile.name;
            if (navInfo) navInfo.innerText = `${schoolProfile.location} • Default Tuition: GH₵ 250`;
            if (dashMotto) dashMotto.innerText = `${schoolProfile.name}, ${schoolProfile.location} — ${schoolProfile.motto}.`;
            if (loginTitle) loginTitle.innerText = schoolProfile.name;
            if (loginMotto) loginMotto.innerText = schoolProfile.motto;
            if (sbaPrintSchool) sbaPrintSchool.innerText = (schoolProfile.name || 'WESLEY PREPARATORY SCHOOL').toUpperCase();
            if (sbaPrintMotto) sbaPrintMotto.innerText = `${(schoolProfile.location || 'ASSORKO-ESSAMAN').toUpperCase()} • MOTTO: '${(schoolProfile.motto || 'KNOWLEDGE AND INTEGRITY').toUpperCase()}'`;

            const ttDisplay = document.getElementById('timetable-display');
            if (ttDisplay) ttDisplay.innerText = timetableText;
        }

        function getSubjectsForClass(className) {
            const c = (className || '').trim().toLowerCase();
            if (c.includes('nursery')) return nurserySubjects;
            if (c === 'kg 1' || c === 'kg1' || c.includes('kindergarten 1')) return kg1Subjects;
            if (c === 'kg 2' || c === 'kg2' || c.includes('kindergarten 2')) return kg2Subjects;
            if (c.startsWith('jhs')) return jhsSubjects;
            return primarySubjects;
        }

        function getSubjectRemark(totalScore, gradeText = '') {
            const score = parseFloat(totalScore);
            if (!isNaN(score)) {
                if (score >= 80) return 'EXCELLENT';
                if (score >= 70) return 'VERY GOOD';
                if (score >= 60) return 'GOOD';
                if (score >= 50) return 'CREDIT';
                if (score >= 40) return 'PASS';
                return 'FAIL';
            }
            const upperGrade = String(gradeText).toUpperCase();
            if (/\bA\b|\(A\)/.test(upperGrade)) return 'EXCELLENT';
            if (/\bB\b|\(B\)/.test(upperGrade)) return 'VERY GOOD';
            if (/\bC\b|\(C\)/.test(upperGrade)) return 'GOOD';
            if (/\bD\b|\(D\)/.test(upperGrade)) return 'CREDIT';
            if (/\bE\b|\(E\)/.test(upperGrade)) return 'PASS';
            return 'FAIL';
        }

        function computeConductFromPerformance(student, yearStr, termStr, subjectsList = []) {
            if (!student || !Array.isArray(subjectsList) || subjectsList.length === 0) {
                return student?.conduct || 'Satisfactory & Respectful';
            }

            const termBucket = student.subjectsData?.[yearStr]?.[termStr];
            if (!termBucket || typeof termBucket !== 'object') {
                return student?.conduct || 'Satisfactory & Respectful';
            }

            let sumTotals = 0;
            let countSubjects = 0;

            subjectsList.forEach(subName => {
                const sub = termBucket[subName];
                if (!sub) return;

                const totalSba100 =
                    toSafeNumber(sub.indTest1, 0) +
                    toSafeNumber(sub.groupTest, 0) +
                    toSafeNumber(sub.indTest2, 0) +
                    toSafeNumber(sub.homework, 0);
                const sba50 = totalSba100 * 0.5;
                const exam50 = toSafeNumber(sub.exam, 0) * 0.5;
                const overall = sba50 + exam50;

                if (!isNaN(overall) && (totalSba100 > 0 || toSafeNumber(sub.exam, 0) > 0)) {
                    sumTotals += overall;
                    countSubjects += 1;
                }
            });

            if (countSubjects === 0) {
                return student?.conduct || 'Satisfactory & Respectful';
            }

            const avgScore = sumTotals / countSubjects;

            if (avgScore >= 80) return 'Exemplary & Conscientious';
            if (avgScore >= 70) return 'Very Good & Courteous';
            if (avgScore >= 60) return 'Good & Disciplined';
            if (avgScore >= 50) return 'Satisfactory & Respectful';
            return 'Needs Guidance & Encouragement';
        }

        /* =========================================================================
           HOLIDAY & SEASONAL LOGIN ANIMATIONS (PURE CSS)
        ========================================================================= */
        function renderAnimationMarkup(theme) {
            const t = (theme || 'None').trim();
            if (!t || t === 'None') return '';

            if (t === 'Christmas') {
                const flakes = Array.from({ length: 28 }, (_, i) => {
                    const left = (i * 3.6) % 100;
                    const dur = 5 + (i % 6);
                    const delay = (i * 0.35) % 5;
                    const size = 12 + (i % 14);
                    const sym = i % 3 === 0 ? '❄' : (i % 3 === 1 ? '❅' : '❆');
                    return `<span class="anim-particle text-white/90" style="left:${left}%;font-size:${size}px;animation-duration:${dur}s;animation-delay:${delay}s;">${sym}</span>`;
                }).join('');

                const colors = ['#ef4444', '#fbbf24', '#22c55e', '#38bdf8', '#f472b6'];
                const lights = Array.from({ length: 24 }, (_, i) => {
                    const color = colors[i % colors.length];
                    return `<span class="twinkle-bulb" style="background:${color};color:${color};animation-delay:${(i * 0.15).toFixed(2)}s;"></span>`;
                }).join('');

                return `
                    <div class="absolute top-0 left-0 right-0 flex justify-around items-center py-2 px-4 bg-gradient-to-b from-red-950/60 to-transparent">${lights}</div>
                    <div class="absolute top-10 left-1/2 -translate-x-1/2 px-6 py-2 rounded-full bg-gradient-to-r from-red-700 via-emerald-800 to-red-700 border-2 border-amber-300 shadow-xl text-amber-200 font-black text-sm tracking-widest uppercase">
                        🎄 Merry Christmas &amp; Happy Holidays! 🎄
                    </div>
                    <div class="hidden sm:flex flex-col items-center absolute bottom-6 left-8 select-none">
                        <div class="text-5xl leading-none">⭐</div>
                        <div class="text-7xl leading-none -mt-2">🎄</div>
                        <div class="text-2xl leading-none -mt-1">🎁🎁</div>
                    </div>
                    <div class="hidden sm:flex flex-col items-center absolute bottom-6 right-8 select-none">
                        <div class="text-5xl leading-none">⭐</div>
                        <div class="text-7xl leading-none -mt-2">🎄</div>
                        <div class="text-2xl leading-none -mt-1">🎁🎁</div>
                    </div>
                    ${flakes}
                `;
            }

            if (t === 'Easter') {
                const items = ['🥚', '🐰', '🐣', '🌷', '🐇', '🌸'];
                return Array.from({ length: 22 }, (_, i) => {
                    const left = (i * 4.5) % 98;
                    const dur = 6 + (i % 5);
                    const delay = (i * 0.4) % 5;
                    const icon = items[i % items.length];
                    return `<span class="anim-particle text-2xl" style="left:${left}%;animation-duration:${dur}s;animation-delay:${delay}s;">${icon}</span>`;
                }).join('') + `
                    <div class="absolute top-6 left-1/2 -translate-x-1/2 px-5 py-1.5 rounded-full bg-purple-900/85 border border-amber-300 text-amber-200 font-bold text-xs uppercase tracking-wider">
                        🐣 Happy Easter Celebration 🐰
                    </div>
                `;
            }

            if (t === 'New Year') {
                const bursts = [
                    { top: '14%', left: '14%', delay: '0s' },
                    { top: '20%', left: '82%', delay: '0.6s' },
                    { top: '68%', left: '16%', delay: '1.1s' },
                    { top: '72%', left: '84%', delay: '1.6s' },
                    { top: '12%', left: '50%', delay: '0.9s' }
                ];
                return bursts.map(b => `<div class="firework-burst" style="top:${b.top};left:${b.left};animation-delay:${b.delay};"></div>`).join('') + `
                    <div class="absolute top-6 left-1/2 -translate-x-1/2 px-6 py-2 rounded-full bg-gradient-to-r from-amber-500 via-yellow-300 to-amber-500 text-slate-950 font-black text-xs uppercase tracking-widest shadow-lg">
                        🎆 Happy New Year — Prosperous Academic Term! 🎆
                    </div>
                `;
            }

            if (t === 'Independence Day') {
                const flags = ['🇬🇭', '⭐', '❤️', '💛', '💚'];
                return Array.from({ length: 22 }, (_, i) => {
                    const left = (i * 4.6) % 98;
                    const dur = 5.5 + (i % 5);
                    const delay = (i * 0.35) % 4;
                    const icon = flags[i % flags.length];
                    return `<span class="anim-particle text-2xl" style="left:${left}%;animation-duration:${dur}s;animation-delay:${delay}s;">${icon}</span>`;
                }).join('') + `
                    <div class="absolute top-6 left-1/2 -translate-x-1/2 px-6 py-2 rounded-full bg-gradient-to-r from-red-700 via-amber-400 to-emerald-700 text-slate-950 font-black text-xs uppercase tracking-widest shadow-lg border border-white">
                        🇬🇭 Happy Ghana Independence Day (6th March) 🇬🇭
                    </div>
                `;
            }

            if (t === 'Educational/Study' || t === 'Educational') {
                const studyIcons = ['📚', '✏️', '🎓', '📐', '🔬', '🌍', '💡'];
                return Array.from({ length: 18 }, (_, i) => {
                    const left = 5 + ((i * 5.2) % 90);
                    const top = 8 + ((i * 11) % 82);
                    const delay = (i * 0.3) % 3;
                    const icon = studyIcons[i % studyIcons.length];
                    return `<span class="float-sway text-2xl opacity-75" style="left:${left}%;top:${top}%;animation-delay:${delay}s;">${icon}</span>`;
                }).join('') + `
                    <div class="absolute top-6 left-1/2 -translate-x-1/2 px-5 py-1.5 rounded-full bg-blue-950/90 border border-amber-400 text-amber-300 font-bold text-xs uppercase tracking-wider">
                        🎓 Excellence Through Knowledge &amp; Integrity 📚
                    </div>
                `;
            }

            return '';
        }

        function applyLoginAnimation(theme) {
            activeLoginAnimation = theme || 'None';
            const layer = document.getElementById('login-animation-layer');
            if (layer) {
                layer.innerHTML = renderAnimationMarkup(activeLoginAnimation);
            }
            const sel = document.getElementById('holiday-theme-select');
            if (sel) sel.value = activeLoginAnimation;
            const badge = document.getElementById('holiday-active-status-badge');
            if (badge) badge.innerText = `Active Cloud Theme: ${activeLoginAnimation}`;
        }

        function renderHolidayTab() {
            const sel = document.getElementById('holiday-theme-select');
            if (sel) sel.value = activeLoginAnimation || 'None';
            const badge = document.getElementById('holiday-active-status-badge');
            if (badge) badge.innerText = `Active Cloud Theme: ${activeLoginAnimation || 'None'}`;
            previewHolidayAnimation();
        }

        function previewHolidayAnimation() {
            const sel = document.getElementById('holiday-theme-select');
            const theme = sel ? sel.value : 'None';
            const previewLayer = document.getElementById('holiday-preview-layer');
            if (previewLayer) {
                previewLayer.innerHTML = renderAnimationMarkup(theme);
            }
        }

        async function saveActiveAnimation() {
            const sel = document.getElementById('holiday-theme-select');
            const chosen = sel ? sel.value : 'None';
            activeLoginAnimation = chosen;
            localStorage.setItem('wps_active_animation', chosen);
            applyLoginAnimation(chosen);
            await saveCloudSettings();
            alert(`Login screen animation theme "${chosen}" has been saved to Supabase and activated for everyone logging in!`);
        }

        /* =========================================================================
           ADMIN BILLING SYSTEM (BILL EVERY STUDENT, CLASS, SINGLE, CUSTOM, IMPORT)
        ========================================================================= */
        async function fetchBillsAndPayments() {
            try {
                const { data: bData, error: bErr } = await supabaseClient
                    .from('bills')
                    .select('*')
                    .order('id', { ascending: false });
                if (!bErr && Array.isArray(bData)) {
                    billsData = bData;
                }
            } catch (e) {
                console.log('Bills fetch note:', e);
            }

            try {
                const { data: pData, error: pErr } = await supabaseClient
                    .from('payments')
                    .select('*')
                    .order('id', { ascending: false });
                if (!pErr && Array.isArray(pData)) {
                    paymentsData = pData;
                }
            } catch (e) {
                console.log('Payments fetch note:', e);
            }
        }

        function getStudentBills(studentId, yearStr, termStr) {
            if (!Array.isArray(billsData)) return [];
            const targetYear = String(yearStr || '').trim();
            const targetTerm = String(termStr || '').trim().toLowerCase();

            return billsData.filter(b => {
                if (String(b.student_id) !== String(studentId)) return false;

                const billYear = String(b.year || b.academic_year || '').trim();
                const billTerm = String(b.term || b.academic_term || '').trim().toLowerCase();

                const yearMatch = !targetYear || !billYear || billYear === targetYear;
                const termMatch = !targetTerm || !billTerm || billTerm === targetTerm;

                return yearMatch && termMatch;
            });
        }

        function computeBillTotals(student, yearStr, termStr) {
            const fallbackArrears = toSafeNumber(student.arrearsFee, 0);
            const fallbackTuition = toSafeNumber(student.tuitionFee, 250);
            const fallbackPrinting = toSafeNumber(student.printingFee, 25);
            const fallbackPta = toSafeNumber(student.ptaFee, 5);
            const fallbackOther = toSafeNumber(student.otherFee, 20);
            const fallbackTotal = fallbackArrears + fallbackTuition + fallbackPrinting + fallbackPta + fallbackOther;

            const matchingBills = getStudentBills(student.id, yearStr, termStr);

            if (!matchingBills.length) {
                return {
                    hasBills: false,
                    bills: [],
                    arrears: fallbackArrears,
                    tuition: fallbackTuition,
                    printing: fallbackPrinting,
                    pta: fallbackPta,
                    other: fallbackOther,
                    totalBill: fallbackTotal,
                    totalPaid: 0,
                    balance: fallbackTotal
                };
            }

            let arrears = 0, tuition = 0, printing = 0, pta = 0, other = 0;
            let totalBill = 0, totalPaid = 0;

            matchingBills.forEach(b => {
                const amt = toSafeNumber(b.amount, 0);
                const paid = toSafeNumber(b.amount_paid, 0);
                totalBill += amt;
                totalPaid += paid;

                const cat = String(b.category || b.fee_type || '').toLowerCase();
                if (cat.includes('arrear') || cat.includes('balance')) {
                    arrears += amt;
                } else if (cat.includes('tuition') || cat.includes('school fee')) {
                    tuition += amt;
                } else if (cat.includes('print') || cat.includes('exam') || cat.includes('stationery')) {
                    printing += amt;
                } else if (cat.includes('pta')) {
                    pta += amt;
                } else {
                    other += amt;
                }
            });

            const balance = Math.max(0, totalBill - totalPaid);

            return {
                hasBills: true,
                bills: matchingBills,
                arrears,
                tuition,
                printing,
                pta,
                other,
                totalBill,
                totalPaid,
                balance
            };
        }

        function termToIndex(yearStr, termStr) {
            const y = parseInt(String(yearStr || '2026').replace(/\D/g, ''), 10) || 2026;
            const tLower = String(termStr || 'Term 1').toLowerCase();
            let tNum = 1;
            if (tLower.includes('2')) tNum = 2;
            else if (tLower.includes('3')) tNum = 3;
            return (y * 3) + tNum;
        }

        function requiresAdmissionFee(student, targetYear, targetTerm) {
            if (!student) return { required: false, reason: '' };
            if (student.admission_fee_paid === false) {
                return {
                    required: true,
                    reason: 'New / Unpaid Admission Fee (admission_fee_paid is false) — Admission Fee automatically included.'
                };
            }
            if ((student.active_status || 'active').toLowerCase() === 'inactive' && student.last_active_year) {
                const lastIdx = termToIndex(student.last_active_year, student.last_active_term || 'Term 1');
                const currIdx = termToIndex(targetYear, targetTerm);
                const gapTerms = currIdx - lastIdx;
                if (gapTerms > 3) {
                    return {
                        required: true,
                        reason: `Returning inactive student after >1 full academic year (last active: ${student.last_active_year} ${student.last_active_term}) — New Admission Fee required.`
                    };
                }
            }
            return { required: false, reason: '' };
        }

        function renderFeeCategories() {
            const grid = document.getElementById('billing-fee-categories-grid');
            if (!grid) return;
            grid.innerHTML = feeCategories.map((cat, idx) => `
                <div class="bg-white p-3 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-1.5">
                    <label class="text-xs font-bold text-slate-800">${escapeHtml(cat.name)}</label>
                    <div class="flex items-center gap-1">
                        <span class="text-xs font-bold text-slate-500">GH₵</span>
                        <input type="number" step="0.01" value="${toSafeNumber(cat.amount, 0).toFixed(2)}" onchange="updateFeeCategoryAmount(${idx}, this.value)" class="w-full p-1.5 border rounded-lg text-xs font-black text-blue-950 bg-slate-50">
                    </div>
                </div>
            `).join('');

            const singleChecks = document.getElementById('bill-single-categories-checks');
            const classChecks = document.getElementById('bill-class-categories-checks');
            const buildCheckHtml = (prefix) => feeCategories.map((cat, idx) => `
                <label class="flex items-center justify-between p-1.5 rounded-lg hover:bg-slate-50 cursor-pointer border-b border-slate-100 last:border-0">
                    <span class="flex items-center gap-2 font-semibold text-slate-800">
                        <input type="checkbox" id="${prefix}-cat-${idx}" value="${escapeHtml(cat.name)}" data-amount="${toSafeNumber(cat.amount, 0)}" ${cat.name === 'School Fees' ? 'checked' : ''} class="rounded text-blue-900">
                        <span>${escapeHtml(cat.name)}</span>
                    </span>
                    <span class="font-bold text-blue-900">GH₵ ${toSafeNumber(cat.amount, 0).toFixed(2)}</span>
                </label>
            `).join('');

            if (singleChecks) singleChecks.innerHTML = buildCheckHtml('single');
            if (classChecks) classChecks.innerHTML = buildCheckHtml('class');
        }

        function updateFeeCategoryAmount(index, val) {
            if (!feeCategories[index]) return;
            feeCategories[index].amount = toSafeNumber(val, 0);
            localStorage.setItem('wps_fee_categories', JSON.stringify(feeCategories));
            renderFeeCategories();
            onSingleBillStudentChange();
        }

        async function saveFeeCategories() {
            localStorage.setItem('wps_fee_categories', JSON.stringify(feeCategories));
            await saveCloudSettings();
            alert('Fee categories and rates saved to Supabase school_settings!');
        }

        function onSingleBillStudentChange() {
            const studentId = document.getElementById('bill-single-student-select')?.value;
            const year = document.getElementById('bill-single-year')?.value || '2026';
            const term = document.getElementById('bill-single-term')?.value || 'Term 1';
            const alertBox = document.getElementById('single-student-admission-alert');
            const student = studentsData.find(s => String(s.id) === String(studentId));

            const admIdx = feeCategories.findIndex(c => c.name.toLowerCase() === 'admission fee');
            const admCheck = admIdx >= 0 ? document.getElementById(`single-cat-${admIdx}`) : null;

            const checkResult = requiresAdmissionFee(student, year, term);
            if (checkResult.required) {
                if (admCheck) admCheck.checked = true;
                if (alertBox) {
                    alertBox.innerText = checkResult.reason;
                    alertBox.classList.remove('hidden');
                }
            } else {
                if (admCheck) admCheck.checked = false;
                if (alertBox) alertBox.classList.add('hidden');
            }
        }

        function renderBillingTab() {
            renderFeeCategories();

            const singleSel = document.getElementById('bill-single-student-select');
            const customSel = document.getElementById('bill-custom-students-select');
            const viewSel = document.getElementById('view-student-bill-select');
            const classSel = document.getElementById('bill-class-select');
            const payBillSel = document.getElementById('payment-bill-select');

            const activeList = getActiveStudents();
            const activeOptions = activeList.map(s => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.name)} (${escapeHtml(s.class)})</option>`).join('');
            const allOptions = studentsData.map(s => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.name)} (${escapeHtml(s.class)})${(s.active_status || 'active') === 'inactive' ? ' [INACTIVE]' : ''}</option>`).join('');

            if (singleSel) {
                const prev = singleSel.value;
                singleSel.innerHTML = activeOptions;
                if (prev) singleSel.value = prev;
            }
            if (customSel) {
                customSel.innerHTML = activeOptions;
            }
            if (viewSel) {
                const prev = viewSel.value;
                viewSel.innerHTML = allOptions;
                if (prev) viewSel.value = prev;
            }
            if (classSel) {
                const prev = classSel.value;
                classSel.innerHTML = classesData.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
                if (prev) classSel.value = prev;
            }

            if (payBillSel) {
                const openBills = billsData.filter(b => (toSafeNumber(b.amount, 0) - toSafeNumber(b.amount_paid, 0)) > 0);
                if (openBills.length === 0) {
                    payBillSel.innerHTML = `<option value="">All bills are paid or no bills created yet</option>`;
                } else {
                    payBillSel.innerHTML = openBills.map(b => {
                        const bal = (toSafeNumber(b.amount, 0) - toSafeNumber(b.amount_paid, 0)).toFixed(2);
                        return `<option value="${escapeHtml(b.id)}">${escapeHtml(b.student_name)} (${escapeHtml(b.class)}) — ${escapeHtml(b.category)} [${escapeHtml(b.year)} ${escapeHtml(b.term)}] | Bal: GH₵ ${bal}</option>`;
                    }).join('');
                }
            }

            onSingleBillStudentChange();
            renderStudentBill();
        }

        async function createBillForStudent() {
            const studentId = document.getElementById('bill-single-student-select')?.value;
            const year = document.getElementById('bill-single-year')?.value.trim() || '2026';
            const term = document.getElementById('bill-single-term')?.value || 'Term 1';
            const student = studentsData.find(s => String(s.id) === String(studentId));

            if (!student) {
                alert('Please select a valid student.');
                return;
            }

            const selectedCats = [];
            feeCategories.forEach((cat, idx) => {
                const cb = document.getElementById(`single-cat-${idx}`);
                if (cb && cb.checked) {
                    selectedCats.push({ name: cat.name, amount: toSafeNumber(cat.amount, 0) });
                }
            });

            const admCheck = requiresAdmissionFee(student, year, term);
            if (admCheck.required && !selectedCats.some(c => c.name.toLowerCase() === 'admission fee')) {
                const admCat = feeCategories.find(c => c.name.toLowerCase() === 'admission fee') || { name: 'Admission Fee', amount: 100 };
                selectedCats.push({ name: admCat.name, amount: toSafeNumber(admCat.amount, 100) });
            }

            if (selectedCats.length === 0) {
                alert('Please select at least one fee category.');
                return;
            }

            const rowsToInsert = selectedCats.map(cat => ({
                student_id: Number(student.id) || student.id,
                student_name: student.name,
                class: student.class,
                year: year,
                term: term,
                category: cat.name,
                amount: cat.amount,
                amount_paid: 0,
                status: cat.amount === 0 ? 'paid' : 'unpaid',
                notes: admCheck.required && cat.name.toLowerCase() === 'admission fee' ? admCheck.reason : ''
            }));

            try {
                const { data, error } = await supabaseClient.from('bills').insert(rowsToInsert).select();
                if (error) {
                    alert('Error creating bill in Supabase: ' + error.message);
                    return;
                }
                if (Array.isArray(data)) {
                    billsData = [...data, ...billsData];
                }
                if (admCheck.required) {
                    student.admission_fee_paid = true;
                    student.active_status = 'active';
                    const parsedId = !isNaN(student.id) ? Number(student.id) : student.id;
                    await supabaseClient.from('students').update({ admission_fee_paid: true, active_status: 'active' }).eq('id', parsedId);
                }
                renderBillingTab();
                renderHistoryView();
                alert(`Successfully created ${rowsToInsert.length} bill item(s) for ${student.name}!`);
            } catch (err) {
                alert('Exception creating bill: ' + err.message);
            }
        }

        async function insertStudentGroupBills(targetStudents, year, term, baseCats, scopeLabel) {
            const rowsToInsert = [];
            const admCat = feeCategories.find(c => c.name.toLowerCase() === 'admission fee') || { name: 'Admission Fee', amount: 100 };

            targetStudents.forEach(student => {
                const studentCats = [...baseCats];
                const admCheck = requiresAdmissionFee(student, year, term);
                if (admCheck.required && !studentCats.some(c => c.name.toLowerCase() === 'admission fee')) {
                    studentCats.push({ name: admCat.name, amount: toSafeNumber(admCat.amount, 100) });
                }

                studentCats.forEach(cat => {
                    rowsToInsert.push({
                        student_id: Number(student.id) || student.id,
                        student_name: student.name,
                        class: student.class,
                        year: year,
                        term: term,
                        category: cat.name,
                        amount: cat.amount,
                        amount_paid: 0,
                        status: cat.amount === 0 ? 'paid' : 'unpaid',
                        notes: admCheck.required && cat.name.toLowerCase() === 'admission fee' ? admCheck.reason : ''
                    });
                });
            });

            const { data, error } = await supabaseClient.from('bills').insert(rowsToInsert).select();
            if (error) {
                alert('Error creating bills: ' + error.message);
                return;
            }
            if (Array.isArray(data)) {
                billsData = [...data, ...billsData];
            }
            renderBillingTab();
            renderHistoryView();
            alert(`Successfully billed ${targetStudents.length} student(s) in ${scopeLabel} (${rowsToInsert.length} total bill entries)!`);
        }

        async function createBillForClass() {
            const className = document.getElementById('bill-class-select')?.value;
            const year = document.getElementById('bill-class-year')?.value.trim() || '2026';
            const term = document.getElementById('bill-class-term')?.value || 'Term 1';
            const classStudents = getActiveStudents().filter(s => s.class === className);

            if (classStudents.length === 0) {
                alert(`No active students found in ${className}.`);
                return;
            }

            const baseCats = [];
            feeCategories.forEach((cat, idx) => {
                const cb = document.getElementById(`class-cat-${idx}`);
                if (cb && cb.checked) {
                    baseCats.push({ name: cat.name, amount: toSafeNumber(cat.amount, 0) });
                }
            });

            if (baseCats.length === 0) {
                alert('Please check at least one fee category to bill the class.');
                return;
            }

            try {
                await insertStudentGroupBills(classStudents, year, term, baseCats, className);
            } catch (err) {
                alert('Exception billing class: ' + err.message);
            }
        }

        async function createBillForEveryStudent() {
            const year = document.getElementById('bill-class-year')?.value.trim() || '2026';
            const term = document.getElementById('bill-class-term')?.value || 'Term 1';
            const allActiveStudents = getActiveStudents();

            if (allActiveStudents.length === 0) {
                alert('No active students found in the school.');
                return;
            }

            const baseCats = [];
            feeCategories.forEach((cat, idx) => {
                const cb = document.getElementById(`class-cat-${idx}`);
                if (cb && cb.checked) {
                    baseCats.push({ name: cat.name, amount: toSafeNumber(cat.amount, 0) });
                }
            });

            if (baseCats.length === 0) {
                alert('Please check at least one fee category to bill every student.');
                return;
            }

            const catSummary = baseCats.map(c => `${c.name} (GH₵ ${c.amount.toFixed(2)})`).join(', ');
            if (!confirm(`Bill EVERY active student (${allActiveStudents.length} students across all classes) for ${term}, ${year} using: ${catSummary}?`)) {
                return;
            }

            try {
                await insertStudentGroupBills(allActiveStudents, year, term, baseCats, 'Every Active Student (Whole School)');
            } catch (err) {
                alert('Exception billing every student: ' + err.message);
            }
        }

        async function createCustomBill() {
            const selectEl = document.getElementById('bill-custom-students-select');
            const selectedIds = Array.from(selectEl?.selectedOptions || []).map(o => o.value);
            const year = document.getElementById('bill-custom-year')?.value.trim() || '2026';
            const term = document.getElementById('bill-custom-term')?.value || 'Term 1';
            const category = document.getElementById('bill-custom-category')?.value.trim();
            const amount = toSafeNumber(document.getElementById('bill-custom-amount')?.value, 0);

            if (selectedIds.length === 0) {
                alert('Please select at least one student.');
                return;
            }
            if (!category || amount <= 0) {
                alert('Please enter a valid custom category name and positive amount.');
                return;
            }

            const rowsToInsert = selectedIds.map(id => {
                const s = studentsData.find(st => String(st.id) === String(id));
                return {
                    student_id: Number(s?.id) || s?.id,
                    student_name: s?.name || 'Student',
                    class: s?.class || '',
                    year: year,
                    term: term,
                    category: category,
                    amount: amount,
                    amount_paid: 0,
                    status: 'unpaid',
                    notes: 'Custom bill'
                };
            });

            try {
                const { data, error } = await supabaseClient.from('bills').insert(rowsToInsert).select();
                if (error) {
                    alert('Error creating custom bill: ' + error.message);
                    return;
                }
                if (Array.isArray(data)) {
                    billsData = [...data, ...billsData];
                }
                document.getElementById('bill-custom-category').value = '';
                document.getElementById('bill-custom-amount').value = '';
                renderBillingTab();
                renderHistoryView();
                alert(`Custom bill "${category}" (GH₵ ${amount.toFixed(2)}) created for ${rowsToInsert.length} student(s)!`);
            } catch (err) {
                alert('Exception creating custom bill: ' + err.message);
            }
        }

        async function recordPayment() {
            const billId = document.getElementById('payment-bill-select')?.value;
            const payAmount = toSafeNumber(document.getElementById('payment-amount-input')?.value, 0);
            const method = document.getElementById('payment-method-select')?.value || 'cash';
            const notes = document.getElementById('payment-notes-input')?.value.trim() || '';

            if (!billId) {
                alert('Please select a bill item to pay.');
                return;
            }
            if (payAmount <= 0) {
                alert('Please enter a valid payment amount greater than 0.');
                return;
            }

            const bill = billsData.find(b => String(b.id) === String(billId));
            if (!bill) {
                alert('Selected bill not found.');
                return;
            }

            const totalAmount = toSafeNumber(bill.amount, 0);
            const currentPaid = toSafeNumber(bill.amount_paid, 0);
            const newPaid = Math.min(totalAmount, currentPaid + payAmount);
            const newStatus = newPaid >= totalAmount ? 'paid' : (newPaid > 0 ? 'partial' : 'unpaid');
            const nowIso = new Date().toISOString();

            try {
                const { error: payErr } = await supabaseClient.from('payments').insert([{
                    bill_id: Number(bill.id) || bill.id,
                    student_id: Number(bill.student_id) || bill.student_id,
                    amount: payAmount,
                    date_paid: nowIso,
                    method: method,
                    notes: notes
                }]);
                if (payErr) {
                    alert('Error recording payment: ' + payErr.message);
                    return;
                }

                const { error: billErr } = await supabaseClient.from('bills').update({
                    amount_paid: newPaid,
                    status: newStatus,
                    date_paid: nowIso
                }).eq('id', Number(bill.id) || bill.id);

                if (billErr) {
                    alert('Error updating bill balance: ' + billErr.message);
                    return;
                }

                bill.amount_paid = newPaid;
                bill.status = newStatus;
                bill.date_paid = nowIso;

                if (bill.category.toLowerCase() === 'admission fee' && newStatus === 'paid') {
                    const st = studentsData.find(s => String(s.id) === String(bill.student_id));
                    if (st) {
                        st.admission_fee_paid = true;
                        await supabaseClient.from('students').update({ admission_fee_paid: true }).eq('id', Number(st.id) || st.id);
                    }
                }

                document.getElementById('payment-amount-input').value = '';
                document.getElementById('payment-notes-input').value = '';
                renderBillingTab();
                renderHistoryView();
                alert(`Payment of GH₵ ${payAmount.toFixed(2)} recorded for ${bill.student_name} (${bill.category}). New Status: ${newStatus.toUpperCase()}.`);
            } catch (err) {
                alert('Exception recording payment: ' + err.message);
            }
        }

        function computeStudentBalance(studentId, yearFilter = null, termFilter = null) {
            let matchingBills = billsData.filter(b => String(b.student_id) === String(studentId));
            if (yearFilter) {
                matchingBills = matchingBills.filter(b => String(b.year || '').trim() === String(yearFilter).trim());
            }
            if (termFilter) {
                matchingBills = matchingBills.filter(b => String(b.term || '').trim() === String(termFilter).trim());
            }

            const totalBilled = matchingBills.reduce((acc, b) => acc + toSafeNumber(b.amount, 0), 0);
            const totalPaid = matchingBills.reduce((acc, b) => acc + toSafeNumber(b.amount_paid, 0), 0);
            const balance = Math.max(0, totalBilled - totalPaid);
            const unpaidCategories = matchingBills
                .filter(b => (toSafeNumber(b.amount, 0) - toSafeNumber(b.amount_paid, 0)) > 0)
                .map(b => `${b.category} (Bal: GH₵ ${(toSafeNumber(b.amount, 0) - toSafeNumber(b.amount_paid, 0)).toFixed(2)})`);

            return {
                bills: matchingBills,
                totalBilled,
                totalPaid,
                balance,
                unpaidCategories
            };
        }

        function renderStudentBill() {
            const container = document.getElementById('student-bill-view-container');
            const studentId = document.getElementById('view-student-bill-select')?.value;
            if (!container) return;

            const student = studentsData.find(s => String(s.id) === String(studentId));
            if (!student) {
                container.innerHTML = `<p class="text-xs text-slate-400 italic">Select a student above to view their billing statement.</p>`;
                return;
            }

            const summary = computeStudentBalance(student.id);
            const photoHtml = student.photo
                ? `<img src="${escapeHtml(student.photo)}" alt="${escapeHtml(student.name)}" class="w-16 h-16 rounded-full object-cover border-2 border-blue-900 shadow">`
                : `<div class="w-16 h-16 rounded-full bg-blue-100 text-blue-950 font-black text-lg flex items-center justify-center border-2 border-blue-900">${escapeHtml(student.name.charAt(0))}</div>`;

            const isInactive = (student.active_status || 'active').toLowerCase() === 'inactive';

            const rowsHtml = summary.bills.length === 0
                ? `<tr><td colspan="7" class="p-4 text-center text-slate-400 italic">No bills recorded for ${escapeHtml(student.name)} yet.</td></tr>`
                : summary.bills.map(b => {
                    const amt = toSafeNumber(b.amount, 0);
                    const paid = toSafeNumber(b.amount_paid, 0);
                    const bal = Math.max(0, amt - paid);
                    const statusBadge = b.status === 'paid'
                        ? `<span class="px-2 py-0.5 bg-emerald-100 text-emerald-900 font-bold rounded-full text-[10px]">PAID</span>`
                        : (b.status === 'partial'
                            ? `<span class="px-2 py-0.5 bg-amber-100 text-amber-900 font-bold rounded-full text-[10px]">PARTIAL</span>`
                            : `<span class="px-2 py-0.5 bg-red-100 text-red-900 font-bold rounded-full text-[10px]">UNPAID</span>`);
                    return `
                        <tr class="border-b">
                            <td class="p-2.5 font-semibold">${escapeHtml(b.year)} • ${escapeHtml(b.term)}</td>
                            <td class="p-2.5 font-bold text-slate-800">${escapeHtml(b.category)}</td>
                            <td class="p-2.5 text-right">GH₵ ${amt.toFixed(2)}</td>
                            <td class="p-2.5 text-right text-emerald-800 font-semibold">GH₵ ${paid.toFixed(2)}</td>
                            <td class="p-2.5 text-right text-red-800 font-bold">GH₵ ${bal.toFixed(2)}</td>
                            <td class="p-2.5 text-center">${statusBadge}</td>
                            <td class="p-2.5 text-xs text-slate-500">${escapeHtml(b.notes || '')}</td>
                        </tr>
                    `;
                }).join('');

            container.innerHTML = `
                <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-50 p-4 rounded-xl border">
                    <div class="flex items-center gap-4">
                        ${photoHtml}
                        <div>
                            <h4 class="font-black text-base text-blue-950">${escapeHtml(student.name)}</h4>
                            <p class="text-xs font-semibold text-slate-600">Class: <strong>${escapeHtml(student.class)}</strong> • Status:
                                <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${isInactive ? 'bg-red-100 text-red-900' : 'bg-emerald-100 text-emerald-900'}">
                                    ${isInactive ? `INACTIVE (Last: ${escapeHtml(student.last_active_year || '2026')} ${escapeHtml(student.last_active_term || 'Term 1')})` : 'ACTIVE'}
                                </span>
                            </p>
                            <p class="text-[11px] text-slate-500 mt-0.5">Admission Fee Paid: <strong>${student.admission_fee_paid ? 'Yes' : 'No (Pending)'}</strong></p>
                        </div>
                    </div>

                    <div class="flex flex-wrap gap-2 items-center">
                        ${!isInactive
                            ? `<button type="button" onclick="deactivateStudent('${escapeHtml(student.id)}')" class="px-3 py-2 bg-red-700 hover:bg-red-800 text-white text-xs font-bold rounded-xl">Mark Student Inactive</button>`
                            : `<button type="button" onclick="markStudentActive('${escapeHtml(student.id)}')" class="px-3 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-xl">Reactivate Student</button>`
                        }
                    </div>
                </div>

                <div class="grid grid-cols-3 gap-4 text-center">
                    <div class="p-3 bg-blue-50 rounded-xl border border-blue-200">
                        <span class="block text-[11px] font-bold text-slate-600 uppercase">Total Owed / Billed</span>
                        <strong class="text-lg font-black text-blue-950">GH₵ ${summary.totalBilled.toFixed(2)}</strong>
                    </div>
                    <div class="p-3 bg-emerald-50 rounded-xl border border-emerald-200">
                        <span class="block text-[11px] font-bold text-slate-600 uppercase">Total Paid</span>
                        <strong class="text-lg font-black text-emerald-900">GH₵ ${summary.totalPaid.toFixed(2)}</strong>
                    </div>
                    <div class="p-3 bg-amber-50 rounded-xl border border-amber-200">
                        <span class="block text-[11px] font-bold text-slate-600 uppercase">Remaining Balance</span>
                        <strong class="text-lg font-black text-red-800">GH₵ ${summary.balance.toFixed(2)}</strong>
                    </div>
                </div>

                <div class="overflow-x-auto">
                    <table class="w-full text-left border-collapse text-xs">
                        <thead class="bg-slate-100 uppercase font-bold text-slate-600">
                            <tr>
                                <th class="p-2.5">Year / Term</th>
                                <th class="p-2.5">Category</th>
                                <th class="p-2.5 text-right">Amount</th>
                                <th class="p-2.5 text-right">Paid</th>
                                <th class="p-2.5 text-right">Balance</th>
                                <th class="p-2.5 text-center">Status</th>
                                <th class="p-2.5">Notes</th>
                            </tr>
                        </thead>
                        <tbody>${rowsHtml}</tbody>
                    </table>
                </div>
            `;
        }

        function renderAll() {
            renderCharts();
            renderGradingTable();
            renderPerformanceTab();
            populateStrengthsDropdown();
            renderHistoryView();
            renderAttendanceRegister();
            renderEditStudentsTable();
            renderBillingTab();
        }

        async function deactivateStudent(studentId) {
            if (!studentId) { alert('No student selected.'); return; }
            const student = studentsData.find(s => String(s.id) === String(studentId));
            if (!student) { alert('Student not found.'); return; }
            if (!confirm(`Mark "${student.name}" as inactive? Their scores and report card history will be preserved.`)) return;

            try {
                const parsedId = !isNaN(student.id) ? Number(student.id) : studentId;
                const { error } = await supabaseClient.from('students')
                    .update({ active_status: 'inactive' })
                    .eq('id', parsedId);
                if (error) throw error;
                student.active_status = 'inactive';
                await fetchStudentsFromCloud();
                renderAll();
                alert(`"${student.name}" has been marked inactive. Historical data preserved.`);
            } catch (err) {
                alert('Error deactivating student: ' + (err.message || err));
            }
        }

        const markStudentInactive = deactivateStudent;

        async function markStudentActive(studentId) {
            const student = studentsData.find(s => String(s.id) === String(studentId));
            if (!student) return;

            student.active_status = 'active';
            try {
                const parsedId = !isNaN(student.id) ? Number(student.id) : student.id;
                const { error } = await supabaseClient.from('students').update({
                    active_status: 'active'
                }).eq('id', parsedId);
                if (error) throw error;
            } catch (e) {
                alert('Error reactivating student: ' + (e.message || e));
                return;
            }

            renderAll();
            alert(`${student.name} has been marked ACTIVE again.`);
        }

        async function discardStudent(studentId) {
            if (!studentId) { alert('No student selected.'); return; }
            const student = studentsData.find(s => String(s.id) === String(studentId));
            if (!student) { alert('Student not found.'); return; }
            if (!confirm(`Permanently delete "${student.name}"? This cannot be undone. Their scores, bills, and records will be removed.`)) return;

            try {
                const parsedId = !isNaN(student.id) ? Number(student.id) : studentId;
                try { await supabaseClient.from('bills').delete().eq('student_id', parsedId); } catch (_) {}
                try { await supabaseClient.from('payments').delete().eq('student_id', parsedId); } catch (_) {}

                const { error } = await supabaseClient.from('students').delete().eq('id', parsedId);
                if (error) throw error;

                studentsData = studentsData.filter(s => String(s.id) !== String(studentId));
                billsData = billsData.filter(b => String(b.student_id) !== String(studentId));
                paymentsData = paymentsData.filter(p => String(p.student_id) !== String(studentId));
                renderAll();
                alert(`"${student.name}" has been deleted.`);
            } catch (err) {
                alert('Error deleting student: ' + (err.message || err));
            }
        }

        const deleteStudent = discardStudent;

        function downloadSampleArrearsCSV() {
            const sample = [
                'student_name,class,year,term,category,amount,amount_paid,notes',
                'Benaiah Mensah,Basic 4,2026,Term 1,Arrears,120,0,Previous term balance',
                'Blessing Arthur,Basic 4,2026,Term 1,School Fees,250,100,Part payment'
            ].join('\n');
            const blob = new Blob([sample], { type: 'text/csv' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'Wesley_Prep_Arrears_Template.csv';
            a.click();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
        }

        function parseArrearsCSV(rawText) {
            const lines = String(rawText || '')
                .split(/\r?\n/)
                .map(l => l.trim())
                .filter(Boolean);

            const parsedRows = [];
            lines.forEach((line, idx) => {
                let cols = line.includes(',') ? line.split(',') : (line.includes('\t') ? line.split('\t') : (line.includes('|') ? line.split('|') : line.split(';')));
                cols = cols.map(c => c.replace(/^["']|["']$/g, '').trim());

                if (idx === 0 && cols[0] && cols[0].toLowerCase().includes('student')) {
                    return;
                }
                if (cols.length < 6) return;

                const [student_name, className, year, term, category, amountStr, paidStr, ...restNotes] = cols;
                const amount = toSafeNumber(amountStr, 0);
                const amount_paid = toSafeNumber(paidStr, 0);
                const notes = restNotes.join(', ');

                if (!student_name || !category) return;

                const matchedStudent = studentsData.find(s =>
                    s.name.toLowerCase().trim() === student_name.toLowerCase().trim() &&
                    (!className || s.class.toLowerCase().trim() === className.toLowerCase().trim())
                ) || studentsData.find(s => s.name.toLowerCase().trim() === student_name.toLowerCase().trim());

                const status = amount_paid >= amount ? 'paid' : (amount_paid > 0 ? 'partial' : 'unpaid');

                parsedRows.push({
                    student_id: matchedStudent ? (Number(matchedStudent.id) || matchedStudent.id) : null,
                    student_name: matchedStudent ? matchedStudent.name : student_name,
                    class: matchedStudent ? matchedStudent.class : (className || ''),
                    year: year || '2026',
                    term: term || 'Term 1',
                    category: category,
                    amount: amount,
                    amount_paid: amount_paid,
                    status: status,
                    notes: notes
                });
            });

            return parsedRows;
        }

        async function extractTextFromUploadedFile(file) {
            const fileName = (file.name || '').toLowerCase();

            if ((fileName.endsWith('.xlsx') || fileName.endsWith('.xls')) && window.XLSX) {
                const buffer = await file.arrayBuffer();
                const workbook = window.XLSX.read(buffer, { type: 'array' });
                const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
                return window.XLSX.utils.sheet_to_csv(firstSheet);
            }

            if (fileName.endsWith('.docx') && window.mammoth) {
                const buffer = await file.arrayBuffer();
                const result = await window.mammoth.extractRawText({ arrayBuffer: buffer });
                return result.value || '';
            }

            if (fileName.endsWith('.pdf') && window.pdfjsLib) {
                const buffer = await file.arrayBuffer();
                const pdf = await window.pdfjsLib.getDocument({ data: buffer }).promise;
                let fullText = '';
                for (let p = 1; p <= pdf.numPages; p++) {
                    const page = await pdf.getPage(p);
                    const content = await page.getTextContent();
                    const lineText = content.items.map(item => item.str).join(' ');
                    fullText += lineText + '\n';
                }
                return fullText;
            }

            return await file.text();
        }

        async function uploadArrearsCSV() {
            const fileInput = document.getElementById('arrears-csv-file');
            const statusEl = document.getElementById('arrears-upload-status');
            if (!fileInput || !fileInput.files || !fileInput.files[0]) {
                alert('Please select a CSV, Excel (.xlsx/.xls), PDF (.pdf), Word (.docx), or TXT file first.');
                return;
            }

            const file = fileInput.files[0];
            if (statusEl) statusEl.innerText = `Reading and parsing "${file.name}"...`;

            try {
                const extractedText = await extractTextFromUploadedFile(file);
                const rows = parseArrearsCSV(extractedText);

                if (rows.length === 0) {
                    if (statusEl) statusEl.innerText = 'No valid billing rows found. Check format: student_name,class,year,term,category,amount,amount_paid,notes';
                    alert('No valid rows detected in the uploaded file.');
                    return;
                }

                const { data, error } = await supabaseClient.from('bills').insert(rows).select();
                if (error) {
                    if (statusEl) statusEl.innerText = 'Supabase insert error: ' + error.message;
                    alert('Error inserting uploaded rows: ' + error.message);
                    return;
                }

                if (Array.isArray(data)) {
                    billsData = [...data, ...billsData];
                }

                fileInput.value = '';
                renderBillingTab();
                renderHistoryView();
                if (statusEl) statusEl.innerText = `Successfully imported ${rows.length} billing row(s) from "${file.name}"!`;
                alert(`Successfully imported ${rows.length} arrears/billing records from "${file.name}"!`);
            } catch (err) {
                if (statusEl) statusEl.innerText = 'Error parsing file: ' + err.message;
                alert('File import error: ' + err.message);
            }
        }

        /* =========================================================================
           HEADTEACHER CLASS ITEMS & DIRECTIVES TAG
        ========================================================================= */
        function renderHeadteacherItemsPreview() {
            const year = document.getElementById('ht-item-year')?.value.trim() || '2026';
            const className = document.getElementById('ht-item-class')?.value || classesData[0];
            const term = document.getElementById('ht-item-term')?.value || 'Term 1';
            const key = `${year}__${className}__${term}`;
            const saved = headteacherClassItems[key] || { remark: '', items: '' };

            const remarkInput = document.getElementById('ht-class-remark');
            const itemsInput = document.getElementById('ht-class-items');
            if (remarkInput) remarkInput.value = saved.remark || '';
            if (itemsInput) itemsInput.value = saved.items || '';

            const box = document.getElementById('ht-items-preview-box');
            if (box) {
                box.innerHTML = `
                    <div class="font-bold text-amber-950 uppercase">Active Report Card Directives for ${escapeHtml(className)} (${escapeHtml(term)}, ${escapeHtml(year)})</div>
                    <p><strong>Headteacher's Remark:</strong> ${escapeHtml(saved.remark || 'Default individual student remark')}</p>
                    <p><strong>Term Items / Requirements:</strong> ${escapeHtml(saved.items || 'None added yet')}</p>
                `;
            }
        }

        async function submitHeadteacherClassItems() {
            const year = document.getElementById('ht-item-year')?.value.trim() || '2026';
            const className = document.getElementById('ht-item-class')?.value || classesData[0];
            const term = document.getElementById('ht-item-term')?.value || 'Term 1';
            const remark = document.getElementById('ht-class-remark')?.value.trim() || '';
            const items = document.getElementById('ht-class-items')?.value.trim() || '';

            const key = `${year}__${className}__${term}`;
            headteacherClassItems[key] = { remark, items };
            localStorage.setItem('wps_ht_class_items', JSON.stringify(headteacherClassItems));

            const classStudents = getActiveStudents().filter(s => s.class === className);
            for (const s of classStudents) {
                if (remark) s.headRemarks = remark;
                s.headteacherItems = items;
                if (!s.subjectsData) s.subjectsData = {};
                if (!s.subjectsData[year]) s.subjectsData[year] = {};
                if (!s.subjectsData[year][term]) s.subjectsData[year][term] = {};
                s.subjectsData[year][term]._headteacherNote = { remark, items };

                try {
                    const parsedId = !isNaN(s.id) ? Number(s.id) : s.id;
                    await supabaseClient.from('students').update({
                        subjectsData: s.subjectsData
                    }).eq('id', parsedId);
                } catch (e) {}
            }

            renderHeadteacherItemsPreview();
            renderHistoryView();
            alert(`Headteacher remark and items for ${className} (${term}, ${year}) have been submitted to student history and report cards!`);
        }

        /* =========================================================================
           STUDENT PERFORMANCE ANALYSIS TAB (ADMIN + TEACHER)
        ========================================================================= */
        function analyzeStudentPerformance(student, year = '2026', term = 'Term 1') {
            const classSubjects = getSubjectsForClass(student.class);
            const termBucket = (student.subjectsData && student.subjectsData[year] && student.subjectsData[year][term])
                ? student.subjectsData[year][term]
                : {};

            const subjectScores = classSubjects.map(subName => {
                const sub = termBucket[subName] || { indTest1: 0, groupTest: 0, indTest2: 0, homework: 0, exam: 0 };
                const totalSba100 = toSafeNumber(sub.indTest1, 0) + toSafeNumber(sub.groupTest, 0) + toSafeNumber(sub.indTest2, 0) + toSafeNumber(sub.homework, 0);
                const sba50 = totalSba100 * 0.5;
                const exam50 = toSafeNumber(sub.exam, 0) * 0.5;
                const total = parseFloat((sba50 + exam50).toFixed(1));
                return { subject: subName, score: total };
            });

            const totalSum = subjectScores.reduce((acc, item) => acc + item.score, 0);
            const average = subjectScores.length > 0 ? parseFloat((totalSum / subjectScores.length).toFixed(1)) : 0;

            const sortedDesc = [...subjectScores].sort((a, b) => b.score - a.score);
            const strongest = sortedDesc.slice(0, 2);
            const weakest = [...subjectScores].sort((a, b) => a.score - b.score).slice(0, 2);

            const allTerms = ['Term 1', 'Term 2', 'Term 3'];
            const termAverages = allTerms.map(t => {
                const tb = (student.subjectsData && student.subjectsData[year] && student.subjectsData[year][t]) ? student.subjectsData[year][t] : null;
                if (!tb) return null;
                let sum = 0;
                let hasNonZero = false;
                classSubjects.forEach(subName => {
                    const sub = tb[subName];
                    if (sub) {
                        const sba100 = toSafeNumber(sub.indTest1, 0) + toSafeNumber(sub.groupTest, 0) + toSafeNumber(sub.indTest2, 0) + toSafeNumber(sub.homework, 0);
                        const tot = (sba100 * 0.5) + (toSafeNumber(sub.exam, 0) * 0.5);
                        if (tot > 0) hasNonZero = true;
                        sum += tot;
                    }
                });
                return hasNonZero ? parseFloat((sum / classSubjects.length).toFixed(1)) : null;
            });

            let trend = 'Baseline Term (No prior term comparison)';
            const currIdx = allTerms.indexOf(term);
            if (currIdx > 0 && termAverages[currIdx] !== null && termAverages[currIdx - 1] !== null) {
                const diff = (termAverages[currIdx] - termAverages[currIdx - 1]).toFixed(1);
                if (parseFloat(diff) > 0) trend = `Improving (+${diff}% vs ${allTerms[currIdx - 1]})`;
                else if (parseFloat(diff) < 0) trend = `Declining (${diff}% vs ${allTerms[currIdx - 1]})`;
                else trend = `Steady (0.0% change vs ${allTerms[currIdx - 1]})`;
            }

            let classification = 'Needs Improvement';
            let badgeClass = 'bg-red-100 text-red-900 border-red-300';
            if (average >= 75) {
                classification = 'Excellent';
                badgeClass = 'bg-emerald-100 text-emerald-900 border-emerald-300';
            } else if (average >= 60) {
                classification = 'Good';
                badgeClass = 'bg-blue-100 text-blue-900 border-blue-300';
            } else if (average >= 45) {
                classification = 'Average';
                badgeClass = 'bg-amber-100 text-amber-900 border-amber-300';
            }

            return {
                average,
                strongest,
                weakest,
                trend,
                classification,
                badgeClass,
                subjectScores
            };
        }

        function generateTeacherRecommendation(student, analysis) {
            const subjectTips = {
                'MATHEMATICS': 'Focus on Mathematics: schedule extra practice on fractions, place value, and step-by-step word problems.',
                'ENGLISH LANGUAGE': 'English Language needs attention: encourage daily reading, comprehension summaries, and vocabulary exercises.',
                'SCIENCE': 'Strengthen Science: use hands-on diagrams, observation experiments, and key concept flashcards.',
                'INTEGRATED SCIENCE': 'Strengthen Integrated Science: review practical experiments and structured topic questions.',
                'R. M. E.': 'Support R.M.E.: review moral lessons, sacred scriptures, and structured short-answer practice.',
                'HISTORY': 'Reinforce History: use timeline charts and storytelling recaps of key Ghanaian milestones.',
                'SOCIAL STUDIES': 'Support Social Studies: discuss civic duties, environmental care, and map reading.',
                'COMPUTING': 'Boost Computing: provide guided hands-on keyboard, spreadsheet, and digital literacy drills.',
                'CREATIVE ARTS': 'Encourage Creative Arts: practice sketching, colour mixing, and rhythmic expression.',
                'GHANAIAN LANGUAGE': 'Improve Ghanaian Language: practice oral reading, proverbs, and guided spelling.'
            };

            const weakList = (analysis && analysis.weakest) ? analysis.weakest : [];
            if (weakList.length === 0) {
                return 'Continue balanced study habits across all subjects and maintain regular attendance.';
            }

            const recs = weakList.map(w => {
                const key = w.subject.toUpperCase();
                return subjectTips[key] || `Focus on ${w.subject} (${w.score}%): arrange targeted remedial exercises and peer tutoring.`;
            });

            return recs.join(' ');
        }

        function renderPerformanceCard(student, year, term) {
            const analysis = analyzeStudentPerformance(student, year, term);
            const recommendation = generateTeacherRecommendation(student, analysis);
            const photoHtml = student.photo
                ? `<img src="${escapeHtml(student.photo)}" alt="${escapeHtml(student.name)}" class="w-12 h-12 rounded-full object-cover border-2 border-blue-900">`
                : `<div class="w-12 h-12 rounded-full bg-blue-950 text-amber-300 font-black flex items-center justify-center text-sm">${escapeHtml(student.name.charAt(0))}</div>`;

            const strongHtml = analysis.strongest.map(s => `
                <span class="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-900 font-bold text-[11px]">${escapeHtml(s.subject)}: ${s.score}%</span>
            `).join(' ');

            const weakHtml = analysis.weakest.map(w => `
                <span class="px-2.5 py-1 rounded-lg bg-red-100 text-red-900 font-bold text-[11px]">${escapeHtml(w.subject)}: ${w.score}%</span>
            `).join(' ');

            return `
                <div class="bg-slate-50 rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4 flex flex-col justify-between">
                    <div class="space-y-3">
                        <div class="flex justify-between items-start gap-3 border-b pb-3">
                            <div class="flex items-center gap-3">
                                ${photoHtml}
                                <div>
                                    <h3 class="font-black text-base text-blue-950">${escapeHtml(student.name)}</h3>
                                    <p class="text-xs font-semibold text-slate-500">${escapeHtml(student.class)} • Overall Avg: <strong class="text-blue-950">${analysis.average}%</strong></p>
                                </div>
                            </div>
                            <span class="px-3 py-1 rounded-full text-xs font-black border ${analysis.badgeClass}">
                                ${escapeHtml(analysis.classification)}
                            </span>
                        </div>

                        <div class="grid grid-cols-1 gap-2 text-xs">
                            <div>
                                <span class="block font-bold text-slate-600 mb-1">Top 2 Strongest Subjects:</span>
                                <div class="flex flex-wrap gap-1.5">${strongHtml}</div>
                            </div>
                            <div>
                                <span class="block font-bold text-slate-600 mb-1">Bottom 2 Weakest Subjects:</span>
                                <div class="flex flex-wrap gap-1.5">${weakHtml}</div>
                            </div>
                            <div class="pt-1">
                                <span class="font-bold text-slate-600">Performance Trend:</span>
                                <span class="ml-1 px-2 py-0.5 rounded bg-amber-100 text-amber-950 font-semibold">${escapeHtml(analysis.trend)}</span>
                            </div>
                        </div>
                    </div>

                    <div class="bg-white p-3.5 rounded-xl border border-blue-100 text-xs space-y-1">
                        <span class="block font-black text-blue-950 uppercase text-[10px]">Teacher Recommendation</span>
                        <p class="text-slate-700 leading-relaxed">${escapeHtml(recommendation)}</p>
                    </div>
                </div>
            `;
        }

        function renderPerformanceTab() {
            const classSel = document.getElementById('perf-class-filter');
            const yearInput = document.getElementById('perf-year-filter');
            const termSel = document.getElementById('perf-term-filter');
            const grid = document.getElementById('performance-cards-grid');

            if (classSel && classSel.options.length === 0) {
                const allowed = getAllowedClasses();
                classSel.innerHTML = classesData
                    .filter(c => isClassAllowed(c))
                    .map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`)
                    .join('');
                if (allowed.length > 0) classSel.value = allowed[0];
            }

            const selectedClass = classSel ? classSel.value : classesData[0];
            const year = yearInput && yearInput.value.trim() ? yearInput.value.trim() : '2026';
            const term = termSel ? termSel.value : 'Term 1';

            if (!grid) return;

            if (!isClassAllowed(selectedClass)) {
                grid.innerHTML = `<p class="text-red-600 font-bold text-xs">Access restricted for ${escapeHtml(selectedClass)}.</p>`;
                return;
            }

            const activeStudents = getActiveStudents();
            const classStudents = activeStudents.filter(s => s.class === selectedClass);
            if (classStudents.length === 0) {
                grid.innerHTML = `<p class="text-slate-400 italic text-xs">No active students found in ${escapeHtml(selectedClass)}.</p>`;
                return;
            }

            grid.innerHTML = classStudents.map(s => renderPerformanceCard(s, year, term)).join('');
        }

        /* =========================================================================
           ENGLISH LIBRARY HUB DATA & ENGINE
        ========================================================================= */
        const englishLibraryStories = [
            {
                id: 'ananse-wisdom',
                title: 'Kweku Ananse and the Pot of Wisdom',
                author: 'Ghanaian Folktale • GES Adapted Reader',
                level: 'GES Level: Basic 4 – Basic 6',
                strand: 'Strand 2: Reading & Comprehension',
                duration: '~2 mins audio',
                paragraphs: [
                    'Long ago in a quiet village surrounded by tall silk-cotton trees, Kweku Ananse decided that he wanted to own all the wisdom in the world. He carefully gathered every piece of advice, clever trick, and wise proverb into a large earthenware pot.',
                    'To keep the pot safe from everyone else, Ananse tied a strong raffia rope around its neck and hung it right in front of his chest. He planned to climb to the very top of the tallest tree in the forest so that no human or animal could ever reach it.',
                    'As Ananse began climbing with the bulky pot banging against his belly, he slipped and struggled again and again. His young son, Ntikuma, watched from below and called out, "Father, why do you not tie the pot onto your back so your hands and knees are free to climb?"',
                    'Ananse paused in astonishment. He realized that despite collecting a whole pot of wisdom, his little son still possessed common sense that was not inside the pot. Embarrassed, Ananse let go of the pot, and it shattered on the ground, scattering wisdom freely for everyone in the world to share.'
                ],
                questions: [
                    { q: '1. Where did Kweku Ananse store all the wisdom he collected?', options: ['In a woven basket', 'In a large earthenware pot', 'Inside a hollow tree trunk'], answer: 1 },
                    { q: '2. Why was Ananse unable to climb the tall tree easily?', options: ['The pot was tied in front of his chest and blocked him', 'The tree branches were wet from rain', 'He was carrying too many fruits'], answer: 0 },
                    { q: '3. What moral lesson does this GES story teach learners?', options: ['Wisdom belongs to only one person', 'No single person knows everything; wisdom is shared by all', 'Climbing tall trees is always dangerous'], answer: 1 }
                ]
            },
            {
                id: 'assorko-market',
                title: 'A Morning at Assorko-Essaman Market',
                author: 'Wesley Prep Literacy Series • Lower Primary',
                level: 'GES Level: Basic 1 – Basic 3',
                strand: 'Strand 1: Oral Language & Vocabulary',
                duration: '~1.5 mins audio',
                paragraphs: [
                    'Every Saturday morning, Ama wakes up early to help her grandmother carry fresh cassava, ripe plantains, and sweet oranges to the Assorko-Essaman community market. The cool morning breeze blows gently from the river as traders arrange their wooden stalls.',
                    'Ama greets every elder politely with a cheerful smile. She helps count the oranges into neat heaps of five and arranges the golden plantains in rows. Customers love buying from Ama because she is honest, respectful, and quick with her mental arithmetic.',
                    'Before returning home at noon, Ama uses a small coin she earned to buy a colourful exercise book and a pencil. She knows that hard work at home and dedication in school go hand in hand.'
                ],
                questions: [
                    { q: '1. Which items did Ama and her grandmother carry to the market?', options: ['Yam, cocoa, and tomatoes', 'Cassava, ripe plantains, and sweet oranges', 'Fish, salt, and maize'], answer: 1 },
                    { q: '2. How many oranges did Ama place in each neat heap?', options: ['Five', 'Ten', 'Twelve'], answer: 0 },
                    { q: '3. What did Ama buy with the coin she earned?', options: ['A toy drum', 'A sweet drink', 'An exercise book and a pencil'], answer: 2 }
                ]
            },
            {
                id: 'pra-river-guardians',
                title: 'Guardians of the River Pra',
                author: 'Wesley Prep Junior Reader • Upper Primary & JHS 1',
                level: 'GES Level: Basic 6 – JHS 1',
                strand: 'Strand 2: Comprehension & Environmental Literacy',
                duration: '~2.5 mins audio',
                paragraphs: [
                    'In the Western Region of Ghana, the River Pra winds gracefully toward the sea, providing water for farming, fishing, and daily life. When Kwame and Efua noticed plastic waste and muddy runoff threatening a stream connected to the river, they alerted their Science and Social Studies teachers.',
                    'Together with the school environmental club, the learners organized a Saturday clean-up campaign and planted bamboo and native trees along the riverbank. Their teacher explained how tree roots hold the soil firmly and prevent erosion during heavy tropical rains.',
                    'Within a few months, clear water returned to the stream, and small fish swam back among the reeds. The community elders praised the pupils for demonstrating true patriotism and responsible citizenship.'
                ],
                questions: [
                    { q: '1. What environmental problem did Kwame and Efua notice?', options: ['Bushfires on the hills', 'Plastic waste and muddy runoff threatening the stream', 'Lack of fishing nets'], answer: 1 },
                    { q: '2. Why did the learners plant trees along the riverbank?', options: ['To block the river completely', 'To hold the soil firmly and prevent erosion', 'To create shade for football games'], answer: 1 },
                    { q: '3. What value did the community elders praise the pupils for?', options: ['Patriotism and responsible citizenship', 'Fast running', 'Singing songs'], answer: 0 }
                ]
            }
        ];

        let currentStoryIndex = 0;
        let readerFontSizePx = 16;
        let isStorySpeaking = false;
        let speechUtterance = null;
        let currentCharOffset = 0;
        let activeStoryFullText = '';

        function initEnglishLibrary() {
            const select = document.getElementById('library-story-select');
            if (!select) return;
            select.innerHTML = englishLibraryStories.map((s, idx) => `<option value="${idx}">${escapeHtml(s.title)} (${escapeHtml(s.level.replace('GES Level: ', ''))})</option>`).join('');
            loadLibraryStory();
        }

        function loadLibraryStory() {
            stopStoryAudio();
            const select = document.getElementById('library-story-select');
            currentStoryIndex = select ? parseInt(select.value, 10) || 0 : 0;
            const story = englishLibraryStories[currentStoryIndex];

            document.getElementById('story-title').innerText = story.title;
            document.getElementById('story-author').innerText = story.author;
            document.getElementById('story-ges-level-badge').innerText = story.level;
            document.getElementById('story-strand-badge').innerText = story.strand;
            document.getElementById('story-duration-badge').innerText = story.duration;

            const bodyEl = document.getElementById('story-content-body');
            bodyEl.innerHTML = story.paragraphs.map(p => `<p>${escapeHtml(p)}</p>`).join('');
            activeStoryFullText = story.paragraphs.join(' ');
            currentCharOffset = 0;
            updateScrubberUI(0);

            const qContainer = document.getElementById('comprehension-questions-container');
            document.getElementById('comprehension-score-badge').classList.add('hidden');
            qContainer.innerHTML = story.questions.map((item, qIdx) => `
                <div class="p-4 bg-white rounded-xl border border-slate-200 space-y-2" id="comp-q-box-${qIdx}">
                    <p class="text-xs font-bold text-slate-900">${escapeHtml(item.q)}</p>
                    <div class="space-y-1.5 pt-1">
                        ${item.options.map((opt, oIdx) => `
                            <label class="flex items-center gap-2 text-xs text-slate-700 cursor-pointer hover:text-blue-900">
                                <input type="radio" name="comp-q-${qIdx}" value="${oIdx}" class="text-blue-900">
                                <span>${escapeHtml(opt)}</span>
                            </label>
                        `).join('')}
                    </div>
                </div>
            `).join('');
        }

        function changeReaderFontSize(delta) {
            readerFontSizePx = Math.max(13, Math.min(26, readerFontSizePx + delta));
            const bodyEl = document.getElementById('story-content-body');
            if (bodyEl) bodyEl.style.fontSize = `${readerFontSizePx}px`;
        }

        function resetReaderFontSize() {
            readerFontSizePx = 16;
            const bodyEl = document.getElementById('story-content-body');
            if (bodyEl) bodyEl.style.fontSize = '16px';
        }

        function updateScrubberUI(pct) {
            const clamped = Math.max(0, Math.min(100, Math.round(pct)));
            const scrubber = document.getElementById('audio-progress-scrubber');
            const label = document.getElementById('audio-current-pct');
            if (scrubber) scrubber.value = clamped;
            if (label) label.innerText = `${clamped}%`;
        }

        function startSpeechFromOffset(charIndex) {
            if (!('speechSynthesis' in window)) {
                alert('Speech Synthesis is not supported in this browser.');
                return;
            }
            window.speechSynthesis.cancel();
            const safeOffset = Math.max(0, Math.min(Math.max(0, activeStoryFullText.length - 1), charIndex));
            const sliceText = activeStoryFullText.slice(safeOffset);
            const speed = parseFloat(document.getElementById('audio-speed-select')?.value || '1.0');

            speechUtterance = new SpeechSynthesisUtterance(sliceText);
            speechUtterance.rate = speed;
            speechUtterance.lang = 'en-GB';

            speechUtterance.onboundary = (event) => {
                if (typeof event.charIndex === 'number') {
                    currentCharOffset = safeOffset + event.charIndex;
                    const pct = (currentCharOffset / Math.max(1, activeStoryFullText.length)) * 100;
                    updateScrubberUI(pct);
                }
            };

            speechUtterance.onend = () => {
                isStorySpeaking = false;
                currentCharOffset = 0;
                updateScrubberUI(100);
                const btn = document.getElementById('audio-play-pause-btn');
                if (btn) btn.innerHTML = 'Play Narration';
                const status = document.getElementById('audio-engine-status');
                if (status) status.innerText = 'Narration completed.';
            };

            isStorySpeaking = true;
            const btn = document.getElementById('audio-play-pause-btn');
            if (btn) btn.innerHTML = 'Pause Narration';
            const status = document.getElementById('audio-engine-status');
            if (status) status.innerText = `Playing via Web Speech (${speed}x)...`;
            window.speechSynthesis.speak(speechUtterance);
        }

        function toggleStoryAudio() {
            if (!('speechSynthesis' in window)) {
                alert('Your browser does not support Web Speech Synthesis.');
                return;
            }
            if (isStorySpeaking) {
                window.speechSynthesis.cancel();
                isStorySpeaking = false;
                const btn = document.getElementById('audio-play-pause-btn');
                if (btn) btn.innerHTML = 'Resume Narration';
                const status = document.getElementById('audio-engine-status');
                if (status) status.innerText = 'Narration paused.';
            } else {
                startSpeechFromOffset(currentCharOffset);
            }
        }

        function stopStoryAudio() {
            if ('speechSynthesis' in window) {
                window.speechSynthesis.cancel();
            }
            isStorySpeaking = false;
            currentCharOffset = 0;
            updateScrubberUI(0);
            const btn = document.getElementById('audio-play-pause-btn');
            if (btn) btn.innerHTML = 'Play Narration';
            const status = document.getElementById('audio-engine-status');
            if (status) status.innerText = 'Web Speech Synthesis Ready';
        }

        function changeAudioSpeed() {
            if (isStorySpeaking) {
                startSpeechFromOffset(currentCharOffset);
            }
        }

        function scrubStoryAudio(pctVal) {
            const pct = parseFloat(pctVal) || 0;
            currentCharOffset = Math.floor((pct / 100) * activeStoryFullText.length);
            updateScrubberUI(pct);
            if (isStorySpeaking) {
                startSpeechFromOffset(currentCharOffset);
            }
        }

        function gradeComprehensionQuiz() {
            const story = englishLibraryStories[currentStoryIndex];
            let score = 0;
            story.questions.forEach((item, qIdx) => {
                const selected = document.querySelector(`input[name="comp-q-${qIdx}"]:checked`);
                const box = document.getElementById(`comp-q-box-${qIdx}`);
                if (box) {
                    box.classList.remove('border-emerald-500', 'bg-emerald-50/40', 'border-red-400', 'bg-red-50/40');
                }
                if (selected && parseInt(selected.value, 10) === item.answer) {
                    score++;
                    if (box) box.classList.add('border-emerald-500', 'bg-emerald-50/40');
                } else {
                    if (box) box.classList.add('border-red-400', 'bg-red-50/40');
                }
            });
            const badge = document.getElementById('comprehension-score-badge');
            badge.innerText = `Score: ${score} / ${story.questions.length}`;
            badge.classList.remove('hidden');
        }

        function resetComprehensionQuiz() {
            const story = englishLibraryStories[currentStoryIndex];
            story.questions.forEach((_, qIdx) => {
                const radios = document.querySelectorAll(`input[name="comp-q-${qIdx}"]`);
                radios.forEach(r => { r.checked = false; });
                const box = document.getElementById(`comp-q-box-${qIdx}`);
                if (box) box.classList.remove('border-emerald-500', 'bg-emerald-50/40', 'border-red-400', 'bg-red-50/40');
            });
            document.getElementById('comprehension-score-badge').classList.add('hidden');
        }

        /* =========================================================================
           TEACHERS' RESOURCES HUB (GES STANDARD: NURSERY TO JHS 1)
        ========================================================================= */
        const gesCurriculumBank = {
            'Basic 4': {
                'MATHEMATICS': [
                    {
                        topic: 'Equivalent Fractions & Comparing Unlike Fractions',
                        strand: 'Strand 1: Number',
                        substrand: 'Sub-Strand 3: Fractions',
                        code: 'B4.1.3.1',
                        objective: 'Learners will generate equivalent fractions and compare two fractions using fraction strips.',
                        materials: ['Equal-length manila paper strips folded into halves, quarters, eighths', 'Markers', 'Scissors'],
                        preparation: 'Cut 4 identical strips of manila card per learner group.',
                        starter: 'Ask: "Would you rather have 1/2 of a sugar bread loaf or 2/4 of the same loaf?"',
                        main: 'Learners fold Strip A into 2 equal parts (1/2) and Strip B into 4 equal parts (2/4), placing them side by side to verify equal length, then extend to 4/8 and 3/6.',
                        plenary: 'Exit ticket: Write two fractions equivalent to 1/3.'
                    }
                ]
            }
        };

        let currentResourceView = 'tlm';
        let currentFlashcardList = [];
        let currentFlashcardIndex = 0;

        function getGenericFallbackTopic(className, subjectName) {
            return {
                topic: `Core Concepts & Practical Applications in ${subjectName}`,
                strand: `GES ${className} Standard Curriculum`,
                substrand: `Foundational Skills & Competency Development`,
                code: `GES-${className.replace(/\s+/g, '').toUpperCase()}`,
                objective: `Learners in ${className} will demonstrate understanding of key concepts in ${subjectName} through guided group tasks and hands-on TLMs.`,
                materials: [
                    'Manila cards and bold markers',
                    'Locally sourced counters / realia',
                    `${className} GES Learner’s Textbook & Workbook`
                ],
                preparation: `Prepare bold keyword flashcards and arrange learners into mixed-ability groups of 4–5 before the lesson begins.`,
                starter: `Review previous knowledge with a 5-minute interactive oral quiz and real-world example connected to Assorko-Essaman daily life.`,
                main: `Introduce the ${subjectName} concept step-by-step using visual manila charts. Guide groups through hands-on practice while circulating to provide differentiated support.`,
                plenary: `Summarize 3 key takeaways on the board and administer a quick 3-question formative check.`
            };
        }

        function onGesClassChange() {
            const classSel = document.getElementById('ges-class-filter');
            const subSel = document.getElementById('ges-subject-filter');
            if (!classSel || !subSel) return;

            const selectedClass = classSel.value;
            const assignedSubjects = getSubjectsForClass(selectedClass);

            subSel.innerHTML = assignedSubjects.map(sub => `<option value="${escapeHtml(sub)}">${escapeHtml(sub)}</option>`).join('');
            onGesSubjectChange();
        }

        function onGesSubjectChange() {
            const classSel = document.getElementById('ges-class-filter');
            const subSel = document.getElementById('ges-subject-filter');
            const topicSel = document.getElementById('ges-topic-filter');
            if (!classSel || !subSel || !topicSel) return;

            const selectedClass = classSel.value;
            const selectedSub = subSel.value;
            const topicsForClassSub = (gesCurriculumBank[selectedClass] && gesCurriculumBank[selectedClass][selectedSub])
                ? gesCurriculumBank[selectedClass][selectedSub]
                : [getGenericFallbackTopic(selectedClass, selectedSub)];

            topicSel.innerHTML = topicsForClassSub.map((t, idx) => `<option value="${idx}">${escapeHtml(t.topic)}</option>`).join('');
            renderGesResourceContent();
        }

        function renderGesResourceContent() {
            const selectedClass = document.getElementById('ges-class-filter')?.value || 'Basic 4';
            const selectedSub = document.getElementById('ges-subject-filter')?.value || 'MATHEMATICS';
            const topicIdx = parseInt(document.getElementById('ges-topic-filter')?.value || '0', 10) || 0;

            const topicsList = (gesCurriculumBank[selectedClass] && gesCurriculumBank[selectedClass][selectedSub])
                ? gesCurriculumBank[selectedClass][selectedSub]
                : [getGenericFallbackTopic(selectedClass, selectedSub)];
            const lesson = topicsList[topicIdx] || topicsList[0];

            document.getElementById('ges-meta-strand').innerText = lesson.strand;
            document.getElementById('ges-meta-substrand').innerText = lesson.substrand;
            document.getElementById('ges-meta-code').innerText = `${selectedClass} • ${lesson.code}`;

            document.getElementById('tlm-objective').innerText = lesson.objective;
            document.getElementById('tlm-materials').innerHTML = lesson.materials.map(m => `<li>${escapeHtml(m)}</li>`).join('');
            document.getElementById('tlm-preparation').innerText = lesson.preparation;
            document.getElementById('tlm-step-starter').innerText = lesson.starter;
            document.getElementById('tlm-step-main').innerText = lesson.main;
            document.getElementById('tlm-step-plenary').innerText = lesson.plenary;

            currentFlashcardList = [
                { front: `${selectedClass} • ${selectedSub}\nTopic: ${lesson.topic}`, back: `Performance Objective:\n${lesson.objective}` },
                { front: `Low-Cost Local TLMs Needed`, back: lesson.materials.join(' • ') },
                { front: `Starter & Teacher Preparation`, back: `${lesson.preparation}\n\nStarter: ${lesson.starter}` },
                { front: `Main Classroom Activity & Plenary`, back: `${lesson.main}\n\nPlenary: ${lesson.plenary}` }
            ];
            currentFlashcardIndex = 0;
            renderCurrentFlashcard();
        }

        function switchResourceHubView(viewName) {
            currentResourceView = viewName;
            const tlmView = document.getElementById('ges-tlm-view');
            const fcView = document.getElementById('ges-flashcards-view');
            const btnTlm = document.getElementById('btn-view-tlm');
            const btnFc = document.getElementById('btn-view-flashcards');

            if (viewName === 'tlm') {
                tlmView.classList.remove('hidden');
                fcView.classList.add('hidden');
                btnTlm.className = 'px-4 py-2 rounded-lg text-xs font-bold bg-blue-900 text-white shadow';
                btnFc.className = 'px-4 py-2 rounded-lg text-xs font-bold text-slate-700 hover:bg-white';
            } else {
                tlmView.classList.add('hidden');
                fcView.classList.remove('hidden');
                btnFc.className = 'px-4 py-2 rounded-lg text-xs font-bold bg-blue-900 text-white shadow';
                btnTlm.className = 'px-4 py-2 rounded-lg text-xs font-bold text-slate-700 hover:bg-white';
            }
        }

        function renderCurrentFlashcard() {
            const inner = document.getElementById('flashcard-inner');
            if (inner) inner.classList.remove('is-flipped');

            const card = currentFlashcardList[currentFlashcardIndex] || { front: '--', back: '--' };
            document.getElementById('flashcard-front-text').innerText = card.front;
            document.getElementById('flashcard-back-text').innerText = card.back;
            document.getElementById('flashcard-counter').innerText = `Card ${currentFlashcardIndex + 1} of ${currentFlashcardList.length}`;
        }

        function flipCurrentFlashcard() {
            const inner = document.getElementById('flashcard-inner');
            if (inner) inner.classList.toggle('is-flipped');
        }

        function prevFlashcard() {
            currentFlashcardIndex = (currentFlashcardIndex - 1 + currentFlashcardList.length) % currentFlashcardList.length;
            renderCurrentFlashcard();
        }

        function nextFlashcard() {
            currentFlashcardIndex = (currentFlashcardIndex + 1) % currentFlashcardList.length;
            renderCurrentFlashcard();
        }

        function printFlashcardsSheet() {
            const selectedClass = document.getElementById('ges-class-filter')?.value || 'Basic 4';
            const selectedSub = document.getElementById('ges-subject-filter')?.value || 'MATHEMATICS';
            const printContainer = document.getElementById('flashcards-print-sheet');
            if (!printContainer) return;

            printContainer.innerHTML = currentFlashcardList.map((card, idx) => `
                <div class="flashcard-print-box">
                    <div style="border-bottom: 1px solid #cbd5e1; padding-bottom: 6px; margin-bottom: 8px;">
                        <strong style="font-size: 11px; color: #1e3a8a;">WESLEY PREP • ${escapeHtml(selectedClass)} (${escapeHtml(selectedSub)}) — CARD ${idx + 1}</strong>
                        <p style="font-size: 13px; font-weight: 800; margin-top: 4px;">${escapeHtml(card.front)}</p>
                    </div>
                    <div style="font-size: 12px; color: #1e293b;">
                        <strong>Answer / Guide:</strong> ${escapeHtml(card.back)}
                    </div>
                </div>
            `).join('');

            document.body.classList.add('printing-flashcards');
            window.print();
            setTimeout(() => {
                document.body.classList.remove('printing-flashcards');
            }, 500);
        }

        const UPPER_PRIMARY_CLASSES = ['Basic 4', 'Basic 5', 'Basic 6'];

        function parseFlexibleList(val) {
            if (Array.isArray(val)) return val.map(v => String(v).trim()).filter(Boolean);
            if (typeof val === 'string') {
                const trimmed = val.trim();
                if (!trimmed || trimmed === '[]' || trimmed.toLowerCase() === 'null') return [];
                if (trimmed.startsWith('[')) {
                    try {
                        const parsed = JSON.parse(trimmed);
                        if (Array.isArray(parsed)) return parsed.map(v => String(v).trim()).filter(Boolean);
                    } catch (_) {}
                }
                return trimmed.split(',').map(s => s.trim()).filter(Boolean);
            }
            return [];
        }

        function normalizeClassLabel(cls) {
            const raw = String(cls || '').trim();
            if (!raw) return '';
            const lower = raw.toLowerCase();
            const pool = Array.isArray(classesData) ? classesData : [];

            const exact = pool.find(c => String(c).trim().toLowerCase() === lower);
            if (exact) return exact;

            if (lower === 'kindergarten 1' || lower === 'kg1' || lower === 'kg 1') {
                return pool.find(c => ['kindergarten 1', 'kg 1', 'kg1'].includes(String(c).trim().toLowerCase())) || 'KG 1';
            }
            if (lower === 'kindergarten 2' || lower === 'kg2' || lower === 'kg 2') {
                return pool.find(c => ['kindergarten 2', 'kg 2', 'kg2'].includes(String(c).trim().toLowerCase())) || 'KG 2';
            }
            if (lower === 'nursery' || lower === 'nursery 1') {
                return pool.find(c => ['nursery', 'nursery 1'].includes(String(c).trim().toLowerCase())) || 'Nursery 1';
            }
            if (lower === 'nursery 2') {
                return pool.find(c => ['nursery 2', 'nursery'].includes(String(c).trim().toLowerCase())) || 'Nursery 2';
            }
            if (lower === 'primary 1' || lower === 'p1') return 'Basic 1';
            if (lower === 'primary 2' || lower === 'p2') return 'Basic 2';
            if (lower === 'primary 3' || lower === 'p3') return 'Basic 3';
            if (lower === 'primary 4' || lower === 'p4') return 'Basic 4';
            if (lower === 'primary 5' || lower === 'p5') return 'Basic 5';
            if (lower === 'primary 6' || lower === 'p6') return 'Basic 6';

            return raw;
        }

        function normalizeSubjectLabel(sub) {
            const cleaned = String(sub || '').trim().toUpperCase().replace(/\s+/g, ' ');
            if (!cleaned) return '';
            if (cleaned === 'R. M. E.' || cleaned === 'RME' || cleaned === 'R.M.E') return 'R. M. E.';
            if (cleaned === 'INTEGRATED SCIENCE') return 'SCIENCE';
            if (cleaned === 'CREATIVE ARTS & DESIGN') return 'CREATIVE ARTS';

            const pool = Array.isArray(standardSubjects) ? standardSubjects : [];
            const exact = pool.find(s => String(s).trim().toUpperCase().replace(/\s+/g, ' ') === cleaned);
            return exact || cleaned;
        }

        function isUpperPrimarySubjectTeaching(classList = []) {
            const normalized = (Array.isArray(classList) ? classList : []).map(normalizeClassLabel);
            return normalized.length > 0 && normalized.every(c => UPPER_PRIMARY_CLASSES.includes(c));
        }

        function inferClassesFromAssignment(assignmentStr) {
            const text = String(assignmentStr || '');
            if (!text) return [];
            const baseText = text.split('(')[0].split('—')[0];
            const pool = Array.isArray(classesData) ? classesData : [];
            const candidates = Array.from(new Set([
                ...pool,
                'Nursery', 'Nursery 1', 'Nursery 2',
                'Kindergarten 1', 'Kindergarten 2',
                'KG 1', 'KG 2',
                'Basic 1', 'Basic 2', 'Basic 3', 'Basic 4', 'Basic 5', 'Basic 6',
                'JHS 1', 'JHS 2', 'JHS 3'
            ]));
            const matched = [];

            candidates.forEach(cls => {
                const re = new RegExp(`\\b${String(cls).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
                const norm = normalizeClassLabel(cls);
                if (re.test(baseText) && norm && !matched.includes(norm)) {
                    matched.push(norm);
                }
            });

            if (matched.length === 0) {
                if (/\bkindergarten\s*1\b/i.test(baseText)) matched.push(normalizeClassLabel('Kindergarten 1'));
                if (/\bkindergarten\s*2\b/i.test(baseText)) matched.push(normalizeClassLabel('Kindergarten 2'));
                if (/\bnursery\b/i.test(baseText) && !/\bnursery\s*2\b/i.test(baseText)) matched.push(normalizeClassLabel('Nursery'));
            }
            return matched;
        }

        function inferSubjectsFromAssignment(assignmentStr) {
            const text = String(assignmentStr || '');
            if (!text) return [];
            const parenMatch = text.match(/\(([^)]+)\)/);
            const rawPart = parenMatch ? parenMatch[1] : (text.includes('—') ? text.split('—')[1] : '');
            if (!rawPart || /all subjects/i.test(rawPart)) return [];
            return rawPart
                .split(',')
                .map(s => normalizeSubjectLabel(s))
                .filter(Boolean);
        }

        function normalizeTeacherRecord(t) {
            const rawClasses = parseFlexibleList(t.assigned_classes ?? t.teacherClass);
            const inferredClasses = inferClassesFromAssignment(t.assignment);
            const sourceClasses = rawClasses.length > 0 ? rawClasses : inferredClasses;
            const normalizedClasses = Array.from(new Set(sourceClasses.map(normalizeClassLabel).filter(Boolean)));

            const rawSubjects = parseFlexibleList(t.assigned_subjects ?? t.teacherSubjects);
            const inferredSubjects = inferSubjectsFromAssignment(t.assignment);
            const sourceSubjects = rawSubjects.length > 0 ? rawSubjects : inferredSubjects;
            const normalizedSubjects = Array.from(new Set(sourceSubjects.map(normalizeSubjectLabel).filter(Boolean)));

            const displayName = t.name || t.full_name || 'Teacher';
            const displayAssignment = t.assignment || (
                `${normalizedClasses.join(', ') || 'All Classes'}${normalizedSubjects.length ? ' (' + normalizedSubjects.join(', ') + ')' : ' (All Subjects)'}`
            );

            return {
                ...t,
                name: displayName,
                full_name: t.full_name || displayName,
                email: (t.email || '').trim(),
                password: t.password || 'teacher123',
                assignment: displayAssignment,
                teacherClass: normalizedClasses,
                teacherSubjects: normalizedSubjects,
                hasExplicitSubjects: normalizedSubjects.length > 0
            };
        }

        function getAllowedClasses() {
            const allClasses = Array.isArray(classesData) ? classesData : [];
            if (!currentUser) return [];
            if (currentUser.role === 'admin') return allClasses;

            const raw = Array.isArray(currentUser.teacherClass)
                ? currentUser.teacherClass
                : parseFlexibleList(currentUser.teacherClass ?? currentUser.assigned_classes);
            const inferred = inferClassesFromAssignment(currentUser.assignment);
            const combined = raw.length > 0 ? raw : inferred;
            const normalized = Array.from(new Set(combined.map(normalizeClassLabel).filter(Boolean)));

            return normalized.length > 0 ? normalized : allClasses;
        }

        function getAllowedSubjects(targetClass = null) {
            const allSubjects = Array.isArray(standardSubjects) ? standardSubjects : [];
            if (!currentUser) return [];
            if (currentUser.role === 'admin') return allSubjects;

            const allowedClasses = getAllowedClasses();
            const raw = Array.isArray(currentUser.teacherSubjects)
                ? currentUser.teacherSubjects
                : parseFlexibleList(currentUser.teacherSubjects ?? currentUser.assigned_subjects);
            const inferred = inferSubjectsFromAssignment(currentUser.assignment);
            const normalizedSubjects = Array.from(new Set((raw.length > 0 ? raw : inferred).map(normalizeSubjectLabel).filter(Boolean)));

            const clsNormalized = targetClass ? normalizeClassLabel(targetClass) : null;
            const isUpperBlock = clsNormalized
                ? UPPER_PRIMARY_CLASSES.includes(clsNormalized)
                : isUpperPrimarySubjectTeaching(allowedClasses);

            if (isUpperBlock && normalizedSubjects.length > 0) {
                return normalizedSubjects;
            }

            return allSubjects;
        }

        function isClassAllowed(className) {
            if (!currentUser) return false;
            if (currentUser.role === 'admin') return true;
            const allowed = getAllowedClasses().map(c => normalizeClassLabel(c).toLowerCase());
            if (allowed.length === 0) return true;
            return allowed.includes(normalizeClassLabel(className).toLowerCase());
        }

        function isSubjectAllowed(subjectName, targetClass = null) {
            if (!currentUser) return false;
            if (currentUser.role === 'admin') return true;
            const allowedClasses = getAllowedClasses();
            const clsNormalized = targetClass ? normalizeClassLabel(targetClass) : null;
            const isUpperBlock = clsNormalized
                ? UPPER_PRIMARY_CLASSES.includes(clsNormalized)
                : isUpperPrimarySubjectTeaching(allowedClasses);

            if (!isUpperBlock) return true;

            const allowedSubs = getAllowedSubjects(clsNormalized).map(s => normalizeSubjectLabel(s).toUpperCase());
            if (allowedSubs.length === 0) return true;
            return allowedSubs.includes(normalizeSubjectLabel(subjectName).toUpperCase());
        }

        function refreshTeacherAssignmentCheckboxes() {
            const clsContainer = document.getElementById('teacher-class-checkboxes');
            if (clsContainer) {
                clsContainer.innerHTML = classesData.map((c, idx) => `
                    <label class="inline-flex items-center space-x-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg border text-xs font-medium cursor-pointer hover:bg-blue-50">
                        <input type="checkbox" name="t-class-check" id="t-cls-${idx}" value="${escapeHtml(c)}" class="rounded text-blue-900">
                        <span>${escapeHtml(c)}</span>
                    </label>
                `).join('');
            }

            const subContainer = document.getElementById('teacher-subject-checkboxes');
            if (subContainer) {
                const orderedSubjects = Array.from(new Set([...primarySubjects, ...standardSubjects]));
                subContainer.innerHTML = orderedSubjects.map((s, idx) => `
                    <label class="inline-flex items-center space-x-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg border text-xs font-medium cursor-pointer hover:bg-blue-50">
                        <input type="checkbox" name="t-sub-check" id="t-sub-${idx}" value="${escapeHtml(s)}" class="rounded text-blue-900">
                        <span>${escapeHtml(s)}</span>
                    </label>
                `).join('');
            }
        }

        function refreshDropdowns() {
            const allowedClasses = getAllowedClasses();
            const isAdmin = currentUser && currentUser.role === 'admin';

            const classSelectIds = [
                's-class',
                'grading-class-filter',
                'history-class-filter',
                'attendance-class-filter',
                'edit-student-class-filter',
                'perf-class-filter',
                'ht-item-class'
            ];

            classSelectIds.forEach(id => {
                const sel = document.getElementById(id);
                if (!sel) return;
                const previousVal = sel.value;

                if (id === 'edit-student-class-filter' && isAdmin) {
                    const options = ['<option value="ALL">All Classes</option>']
                        .concat(classesData.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`));
                    sel.innerHTML = options.join('');
                    sel.value = previousVal && Array.from(sel.options).some(o => o.value === previousVal) ? previousVal : 'ALL';
                    return;
                }

                const listToUse = isAdmin ? classesData : allowedClasses;
                sel.innerHTML = listToUse.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');

                if (previousVal && listToUse.includes(previousVal)) {
                    sel.value = previousVal;
                } else if (listToUse.length > 0) {
                    sel.value = listToUse[0];
                }
            });

            onGradingClassChange();
            renderBillingTab();
        }

        function onGradingClassChange() {
            const classSel = document.getElementById('grading-class-filter');
            const subSel = document.getElementById('grading-subject-filter');
            const descEl = document.getElementById('assessment-mode-description');
            if (!classSel || !subSel) return;

            const selectedClass = classSel.value || classesData[0];
            const classSubjects = getSubjectsForClass(selectedClass);
            const allowedSubjects = getAllowedSubjects(selectedClass);

            const filteredSubjects = (currentUser && currentUser.role === 'admin')
                ? classSubjects
                : classSubjects.filter(s => isSubjectAllowed(s, selectedClass));

            const finalSubjects = filteredSubjects.length > 0
                ? filteredSubjects
                : (allowedSubjects.length > 0 ? allowedSubjects : classSubjects);

            const prevSub = subSel.value;
            subSel.innerHTML = finalSubjects.map(s => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join('');
            if (prevSub && finalSubjects.includes(prevSub)) {
                subSel.value = prevSub;
            } else if (finalSubjects.length > 0) {
                subSel.value = finalSubjects[0];
            }

            if (descEl) {
                if (UPPER_PRIMARY_CLASSES.includes(normalizeClassLabel(selectedClass))) {
                    descEl.innerText = `${selectedClass}: Subject Teaching Mode (${finalSubjects.join(', ') || 'Assigned Subjects'}).`;
                } else {
                    descEl.innerText = `${selectedClass}: Class Teaching Mode (${finalSubjects.length} subjects).`;
                }
            }

            renderGradingTable();
        }

        function updateTeacherListUI() {
            const container = document.getElementById('teachers-list-container');
            if (!container) return;
            if (!Array.isArray(teachersList) || teachersList.length === 0) {
                container.innerHTML = `<p class="text-xs text-slate-400 italic">No teachers registered yet.</p>`;
                return;
            }
            container.innerHTML = teachersList.map((t, idx) => {
                const nt = normalizeTeacherRecord(t);
                return `
                    <div class="p-3 bg-slate-50 border rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-xs">
                        <div>
                            <strong class="text-blue-950 text-sm">${escapeHtml(nt.name)}</strong>
                            <span class="text-slate-500 ml-2">(${escapeHtml(nt.email || 'No email')})</span>
                            <p class="text-slate-700 font-semibold mt-0.5">${escapeHtml(nt.assignment)}</p>
                        </div>
                        <button type="button" onclick="removeTeacher(${idx})" class="px-3 py-1.5 bg-red-100 hover:bg-red-200 text-red-800 font-bold rounded-lg">Remove</button>
                    </div>
                `;
            }).join('');
        }

        async function removeTeacher(idx) {
            const target = teachersList[idx];
            if (!target) return;
            if (!confirm(`Remove teacher "${target.name}"?`)) return;
            try {
                if (target.id) {
                    await supabaseClient.from('teachers').delete().eq('id', target.id);
                }
            } catch (e) {}
            teachersList.splice(idx, 1);
            updateTeacherListUI();
        }

        function updateAdminListUI() {
            const container = document.getElementById('admins-list-container');
            if (!container) return;
            if (!Array.isArray(adminsList) || adminsList.length === 0) {
                container.innerHTML = `<p class="text-xs text-slate-400 italic">No admins registered yet.</p>`;
                return;
            }
            container.innerHTML = adminsList.map((a, idx) => `
                <div class="p-3 bg-slate-50 border rounded-xl flex justify-between items-center text-xs">
                    <div>
                        <strong class="text-blue-950 text-sm">${escapeHtml(a.name)}</strong>
                        <span class="text-slate-600 ml-2">(${escapeHtml(a.email)})</span>
                    </div>
                    ${idx > 0 ? `<button type="button" onclick="removeAdmin(${idx})" class="px-3 py-1.5 bg-red-100 hover:bg-red-200 text-red-800 font-bold rounded-lg">Remove</button>` : `<span class="text-[11px] font-bold text-amber-800 bg-amber-100 px-2 py-1 rounded">Primary Admin</span>`}
                </div>
            `).join('');
        }

        async function removeAdmin(idx) {
            const target = adminsList[idx];
            if (!target || idx === 0) return;
            if (!confirm(`Remove administrator "${target.name}"?`)) return;
            try {
                if (target.id) {
                    await supabaseClient.from('admins').delete().eq('id', target.id);
                }
            } catch (e) {}
            adminsList.splice(idx, 1);
            updateAdminListUI();
        }

        document.getElementById('teacher-form')?.addEventListener('submit', async function (e) {
            e.preventDefault();
            const name = document.getElementById('t-name').value.trim();
            const email = document.getElementById('t-email').value.trim();
            const password = document.getElementById('t-password').value.trim();
            const phone = document.getElementById('t-phone').value.trim();

            const selectedClasses = Array.from(document.querySelectorAll('input[name="t-class-check"]:checked')).map(cb => cb.value);
            const selectedSubjects = Array.from(document.querySelectorAll('input[name="t-sub-check"]:checked')).map(cb => cb.value);

            if (!name || !email || !password) {
                alert('Please fill Name, Email, and Password.');
                return;
            }

            const finalClasses = selectedClasses.length > 0 ? selectedClasses : [...classesData];
            const assignmentLabel = `${finalClasses.join(', ')} (${selectedSubjects.length > 0 ? selectedSubjects.join(', ') : 'All Subjects'})`;

            const newTeacherObj = normalizeTeacherRecord({
                id: Date.now(),
                name,
                full_name: name,
                email,
                password,
                phone,
                assignment: assignmentLabel,
                teacherClass: finalClasses,
                teacherSubjects: selectedSubjects
            });

            try {
                const { data, error } = await supabaseClient.from('teachers').insert([{
                    name: newTeacherObj.name,
                    email: newTeacherObj.email,
                    password: newTeacherObj.password,
                    phone: newTeacherObj.phone || null,
                    assignment: newTeacherObj.assignment,
                    assigned_classes: newTeacherObj.teacherClass,
                    assigned_subjects: newTeacherObj.teacherSubjects
                }]).select();
                if (!error && Array.isArray(data) && data[0]) {
                    newTeacherObj.id = data[0].id;
                }
            } catch (err) {}

            teachersList.push(newTeacherObj);
            updateTeacherListUI();
            this.reset();
            alert(`Teacher "${name}" registered successfully!`);
        });

        document.getElementById('admin-reg-form')?.addEventListener('submit', async function (e) {
            e.preventDefault();
            const name = document.getElementById('a-name').value.trim();
            const email = document.getElementById('a-email').value.trim();
            const password = document.getElementById('a-password').value.trim();
            const phone = document.getElementById('a-phone').value.trim();

            if (!name || !email || !password) {
                alert('Please fill Name, Email, and Password.');
                return;
            }

            const newAdmin = {
                id: Date.now(),
                name,
                email,
                password,
                phone
            };

            try {
                const { data, error } = await supabaseClient.from('admins').insert([{
                    name: newAdmin.name,
                    email: newAdmin.email,
                    password: newAdmin.password,
                    phone: newAdmin.phone || null
                }]).select();
                if (!error && Array.isArray(data) && data[0]) {
                    newAdmin.id = data[0].id;
                }
            } catch (err) {}

            adminsList.push(newAdmin);
            updateAdminListUI();
            this.reset();
            alert(`Administrator "${name}" registered successfully!`);
        });

        async function fetchCloudSettings() {
            try {
                const { data, error } = await supabaseClient.from('school_settings').select('*');
                if (!error && Array.isArray(data)) {
                    data.forEach(row => {
                        if (row.key === 'portal_locked') portalLocked = row.value === 'true' || row.value === true;
                        if (row.key === 'announcement_text' && row.value) globalAnnouncementText = row.value;
                        if (row.key === 'announcement_img' && row.value) globalAnnouncementImgUrl = row.value;
                        if (row.key === 'gemini_key' && row.value) storedGeminiKey = row.value;
                        if (row.key === 'active_theme' && row.value) activeThemeColor = row.value;
                        if (row.key === 'active_animation' && row.value) {
                            activeLoginAnimation = String(row.value);
                            localStorage.setItem('wps_active_animation', activeLoginAnimation);
                        }
                        if (row.key === 'global_reopening_date' && row.value) {
                            globalReopeningDate = String(row.value);
                            localStorage.setItem('wps_global_reopening_date', globalReopeningDate);
                        }
                        if (row.key === 'fee_categories' && row.value) {
                            try {
                                const parsedCats = typeof row.value === 'string' ? JSON.parse(row.value) : row.value;
                                if (Array.isArray(parsedCats) && parsedCats.length > 0) {
                                    feeCategories = parsedCats;
                                    localStorage.setItem('wps_fee_categories', JSON.stringify(feeCategories));
                                }
                            } catch (_) {}
                        }
                        if (row.key === 'classes_data' && row.value) {
                            try {
                                const parsedClasses = typeof row.value === 'string' ? JSON.parse(row.value) : row.value;
                                if (Array.isArray(parsedClasses) && parsedClasses.length > 0) {
                                    classesData = parsedClasses;
                                    localStorage.setItem('wps_classes_data', JSON.stringify(classesData));
                                }
                            } catch (_) {}
                        }
                        if (row.key === 'school_profile' && row.value) {
                            try {
                                const parsedProf = typeof row.value === 'string' ? JSON.parse(row.value) : row.value;
                                if (parsedProf && typeof parsedProf === 'object') {
                                    schoolProfile = {
                                        name: parsedProf.name || schoolProfile.name,
                                        location: parsedProf.location || schoolProfile.location,
                                        motto: parsedProf.motto || schoolProfile.motto
                                    };
                                    localStorage.setItem('wps_school_profile', JSON.stringify(schoolProfile));
                                }
                            } catch (_) {}
                        }
                        if (row.key === 'timetable_text' && row.value) {
                            timetableText = String(row.value);
                            localStorage.setItem('wps_timetable_text', timetableText);
                        }
                        if (row.key === 'headteacher_class_items' && row.value) {
                            try {
                                const parsedHt = typeof row.value === 'string' ? JSON.parse(row.value) : row.value;
                                if (parsedHt && typeof parsedHt === 'object') {
                                    headteacherClassItems = parsedHt;
                                    localStorage.setItem('wps_ht_class_items', JSON.stringify(headteacherClassItems));
                                }
                            } catch (_) {}
                        }
                    });
                }
            } catch (e) {}

            const reInput = document.getElementById('admin-global-reopening-date');
            if (reInput) reInput.value = globalReopeningDate;

            applyLoginAnimation(activeLoginAnimation);
            applyProfileToUI();
            setTheme(activeThemeColor);
            updatePortalLockUI();
            refreshDropdowns();
            renderBillingTab();
        }

        async function saveCloudSettings() {
            const updates = [
                { key: 'portal_locked', value: String(portalLocked) },
                { key: 'announcement_text', value: globalAnnouncementText },
                { key: 'announcement_img', value: globalAnnouncementImgUrl },
                { key: 'gemini_key', value: storedGeminiKey },
                { key: 'active_theme', value: activeThemeColor },
                { key: 'active_animation', value: activeLoginAnimation },
                { key: 'global_reopening_date', value: globalReopeningDate },
                { key: 'fee_categories', value: JSON.stringify(feeCategories) },
                { key: 'classes_data', value: JSON.stringify(classesData) },
                { key: 'school_profile', value: JSON.stringify(schoolProfile) },
                { key: 'timetable_text', value: timetableText },
                { key: 'headteacher_class_items', value: JSON.stringify(headteacherClassItems) }
            ];
            for (const item of updates) {
                try {
                    await supabaseClient.from('school_settings').upsert(item, { onConflict: 'key' });
                } catch (e) {}
            }
        }

        async function fetchStudentsFromCloud() {
            try {
                const { data, error } = await supabaseClient.from('students').select('*').order('id', { ascending: true });
                if (!error && Array.isArray(data) && data.length > 0) {
                    studentsData = data.map(s => ({
                        ...s,
                        class: normalizeClassLabel(s.class),
                        subjectsData: s.subjectsData && typeof s.subjectsData === 'object' ? s.subjectsData : {},
                        arrearsFee: toSafeNumber(s.arrearsFee, 0),
                        tuitionFee: toSafeNumber(s.tuitionFee, 250),
                        printingFee: toSafeNumber(s.printingFee, 25),
                        ptaFee: toSafeNumber(s.ptaFee, 5),
                        otherFee: toSafeNumber(s.otherFee, 20),
                        attendanceMade: toSafeNumber(s.attendanceMade, 65),
                        attendanceTotal: toSafeNumber(s.attendanceTotal, 70),
                        admission_fee_paid: s.admission_fee_paid !== false,
                        active_status: s.active_status || 'active'
                    }));
                }
            } catch (e) {}
        }

        async function fetchTeachersAndAdminsFromCloud() {
            try {
                const { data: tData, error: tErr } = await supabaseClient.from('teachers').select('*');
                if (!tErr && Array.isArray(tData) && tData.length > 0) {
                    teachersList = tData.map(normalizeTeacherRecord);
                } else {
                    teachersList = teachersList.map(normalizeTeacherRecord);
                }
            } catch (e) {
                teachersList = teachersList.map(normalizeTeacherRecord);
            }

            try {
                const { data: aData, error: aErr } = await supabaseClient.from('admins').select('*');
                if (!aErr && Array.isArray(aData) && aData.length > 0) {
                    adminsList = aData;
                }
            } catch (e) {}

            updateTeacherListUI();
            updateAdminListUI();
        }

        async function fetchGalleryAndLMSFromCloud() {
            try {
                const { data: gData, error: gErr } = await supabaseClient.from('gallery_photos').select('*').order('id', { ascending: false });
                if (!gErr && Array.isArray(gData)) {
                    galleryPhotos = gData;
                    renderGallery();
                }
            } catch (e) {}

            try {
                const { data: lData, error: lErr } = await supabaseClient.from('lms_documents').select('*').order('id', { ascending: false });
                if (!lErr && Array.isArray(lData)) {
                    lmsDocuments = lData;
                    renderLMSDocuments();
                }
            } catch (e) {}
        }

        async function initApp() {
            await fetchCloudSettings();
            await fetchTeachersAndAdminsFromCloud();
            await fetchStudentsFromCloud();
            await fetchBillsAndPayments();
            await fetchGalleryAndLMSFromCloud();

            refreshTeacherAssignmentCheckboxes();
            refreshDropdowns();
            initEnglishLibrary();
            onGesClassChange();
            renderHeadteacherItemsPreview();
            renderAll();
        }

        document.addEventListener('DOMContentLoaded', () => {
            initApp();
        });

        document.getElementById('login-form').addEventListener('submit', async function (e) {
            e.preventDefault();
            await fetchCloudSettings();
            await fetchTeachersAndAdminsFromCloud();
            await fetchStudentsFromCloud();
            await fetchBillsAndPayments();

            const role = document.getElementById('login-role').value;
            const userInput = document.getElementById('login-user').value.trim().toLowerCase();
            const passInput = document.getElementById('login-pass').value.trim();

            if (role === 'admin') {
                const matchedAdmin = adminsList.find(a =>
                    (a.email.toLowerCase() === userInput || a.name.toLowerCase() === userInput) &&
                    a.password === passInput
                );
                if (matchedAdmin) {
                    currentUser = { role: 'admin', name: matchedAdmin.name, email: matchedAdmin.email };
                    showDashboard();
                    return;
                }
                alert("Invalid Headmaster/Admin credentials.");
                return;
            }

            if (portalLocked) {
                alert("The teacher portal is currently locked by the Headmaster/Administrator for system maintenance or grade updates. Please try again later.");
                return;
            }

            const matchedTeacherRaw = teachersList.find(t =>
                (t.email.toLowerCase() === userInput || t.name.toLowerCase() === userInput) &&
                t.password === passInput
            );

            if (matchedTeacherRaw) {
                const nt = normalizeTeacherRecord(matchedTeacherRaw);
                currentUser = {
                    role: 'teacher',
                    name: nt.name,
                    email: nt.email,
                    assignment: nt.assignment,
                    teacherClass: nt.teacherClass,
                    teacherSubjects: nt.teacherSubjects
                };
                showDashboard();
                return;
            }

            alert("Invalid Teacher credentials. Please check your email/name and password.");
        });

        function openPasswordResetModal() {
            document.getElementById('password-reset-modal').classList.remove('hidden');
        }
        function closePasswordResetModal() {
            document.getElementById('password-reset-modal').classList.add('hidden');
            document.getElementById('reset-email-input').value = '';
        }
        function submitPasswordResetRequest() {
            const val = document.getElementById('reset-email-input').value.trim();
            if (!val) { alert('Please enter your email or username.'); return; }
            alert(`Password reset request sent for "${val}". Please contact the Headmaster / Admin at Assorko-Essaman.`);
            closePasswordResetModal();
        }
        function openAccountRecoveryModal() {
            document.getElementById('account-recovery-modal').classList.remove('hidden');
        }
        function closeAccountRecoveryModal() {
            document.getElementById('account-recovery-modal').classList.add('hidden');
        }

        function showDashboard() {
            stopStoryAudio();
            document.getElementById('auth-screen').classList.add('hidden');
            document.getElementById('app-shell').classList.remove('hidden');
            document.getElementById('welcome-name').innerText = currentUser.name;
            document.getElementById('user-badge').innerText = `${currentUser.role.toUpperCase()} • ${currentUser.name}`;

            const adminNav = document.getElementById('admin-nav-section');
            const teacherNav = document.getElementById('teacher-nav-section');
            const adminLmsUpload = document.getElementById('admin-lms-upload-section');
            const adminGeminiSection = document.getElementById('admin-gemini-section');
            const lmsRoleBadge = document.getElementById('lms-role-badge');
            const computePosBtn = document.getElementById('admin-compute-positions-btn');
            const adminReopenBox = document.getElementById('admin-reopening-date-box');

            if (currentUser.role === 'admin') {
                adminNav.classList.remove('hidden');
                teacherNav.classList.add('hidden');
                if (adminLmsUpload) adminLmsUpload.classList.remove('hidden');
                if (adminGeminiSection) adminGeminiSection.classList.remove('hidden');
                if (lmsRoleBadge) {
                    lmsRoleBadge.innerText = 'Admin Edit Mode Active';
                    lmsRoleBadge.className = 'px-3 py-1 bg-amber-100 text-amber-900 text-xs font-bold rounded-full';
                }
                if (computePosBtn) computePosBtn.classList.remove('hidden');
                if (adminReopenBox) adminReopenBox.classList.remove('hidden');
            } else {
                adminNav.classList.add('hidden');
                teacherNav.classList.remove('hidden');
                if (adminLmsUpload) adminLmsUpload.classList.add('hidden');
                if (adminGeminiSection) adminGeminiSection.classList.add('hidden');
                if (lmsRoleBadge) {
                    lmsRoleBadge.innerText = 'Teacher Read & Download Mode';
                    lmsRoleBadge.className = 'px-3 py-1 bg-blue-100 text-blue-900 text-xs font-bold rounded-full';
                }
                if (computePosBtn) computePosBtn.classList.add('hidden');
                if (adminReopenBox) adminReopenBox.classList.add('hidden');
            }

            refreshDropdowns();
            renderAll();
            openAnnouncementPopupIfNeeded();
        }

        function openAnnouncementPopupIfNeeded() {
            const modal = document.getElementById('announcement-modal');
            const textEl = document.getElementById('modal-announcement-text');
            const imgContainer = document.getElementById('modal-announcement-image-container');
            const imgEl = document.getElementById('modal-announcement-img');

            textEl.innerText = globalAnnouncementText;
            if (globalAnnouncementImgUrl) {
                imgEl.src = globalAnnouncementImgUrl;
                imgContainer.classList.remove('hidden');
            } else {
                imgContainer.classList.add('hidden');
            }
            modal.classList.remove('hidden');
        }

        function closeAnnouncementModal() {
            document.getElementById('announcement-modal').classList.add('hidden');
        }

        function logout() {
            stopStoryAudio();
            currentUser = null;
            document.getElementById('app-shell').classList.add('hidden');
            document.getElementById('auth-screen').classList.remove('hidden');
            document.getElementById('login-pass').value = '';
            applyLoginAnimation(activeLoginAnimation);
        }

        function switchTab(tabName) {
            if (tabName !== 'english-library') {
                stopStoryAudio();
            }

            const adminOnlyTabs = ['billing', 'headteacher-items', 'holiday', 'students', 'teachers', 'admins', 'classes', 'announcements', 'gallery', 'admin-themes', 'profile'];
            if (adminOnlyTabs.includes(tabName) && (!currentUser || currentUser.role !== 'admin')) {
                alert('Access Denied: Administrator privileges are required to view this section.');
                return;
            }

            const allTabs = [
                'dashboard', 'billing', 'headteacher-items', 'holiday', 'performance',
                'assessment', 'strengths', 'history', 'lms', 'resource-hub',
                'english-library', 'ai-copilot', 'attendance', 'timetable',
                'classes', 'students', 'teachers', 'admins', 'announcements',
                'gallery', 'admin-themes', 'teacher-gallery', 'teacher-announcements', 'profile'
            ];
            allTabs.forEach(t => {
                const el = document.getElementById(`tab-${t}`);
                if (el) el.classList.add('hidden');
            });

            const target = document.getElementById(`tab-${tabName}`);
            if (target) target.classList.remove('hidden');

            refreshDropdowns();
            if (tabName === 'dashboard') renderCharts();
            if (tabName === 'billing') renderBillingTab();
            if (tabName === 'headteacher-items') renderHeadteacherItemsPreview();
            if (tabName === 'holiday') renderHolidayTab();
            if (tabName === 'performance') renderPerformanceTab();
            if (tabName === 'assessment') renderGradingTable();
            if (tabName === 'strengths') populateStrengthsDropdown();
            if (tabName === 'history') renderHistoryView();
            if (tabName === 'attendance') renderAttendanceRegister();
            if (tabName === 'students') renderEditStudentsTable();
            if (tabName === 'resource-hub') renderGesResourceContent();
            if (tabName === 'english-library') loadLibraryStory();
            if (tabName === 'teachers') updateTeacherListUI();
            if (tabName === 'admins') updateAdminListUI();
        }

        function updatePortalLockUI() {
            const label = document.getElementById('portal-lock-status-label');
            const btn = document.getElementById('portal-lock-btn');
            if (!label || !btn) return;
            if (portalLocked) {
                label.innerText = 'LOCKED (Teachers cannot log in)';
                label.className = 'text-red-700 font-black';
                btn.innerText = 'Unlock Portal for Teachers';
                btn.className = 'px-5 py-2.5 bg-emerald-700 text-white font-bold text-xs rounded-xl shadow hover:bg-emerald-800 transition';
            } else {
                label.innerText = 'Unlocked (Teachers can log in)';
                label.className = 'text-emerald-700 font-bold';
                btn.innerText = 'Lock Portal for Teachers';
                btn.className = 'px-5 py-2.5 bg-red-700 text-white font-bold text-xs rounded-xl shadow hover:bg-red-800 transition';
            }
        }

        async function togglePortalLock() {
            portalLocked = !portalLocked;
            updatePortalLockUI();
            await saveCloudSettings();
            alert(portalLocked ? 'Portal is now LOCKED for teachers.' : 'Portal is now UNLOCKED for teachers.');
        }

        async function postAnnouncement() {
            const textVal = document.getElementById('announcement-text').value.trim();
            const photoInput = document.getElementById('announcement-photo-input');
            if (textVal) globalAnnouncementText = textVal;

            const processAndSave = async (imgDataUrl) => {
                if (imgDataUrl) {
                    globalAnnouncementImgUrl = imgDataUrl;
                    try {
                        const { data, error } = await supabaseClient.from('gallery_photos').insert([{
                            url: imgDataUrl,
                            title: `Announcement Photo (${new Date().toLocaleDateString()})`
                        }]).select();
                        if (!error && Array.isArray(data) && data[0]) {
                            galleryPhotos.unshift(data[0]);
                        } else {
                            galleryPhotos.unshift({ id: Date.now(), url: imgDataUrl, title: 'Announcement Photo' });
                        }
                        renderGallery();
                    } catch (e) {}
                }
                await saveCloudSettings();
                const tAnnounce = document.getElementById('teacher-announcement-display');
                if (tAnnounce) tAnnounce.innerText = globalAnnouncementText;
                const tImgBox = document.getElementById('teacher-announcement-image-display');
                const tImg = document.getElementById('teacher-announcement-img-preview');
                if (globalAnnouncementImgUrl && tImgBox && tImg) {
                    tImg.src = globalAnnouncementImgUrl;
                    tImgBox.classList.remove('hidden');
                }
                alert('Announcement and photo published to cloud!');
            };

            if (photoInput && photoInput.files && photoInput.files[0]) {
                const file = photoInput.files[0];
                const reader = new FileReader();
                reader.onload = async (ev) => {
                    const dataUrl = await compressImageDataUrl(ev.target.result, 700, 0.72);
                    await processAndSave(dataUrl);
                    photoInput.value = '';
                };
                reader.readAsDataURL(file);
            } else {
                await processAndSave(null);
            }
        }

        function setTheme(themeName) {
            activeThemeColor = themeName || 'navy';
            const header = document.getElementById('theme-header');
            if (!header) return;
            const palette = {
                navy: 'bg-blue-950 text-white border-amber-500',
                independence: 'bg-gradient-to-r from-red-800 via-amber-500 to-emerald-800 text-white border-white',
                constitution: 'bg-amber-950 text-amber-100 border-amber-400',
                farmers: 'bg-emerald-900 text-white border-amber-400',
                christmas: 'bg-gradient-to-r from-red-800 to-emerald-900 text-white border-amber-300',
                slate: 'bg-slate-800 text-white border-slate-400'
            };
            const classesToApply = palette[activeThemeColor] || palette.navy;
            header.className = `app-header ${classesToApply} shadow-md px-6 py-3 flex justify-between items-center no-print border-b-2 transition-colors duration-300`;
            if (currentUser && currentUser.role === 'admin') {
                saveCloudSettings();
            }
        }

        function exportThemeJson() {
            const payload = JSON.stringify({
                activeThemeColor,
                activeLoginAnimation,
                schoolProfile,
                feeCategories
            }, null, 2);
            const blob = new Blob([payload], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'wesley_prep_theme.json';
            a.click();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
        }

        function importThemeJson(event) {
            const file = event.target.files?.[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = async (ev) => {
                try {
                    const parsed = JSON.parse(ev.target.result);
                    if (parsed.activeThemeColor) setTheme(parsed.activeThemeColor);
                    if (parsed.activeLoginAnimation) applyLoginAnimation(parsed.activeLoginAnimation);
                    if (parsed.schoolProfile) {
                        schoolProfile = { ...schoolProfile, ...parsed.schoolProfile };
                        localStorage.setItem('wps_school_profile', JSON.stringify(schoolProfile));
                        applyProfileToUI();
                    }
                    if (Array.isArray(parsed.feeCategories) && parsed.feeCategories.length > 0) {
                        feeCategories = parsed.feeCategories;
                        localStorage.setItem('wps_fee_categories', JSON.stringify(feeCategories));
                        renderFeeCategories();
                    }
                    await saveCloudSettings();
                    alert('Theme configuration imported and saved!');
                } catch (err) {
                    alert('Invalid JSON file.');
                }
            };
            reader.readAsText(file);
        }

        async function saveSchoolProfile() {
            const nameVal = document.getElementById('profile-school-name').value.trim() || 'Wesley Preparatory School';
            const locVal = document.getElementById('profile-school-location').value.trim() || 'Assorko-Essaman';
            const mottoVal = document.getElementById('profile-school-motto').value.trim() || 'Knowledge and Integrity';

            schoolProfile = { name: nameVal, location: locVal, motto: mottoVal };
            localStorage.setItem('wps_school_profile', JSON.stringify(schoolProfile));
            applyProfileToUI();
            await saveCloudSettings();
            alert('School profile and branding saved!');
        }

        function editTimetable() {
            const nextSchedule = prompt('Enter updated school timetable schedule:', timetableText);
            if (nextSchedule !== null && nextSchedule.trim() !== '') {
                timetableText = nextSchedule.trim();
                localStorage.setItem('wps_timetable_text', timetableText);
                const el = document.getElementById('timetable-display');
                if (el) el.innerText = timetableText;
                saveCloudSettings();
            }
        }

        function addClass() {
            const input = document.getElementById('new-class-input');
            const val = input.value.trim();
            if (!val) return;
            if (!classesData.includes(val)) {
                classesData.push(val);
                localStorage.setItem('wps_classes_data', JSON.stringify(classesData));
                renderClassesList();
                refreshDropdowns();
                saveCloudSettings();
            }
            input.value = '';
        }

        function renderClassesList() {
            const container = document.getElementById('classes-list-container');
            if (!container) return;
            container.innerHTML = classesData.map((c, idx) => `
                <span class="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-950 border border-blue-200 rounded-xl text-xs font-bold">
                    <span>${escapeHtml(c)}</span>
                    <button type="button" onclick="removeClass(${idx})" class="text-red-700 hover:text-red-900 font-black">×</button>
                </span>
            `).join('');
        }

        function removeClass(idx) {
            if (!confirm(`Remove class "${classesData[idx]}" from the system?`)) return;
            classesData.splice(idx, 1);
            localStorage.setItem('wps_classes_data', JSON.stringify(classesData));
            renderClassesList();
            refreshDropdowns();
            saveCloudSettings();
        }

        function compressImageDataUrl(dataUrl, maxWidth = 480, quality = 0.72) {
            return new Promise((resolve) => {
                const img = new Image();
                img.onload = () => {
                    let w = img.width;
                    let h = img.height;
                    if (w > maxWidth) {
                        h = Math.round((h * maxWidth) / w);
                        w = maxWidth;
                    }
                    const canvas = document.createElement('canvas');
                    canvas.width = w;
                    canvas.height = h;
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0, w, h);
                    try {
                        resolve(canvas.toDataURL('image/jpeg', quality));
                    } catch (e) {
                        resolve(dataUrl);
                    }
                };
                img.onerror = () => resolve(dataUrl);
                img.src = dataUrl;
            });
        }

        document.getElementById('student-form').addEventListener('submit', async function (e) {
            e.preventDefault();
            const name = document.getElementById('s-name').value.trim();
            const cls = document.getElementById('s-class').value;
            const gender = document.getElementById('s-gender').value;
            const photoInput = document.getElementById('s-photo');
            if (!name) return;

            const saveStudentRecord = async (photoBase64) => {
                const newStudentObj = {
                    name: name,
                    class: cls,
                    gender: gender,
                    photo: photoBase64 || null,
                    subjectsData: {},
                    arrearsFee: 0,
                    tuitionFee: 250,
                    printingFee: 25,
                    ptaFee: 5,
                    otherFee: 20,
                    attendanceMade: 65,
                    attendanceTotal: 70,
                    admission_date: new Date().toISOString().slice(0, 10),
                    admission_fee_paid: false,
                    last_active_year: '2026',
                    last_active_term: 'Term 1',
                    active_status: 'active'
                };

                try {
                    const { data, error } = await supabaseClient.from('students').insert([newStudentObj]).select();
                    if (!error && Array.isArray(data) && data[0]) {
                        newStudentObj.id = data[0].id;
                    } else {
                        newStudentObj.id = Date.now();
                    }
                } catch (err) {
                    newStudentObj.id = Date.now();
                }

                studentsData.push(newStudentObj);
                renderAll();
                this.reset();
                alert(`Student "${name}" enrolled in ${cls}!`);
            };

            if (photoInput && photoInput.files && photoInput.files[0]) {
                const reader = new FileReader();
                reader.onload = async (ev) => {
                    const compressed = await compressImageDataUrl(ev.target.result, 420, 0.72);
                    await saveStudentRecord(compressed);
                };
                reader.readAsDataURL(photoInput.files[0]);
            } else {
                await saveStudentRecord(null);
            }
        });

        function renderEditStudentsTable() {
            const tbody = document.getElementById('edit-students-table-body');
            if (!tbody) return;

            const filterVal = document.getElementById('edit-student-class-filter')?.value || 'ALL';
            const list = filterVal === 'ALL'
                ? studentsData
                : studentsData.filter(s => s.class === filterVal);

            if (!list.length) {
                tbody.innerHTML = `<tr><td colspan="7" class="p-6 text-center text-slate-400 italic">No students match this filter.</td></tr>`;
                return;
            }

            tbody.innerHTML = list.map(s => {
                const isInactive = (s.active_status || 'active').toLowerCase() === 'inactive';
                const photoCell = s.photo
                    ? `<img src="${escapeHtml(s.photo)}" alt="${escapeHtml(s.name)}" class="w-10 h-10 rounded-full object-cover mx-auto border">`
                    : `<div class="w-10 h-10 rounded-full bg-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center mx-auto">${escapeHtml(s.name.charAt(0))}</div>`;

                return `
                    <tr class="hover:bg-slate-50">
                        <td class="p-2.5 text-center">${photoCell}</td>
                        <td class="p-2.5 font-bold text-slate-900">${escapeHtml(s.name)}</td>
                        <td class="p-2.5 font-semibold text-blue-950">${escapeHtml(s.class)}</td>
                        <td class="p-2.5">${escapeHtml(s.gender)}</td>
                        <td class="p-2.5">
                            <span class="px-2.5 py-1 rounded-full text-[10px] font-black ${isInactive ? 'bg-red-100 text-red-900' : 'bg-emerald-100 text-emerald-900'}">
                                ${isInactive ? 'INACTIVE' : 'ACTIVE'}
                            </span>
                        </td>
                        <td class="p-2.5">
                            <input type="file" accept="image/*" onchange="updateStudentPhoto('${escapeHtml(s.id)}', this)" class="text-[11px] w-40">
                        </td>
                        <td class="p-2.5 text-center space-x-1 whitespace-nowrap">
                            ${!isInactive
                                ? `<button type="button" onclick="deactivateStudent('${escapeHtml(s.id)}')" class="px-2.5 py-1 bg-amber-600 hover:bg-amber-700 text-white text-[11px] font-bold rounded-lg">Inactive</button>`
                                : `<button type="button" onclick="markStudentActive('${escapeHtml(s.id)}')" class="px-2.5 py-1 bg-emerald-700 hover:bg-emerald-800 text-white text-[11px] font-bold rounded-lg">Activate</button>`
                            }
                            <button type="button" onclick="discardStudent('${escapeHtml(s.id)}')" class="px-2.5 py-1 bg-red-700 hover:bg-red-800 text-white text-[11px] font-bold rounded-lg">Delete</button>
                        </td>
                    </tr>
                `;
            }).join('');
        }

        function updateStudentPhoto(studentId, inputEl) {
            const file = inputEl?.files?.[0];
            if (!file) return;
            const student = studentsData.find(s => String(s.id) === String(studentId));
            if (!student) return;

            const reader = new FileReader();
            reader.onload = async (ev) => {
                const compressed = await compressImageDataUrl(ev.target.result, 420, 0.72);
                student.photo = compressed;
                try {
                    const parsedId = !isNaN(student.id) ? Number(student.id) : student.id;
                    await supabaseClient.from('students').update({ photo: compressed }).eq('id', parsedId);
                } catch (e) {}
                renderAll();
                alert(`Photo updated for ${student.name}!`);
            };
            reader.readAsDataURL(file);
        }

        function renderGradingTable() {
            const tbody = document.getElementById('grading-table-body');
            if (!tbody) return;

            const selectedClass = document.getElementById('grading-class-filter')?.value || classesData[0];
            const selectedSubject = document.getElementById('grading-subject-filter')?.value || getSubjectsForClass(selectedClass)[0];
            const selectedYear = document.getElementById('grading-year-filter')?.value.trim() || '2026';
            const selectedTerm = document.getElementById('grading-term-filter')?.value || 'Term 1';

            const metaEl = document.getElementById('sba-print-meta');
            if (metaEl) {
                metaEl.innerText = `CLASS: ${selectedClass} • SUBJECT: ${selectedSubject} • TERM: ${selectedTerm} • YEAR: ${selectedYear}`;
            }

            if (!isClassAllowed(selectedClass) || !isSubjectAllowed(selectedSubject, selectedClass)) {
                tbody.innerHTML = `<tr><td colspan="12" class="p-6 text-center text-red-600 font-bold">You are not assigned to grade ${escapeHtml(selectedSubject)} in ${escapeHtml(selectedClass)}.</td></tr>`;
                return;
            }

            const activeStudents = getActiveStudents();
            const classStudents = activeStudents.filter(s => s.class === selectedClass);

            if (!classStudents.length) {
                tbody.innerHTML = `<tr><td colspan="12" class="p-6 text-center text-slate-400 italic">No active students found in ${escapeHtml(selectedClass)}.</td></tr>`;
                return;
            }

            tbody.innerHTML = classStudents.map(s => {
                const subObj = s.subjectsData?.[selectedYear]?.[selectedTerm]?.[selectedSubject] || {};
                const i1 = toSafeNumber(subObj.indTest1, '');
                const g1 = toSafeNumber(subObj.groupTest, '');
                const i2 = toSafeNumber(subObj.indTest2, '');
                const hw = toSafeNumber(subObj.homework, '');
                const ex = toSafeNumber(subObj.exam, '');

                const totalSba100 = (toSafeNumber(subObj.indTest1, 0) + toSafeNumber(subObj.groupTest, 0) + toSafeNumber(subObj.indTest2, 0) + toSafeNumber(subObj.homework, 0));
                const sba50 = (totalSba100 * 0.5).toFixed(1);
                const exam50 = (toSafeNumber(subObj.exam, 0) * 0.5).toFixed(1);
                const overall = (parseFloat(sba50) + parseFloat(exam50)).toFixed(1);

                return `
                    <tr data-student-id="${escapeHtml(s.id)}" class="hover:bg-slate-50 text-center">
                        <td class="p-2 text-left font-bold text-slate-900 whitespace-nowrap">${escapeHtml(s.name)}</td>
                        <td class="p-1.5"><input type="number" min="0" max="30" step="0.5" class="sba-i1 w-16 p-1 border rounded text-center font-semibold" value="${i1 === '' ? '' : i1}"></td>
                        <td class="p-1.5"><input type="number" min="0" max="20" step="0.5" class="sba-g1 w-16 p-1 border rounded text-center font-semibold" value="${g1 === '' ? '' : g1}"></td>
                        <td class="p-1.5"><input type="number" min="0" max="30" step="0.5" class="sba-i2 w-16 p-1 border rounded text-center font-semibold" value="${i2 === '' ? '' : i2}"></td>
                        <td class="p-1.5"><input type="number" min="0" max="20" step="0.5" class="sba-hw w-16 p-1 border rounded text-center font-semibold" value="${hw === '' ? '' : hw}"></td>
                        <td class="p-2 bg-blue-50 font-bold text-blue-950 sba-100">${totalSba100.toFixed(1)}</td>
                        <td class="p-2 bg-blue-100 font-bold text-blue-950 sba-50">${sba50}</td>
                        <td class="p-1.5"><input type="number" min="0" max="100" step="0.5" class="sba-ex w-16 p-1 border rounded text-center font-semibold" value="${ex === '' ? '' : ex}"></td>
                        <td class="p-2 bg-blue-100 font-bold text-blue-950 ex-50">${exam50}</td>
                        <td class="p-2 bg-amber-50 font-black text-slate-950 overall-total">${overall}</td>
                        <td class="p-2 font-bold grade-cell">${escapeHtml(subObj.grade || '--')}</td>
                        <td class="p-2 font-bold pos-cell">${escapeHtml(subObj.position || '--')}</td>
                    </tr>
                `;
            }).join('');
        }

        function computeGradeFromScore(score) {
            if (score >= 80) return 'A1 (Distinction)';
            if (score >= 70) return 'B2 (Very Good)';
            if (score >= 60) return 'C4 (Good)';
            if (score >= 50) return 'D7 (Credit)';
            if (score >= 40) return 'E8 (Pass)';
            return 'F9 (Fail)';
        }

        function formatOrdinal(n) {
            const mod100 = n % 100;
            if (mod100 >= 11 && mod100 <= 13) return `${n}th`;
            const mod10 = n % 10;
            if (mod10 === 1) return `${n}st`;
            if (mod10 === 2) return `${n}nd`;
            if (mod10 === 3) return `${n}rd`;
            return `${n}th`;
        }

        function calculateGrades() {
            const rows = Array.from(document.querySelectorAll('#grading-table-body tr[data-student-id]'));
            if (rows.length === 0) return;

            const computedList = rows.map(tr => {
                const i1 = toSafeNumber(tr.querySelector('.sba-i1')?.value, 0);
                const g1 = toSafeNumber(tr.querySelector('.sba-g1')?.value, 0);
                const i2 = toSafeNumber(tr.querySelector('.sba-i2')?.value, 0);
                const hw = toSafeNumber(tr.querySelector('.sba-hw')?.value, 0);
                const ex = toSafeNumber(tr.querySelector('.sba-ex')?.value, 0);

                const totalSba100 = i1 + g1 + i2 + hw;
                const sba50 = totalSba100 * 0.5;
                const exam50 = ex * 0.5;
                const overall = parseFloat((sba50 + exam50).toFixed(1));
                const grade = computeGradeFromScore(overall);

                tr.querySelector('.sba-100').innerText = totalSba100.toFixed(1);
                tr.querySelector('.sba-50').innerText = sba50.toFixed(1);
                tr.querySelector('.ex-50').innerText = exam50.toFixed(1);
                tr.querySelector('.overall-total').innerText = overall.toFixed(1);
                tr.querySelector('.grade-cell').innerText = grade;

                return {
                    tr,
                    studentId: tr.getAttribute('data-student-id'),
                    i1, g1, i2, hw, ex,
                    sba50, exam50, overall, grade
                };
            });

            computedList.sort((a, b) => b.overall - a.overall);
            computedList.forEach((item, idx) => {
                const posStr = formatOrdinal(idx + 1);
                item.posStr = posStr;
                item.tr.querySelector('.pos-cell').innerText = posStr;
            });

            const selectedClass = document.getElementById('grading-class-filter')?.value || classesData[0];
            const selectedSubject = document.getElementById('grading-subject-filter')?.value || getSubjectsForClass(selectedClass)[0];
            const selectedYear = document.getElementById('grading-year-filter')?.value.trim() || '2026';
            const selectedTerm = document.getElementById('grading-term-filter')?.value || 'Term 1';

            computedList.forEach(item => {
                const student = studentsData.find(s => String(s.id) === String(item.studentId));
                if (!student) return;
                if (!student.subjectsData) student.subjectsData = {};
                if (!student.subjectsData[selectedYear]) student.subjectsData[selectedYear] = {};
                if (!student.subjectsData[selectedYear][selectedTerm]) student.subjectsData[selectedYear][selectedTerm] = {};

                student.subjectsData[selectedYear][selectedTerm][selectedSubject] = {
                    indTest1: item.i1,
                    groupTest: item.g1,
                    indTest2: item.i2,
                    homework: item.hw,
                    exam: item.ex,
                    sba50: item.sba50,
                    exam50: item.exam50,
                    total: item.overall,
                    grade: item.grade,
                    position: item.posStr
                };
            });
        }

        function refreshSubmittedScores() {
            renderGradingTable();
            alert('Refreshed scores from latest saved data for editing.');
        }

        async function finalizeReports() {
            calculateGrades();
            const selectedClass = document.getElementById('grading-class-filter')?.value || classesData[0];
            const selectedSubject = document.getElementById('grading-subject-filter')?.value || getSubjectsForClass(selectedClass)[0];
            const selectedYear = document.getElementById('grading-year-filter')?.value.trim() || '2026';
            const selectedTerm = document.getElementById('grading-term-filter')?.value || 'Term 1';

            const classStudents = getActiveStudents().filter(s => s.class === selectedClass);
            for (const s of classStudents) {
                try {
                    const parsedId = !isNaN(s.id) ? Number(s.id) : s.id;
                    await supabaseClient.from('students').update({
                        subjectsData: s.subjectsData
                    }).eq('id', parsedId);
                } catch (e) {}
            }

            const hYear = document.getElementById('history-year-filter');
            const hClass = document.getElementById('history-class-filter');
            const hTerm = document.getElementById('history-term-filter');
            if (hYear) hYear.value = selectedYear;
            if (hClass) hClass.value = selectedClass;
            if (hTerm) hTerm.value = selectedTerm;

            renderHistoryView();
            switchTab('history');
            alert(`Assessment sheet for ${selectedClass} — ${selectedSubject} (${selectedTerm}, ${selectedYear}) finalized and saved!`);
        }

        function computeAndSaveClassPositions() {
            const yearStr = document.getElementById('history-year-filter')?.value.trim() || '2026';
            const className = document.getElementById('history-class-filter')?.value || classesData[0];
            const termStr = document.getElementById('history-term-filter')?.value || 'Term 1';

            const classStudents = getActiveStudents().filter(s => s.class === className);
            const subjectsList = getSubjectsForClass(className);

            const rankings = classStudents.map(s => {
                const tb = s.subjectsData?.[yearStr]?.[termStr] || {};
                let sumTotal = 0;
                subjectsList.forEach(sub => {
                    const obj = tb[sub];
                    if (obj) {
                        const sba100 = toSafeNumber(obj.indTest1, 0) + toSafeNumber(obj.groupTest, 0) + toSafeNumber(obj.indTest2, 0) + toSafeNumber(obj.homework, 0);
                        const tot = (sba100 * 0.5) + (toSafeNumber(obj.exam, 0) * 0.5);
                        sumTotal += tot;
                    }
                });
                return { student: s, sumTotal };
            });

            rankings.sort((a, b) => b.sumTotal - a.sumTotal);
            rankings.forEach((entry, idx) => {
                const posText = `${formatOrdinal(idx + 1)} of ${rankings.length}`;
                entry.student.overallPosition = posText;
                if (!entry.student.subjectsData) entry.student.subjectsData = {};
                if (!entry.student.subjectsData[yearStr]) entry.student.subjectsData[yearStr] = {};
                if (!entry.student.subjectsData[yearStr][termStr]) entry.student.subjectsData[yearStr][termStr] = {};
                entry.student.subjectsData[yearStr][termStr]._overallPosition = posText;
                entry.student.subjectsData[yearStr][termStr]._grandTotal = parseFloat(entry.sumTotal.toFixed(1));
            });

            renderHistoryView();
            alert(`Computed and ranked all ${rankings.length} students in ${className} (${termStr}, ${yearStr}) from 1st to ${formatOrdinal(rankings.length)}!`);
        }

        async function applyGlobalReopeningDateToAllReports() {
            const val = document.getElementById('admin-global-reopening-date')?.value.trim();
            if (!val) {
                alert('Please enter a valid reopening date.');
                return;
            }
            globalReopeningDate = val;
            localStorage.setItem('wps_global_reopening_date', globalReopeningDate);
            await saveCloudSettings();
            renderHistoryView();
            alert(`Reopening date "${globalReopeningDate}" has been set for all report cards across every class!`);
        }

        function renderHistoryView() {
            const container = document.getElementById('history-container');
            if (!container) return;

            const yearStr = document.getElementById('history-year-filter')?.value.trim() || '2026';
            const className = document.getElementById('history-class-filter')?.value || classesData[0];
            const termStr = document.getElementById('history-term-filter')?.value || 'Term 1';
            const includeCover = document.getElementById('include-cover-toggle')?.checked ?? true;
            const includePhotos = document.getElementById('include-photos-toggle')?.checked ?? true;

            if (!isClassAllowed(className)) {
                container.innerHTML = `<p class="text-red-600 font-bold p-4">Access restricted for ${escapeHtml(className)}.</p>`;
                return;
            }

            const activeStudents = getActiveStudents();
            const classStudents = activeStudents.filter(s => s.class === className);
            const subjectsList = getSubjectsForClass(className);
            const htNoteKey = `${yearStr}__${className}__${termStr}`;
            const classHtNote = headteacherClassItems[htNoteKey] || { remark: '', items: '' };

            if (!classStudents.length) {
                container.innerHTML = `<p class="text-slate-400 italic p-4">No active students found in ${escapeHtml(className)}.</p>`;
                return;
            }

            const masterTableRows = classStudents.map((s, idx) => {
                const tb = s.subjectsData?.[yearStr]?.[termStr] || {};
                let grandTotal = 0;
                const cells = subjectsList.map(sub => {
                    const obj = tb[sub];
                    if (!obj) return `<td class="p-1.5 text-center text-slate-400">--</td>`;
                    const sba100 = toSafeNumber(obj.indTest1, 0) + toSafeNumber(obj.groupTest, 0) + toSafeNumber(obj.indTest2, 0) + toSafeNumber(obj.homework, 0);
                    const tot = parseFloat(((sba100 * 0.5) + (toSafeNumber(obj.exam, 0) * 0.5)).toFixed(1));
                    grandTotal += tot;
                    return `<td class="p-1.5 text-center font-bold">${tot.toFixed(1)}</td>`;
                }).join('');

                const avg = subjectsList.length > 0 ? (grandTotal / subjectsList.length).toFixed(1) : '0.0';
                const overallPos = tb._overallPosition || s.overallPosition || `${formatOrdinal(idx + 1)}`;

                return `
                    <tr>
                        <td class="p-1.5 text-center font-semibold">${idx + 1}</td>
                        <td class="p-1.5 font-bold">${escapeHtml(s.name)}</td>
                        ${cells}
                        <td class="p-1.5 text-center font-black bg-amber-50">${grandTotal.toFixed(1)}</td>
                        <td class="p-1.5 text-center font-bold">${avg}%</td>
                        <td class="p-1.5 text-center font-bold text-blue-950">${escapeHtml(overallPos)}</td>
                    </tr>
                `;
            }).join('');

            const masterSheetHtml = `
                <div class="assessment-print-page bg-white p-6 rounded-2xl shadow border border-slate-200 space-y-4">
                    <div class="text-center border-b-2 border-slate-900 pb-2">
                        <h2 class="text-xl font-black text-blue-950 uppercase">${escapeHtml(schoolProfile.name)}</h2>
                        <p class="text-xs font-bold text-slate-600 uppercase">${escapeHtml(schoolProfile.location)} • MASTER ASSESSMENT SHEET (${escapeHtml(className)} • ${escapeHtml(termStr)} • ${escapeHtml(yearStr)})</p>
                    </div>
                    <div class="overflow-x-auto">
                        <table class="w-full border-collapse text-xs">
                            <thead class="bg-slate-100 uppercase font-bold text-slate-700">
                                <tr>
                                    <th class="p-1.5 border">#</th>
                                    <th class="p-1.5 border text-left">Student Name</th>
                                    ${subjectsList.map(sub => `<th class="p-1.5 border">${escapeHtml(sub)}</th>`).join('')}
                                    <th class="p-1.5 border bg-amber-100">Total</th>
                                    <th class="p-1.5 border">Avg</th>
                                    <th class="p-1.5 border">Pos</th>
                                </tr>
                            </thead>
                            <tbody>${masterTableRows}</tbody>
                        </table>
                    </div>
                </div>
            `;

            const individualReportsHtml = classStudents.map(s => {
                const tb = s.subjectsData?.[yearStr]?.[termStr] || {};
                const billSummary = computeBillTotals(s, yearStr, termStr);
                const conductStr = computeConductFromPerformance(s, yearStr, termStr, subjectsList);

                const coverHtml = includeCover ? `
                    <div class="report-cover-page bg-white p-8 rounded-2xl shadow border-2 border-blue-950 flex flex-col justify-between min-h-[620px] text-center space-y-6">
                        <div class="space-y-2">
                            <div class="w-24 h-24 mx-auto rounded-full border-4 border-blue-950 overflow-hidden bg-amber-50 flex items-center justify-center">
                                ${renderBadgeImgHtml(false)}
                            </div>
                            <h2 class="text-2xl font-black text-blue-950 uppercase mt-2">${escapeHtml(schoolProfile.name)}</h2>
                            <p class="text-xs font-bold text-slate-600 uppercase tracking-wider">${escapeHtml(schoolProfile.location)} • Motto: ${escapeHtml(schoolProfile.motto)}</p>
                        </div>
                        <div class="bg-blue-50 border border-blue-200 rounded-2xl p-6 space-y-2">
                            <p class="text-xs font-black uppercase text-blue-900">End of Term Student Report Card</p>
                            <h3 class="text-2xl font-black text-slate-950">${escapeHtml(s.name)}</h3>
                            <p class="text-sm font-bold text-slate-700">Class: ${escapeHtml(s.class)} • ${escapeHtml(termStr)} (${escapeHtml(yearStr)})</p>
                        </div>
                        <div class="text-xs text-slate-500 font-semibold">Official Academic &amp; Billing Record</div>
                    </div>
                ` : '';

                const subjectRows = subjectsList.map(sub => {
                    const obj = tb[sub] || {};
                    const sba100 = toSafeNumber(obj.indTest1, 0) + toSafeNumber(obj.groupTest, 0) + toSafeNumber(obj.indTest2, 0) + toSafeNumber(obj.homework, 0);
                    const sba50 = (sba100 * 0.5).toFixed(1);
                    const examRaw = toSafeNumber(obj.exam, 0);
                    const exam50 = (examRaw * 0.5).toFixed(1);
                    const total = (parseFloat(sba50) + parseFloat(exam50)).toFixed(1);
                    const grade = obj.grade || computeGradeFromScore(parseFloat(total));
                    const remark = getSubjectRemark(total, grade);
                    return `
                        <tr>
                            <td class="p-1.5 border font-bold text-left">${escapeHtml(sub)}</td>
                            <td class="p-1.5 border text-center">${sba50}</td>
                            <td class="p-1.5 border text-center">${exam50}</td>
                            <td class="p-1.5 border text-center font-black">${total}</td>
                            <td class="p-1.5 border text-center font-semibold">${escapeHtml(grade)}</td>
                            <td class="p-1.5 border text-center font-semibold">${escapeHtml(remark)}</td>
                        </tr>
                    `;
                }).join('');

                const photoBlock = includePhotos && s.photo
                    ? `<img src="${escapeHtml(s.photo)}" alt="${escapeHtml(s.name)}" class="w-16 h-16 rounded-xl object-cover border border-slate-400">`
                    : '';

                const htRemarkDisplay = classHtNote.remark || s.headRemarks || 'Good work. Keep up the effort.';
                const htItemsDisplay = classHtNote.items || s.headteacherItems || '';

                return `
                    ${coverHtml}
                    <div class="report-card-page bg-white p-6 rounded-2xl shadow border border-slate-300 space-y-4">
                        <div class="flex justify-between items-center border-b-2 border-blue-950 pb-2 gap-3">
                            <div class="w-14 h-14 rounded-full border-2 border-blue-950 overflow-hidden shrink-0">
                                ${renderBadgeImgHtml(true)}
                            </div>
                            <div class="text-center flex-1">
                                <h2 class="text-lg font-black text-blue-950 uppercase">${escapeHtml(schoolProfile.name)}</h2>
                                <p class="text-[11px] font-bold text-slate-600 uppercase">${escapeHtml(schoolProfile.location)} • ${escapeHtml(termStr)} Report (${escapeHtml(yearStr)})</p>
                            </div>
                            ${photoBlock}
                        </div>

                        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs bg-slate-50 p-3 rounded-xl border">
                            <div><strong>Name:</strong> ${escapeHtml(s.name)}</div>
                            <div><strong>Class:</strong> ${escapeHtml(s.class)}</div>
                            <div><strong>Attendance:</strong> ${toSafeNumber(s.attendanceMade, 65)} / ${toSafeNumber(s.attendanceTotal, 70)}</div>
                            <div><strong>Conduct:</strong> ${escapeHtml(conductStr)}</div>
                        </div>

                        <div class="overflow-x-auto">
                            <table class="w-full border-collapse text-xs">
                                <thead class="bg-slate-100 uppercase font-bold text-slate-700">
                                    <tr>
                                        <th class="p-1.5 border text-left">Subject</th>
                                        <th class="p-1.5 border">SBA (50%)</th>
                                        <th class="p-1.5 border">Exam (50%)</th>
                                        <th class="p-1.5 border">Total (100%)</th>
                                        <th class="p-1.5 border">Grade</th>
                                        <th class="p-1.5 border">Remark</th>
                                    </tr>
                                </thead>
                                <tbody>${subjectRows}</tbody>
                            </table>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                            <div class="p-3 bg-blue-50/60 rounded-xl border border-blue-200 space-y-1">
                                <p><strong>Class Teacher's Remark:</strong> ${escapeHtml(s.teacherRemarks || 'Satisfactory performance.')}</p>
                                <p><strong>Headteacher's Remark:</strong> ${escapeHtml(htRemarkDisplay)}</p>
                                ${htItemsDisplay ? `<p><strong>Next Term Items / Notice:</strong> ${escapeHtml(htItemsDisplay)}</p>` : ''}
                                <p><strong>Next Term Reopening Date:</strong> <span class="font-bold text-blue-950">${escapeHtml(globalReopeningDate)}</span></p>
                            </div>
                            <div class="p-3 bg-amber-50/70 rounded-xl border border-amber-200 space-y-1">
                                <div class="font-black text-amber-950 uppercase text-[11px]">Billing Summary (${escapeHtml(termStr)} ${escapeHtml(yearStr)})</div>
                                <div class="flex justify-between"><span>Total Billed:</span> <strong>GH₵ ${billSummary.totalBill.toFixed(2)}</strong></div>
                                <div class="flex justify-between"><span>Total Paid:</span> <strong class="text-emerald-800">GH₵ ${billSummary.totalPaid.toFixed(2)}</strong></div>
                                <div class="flex justify-between border-t pt-1"><span>Balance Due:</span> <strong class="text-red-800">GH₵ ${billSummary.balance.toFixed(2)}</strong></div>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');

            container.innerHTML = masterSheetHtml + individualReportsHtml;
        }

        function printDocument(mode) {
            document.body.classList.remove('print-only-master', 'print-only-reports');
            if (mode === 'master') {
                document.body.classList.add('print-only-master');
            } else if (mode === 'reports') {
                document.body.classList.add('print-only-reports');
            }
            window.print();
            setTimeout(() => {
                document.body.classList.remove('print-only-master', 'print-only-reports');
            }, 600);
        }

        function exportAssessmentSheet(format) {
            const wrapper = document.getElementById('sba-table-wrapper');
            if (!wrapper) return;
            if (format === 'doc') {
                const html = `<html><head><meta charset="utf-8"></head><body>${wrapper.innerHTML}</body></html>`;
                const blob = new Blob([html], { type: 'application/msword' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'Assessment_Sheet.doc';
                a.click();
                setTimeout(() => URL.revokeObjectURL(url), 1000);
            } else {
                if (window.html2pdf) {
                    window.html2pdf().from(wrapper).save('Assessment_Sheet.pdf');
                } else {
                    window.print();
                }
            }
        }

        function populateStrengthsDropdown() {
            const sel = document.getElementById('strengths-student-select');
            if (!sel) return;
            const prev = sel.value;
            const visibleStudents = getActiveStudents().filter(s => isClassAllowed(s.class));
            sel.innerHTML = visibleStudents.map(s => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.name)} (${escapeHtml(s.class)})</option>`).join('');
            if (prev && visibleStudents.some(s => String(s.id) === String(prev))) {
                sel.value = prev;
            }
            renderStudentStrengthsView();
        }

        function renderStudentStrengthsView() {
            const studentId = document.getElementById('strengths-student-select')?.value;
            const student = studentsData.find(s => String(s.id) === String(studentId));
            if (!student) return;

            const classSubjects = getSubjectsForClass(student.class);
            const year = document.getElementById('grading-year-filter')?.value.trim() || '2026';

            const termAvg = (termName) => {
                const tb = student.subjectsData?.[year]?.[termName];
                if (!tb) return null;
                let sum = 0;
                let count = 0;
                classSubjects.forEach(sub => {
                    const obj = tb[sub];
                    if (obj) {
                        const sba100 = toSafeNumber(obj.indTest1, 0) + toSafeNumber(obj.groupTest, 0) + toSafeNumber(obj.indTest2, 0) + toSafeNumber(obj.homework, 0);
                        sum += (sba100 * 0.5) + (toSafeNumber(obj.exam, 0) * 0.5);
                        count++;
                    }
                });
                return count > 0 ? (sum / count).toFixed(1) : null;
            };

            const t1 = termAvg('Term 1');
            const t2 = termAvg('Term 2');
            const t3 = termAvg('Term 3');
            const validAvgs = [t1, t2, t3].filter(v => v !== null).map(Number);
            const cum = validAvgs.length > 0 ? (validAvgs.reduce((a, b) => a + b, 0) / validAvgs.length).toFixed(1) : '--';

            document.getElementById('str-t1').innerText = t1 !== null ? `${t1}%` : '--';
            document.getElementById('str-t2').innerText = t2 !== null ? `${t2}%` : '--';
            document.getElementById('str-t3').innerText = t3 !== null ? `${t3}%` : '--';
            document.getElementById('str-cum').innerText = cum !== '--' ? `${cum}%` : '--';

            const assignedTeacher = teachersList.find(t => {
                const nt = normalizeTeacherRecord(t);
                return nt.teacherClass.includes(student.class);
            });
            document.getElementById('str-assigned-teacher').innerText = assignedTeacher
                ? `${assignedTeacher.name} (${assignedTeacher.assignment})`
                : `Class / Subject Teachers for ${student.class}`;

            const analysis = analyzeStudentPerformance(student, year, 'Term 1');
            document.getElementById('str-academic-strengths').innerText = analysis.strongest.map(s => `${s.subject} (${s.score}%)`).join(', ');
            document.getElementById('str-recommendation').innerText = generateTeacherRecommendation(student, analysis);
        }

        function renderAttendanceRegister() {
            const tbody = document.getElementById('attendance-table-body');
            if (!tbody) return;
            const selectedClass = document.getElementById('attendance-class-filter')?.value || classesData[0];

            if (!isClassAllowed(selectedClass)) {
                tbody.innerHTML = `<tr><td colspan="5" class="p-6 text-center text-red-600 font-bold">Access restricted for ${escapeHtml(selectedClass)}.</td></tr>`;
                return;
            }

            const classStudents = getActiveStudents().filter(s => s.class === selectedClass);
            if (!classStudents.length) {
                tbody.innerHTML = `<tr><td colspan="5" class="p-6 text-center text-slate-400 italic">No active students in ${escapeHtml(selectedClass)}.</td></tr>`;
                return;
            }

            tbody.innerHTML = classStudents.map(s => {
                const made = toSafeNumber(s.attendanceMade, 65);
                const total = toSafeNumber(s.attendanceTotal, 70);
                const pct = total > 0 ? ((made / total) * 100).toFixed(1) : '0.0';
                return `
                    <tr data-att-student-id="${escapeHtml(s.id)}" class="hover:bg-slate-50">
                        <td class="p-3 font-bold text-slate-900">${escapeHtml(s.name)}</td>
                        <td class="p-3 text-blue-950 font-semibold">${escapeHtml(s.class)}</td>
                        <td class="p-3 text-center"><input type="number" min="0" class="att-made w-20 p-1.5 border rounded-lg text-center font-bold" value="${made}" oninput="updateAttPreview(this)"></td>
                        <td class="p-3 text-center"><input type="number" min="1" class="att-total w-20 p-1.5 border rounded-lg text-center font-bold" value="${total}" oninput="updateAttPreview(this)"></td>
                        <td class="p-3 text-center font-bold text-blue-900 att-preview">${made} / ${total} (${pct}%)</td>
                    </tr>
                `;
            }).join('');
        }

        function updateAttPreview(inputEl) {
            const tr = inputEl.closest('tr');
            if (!tr) return;
            const made = toSafeNumber(tr.querySelector('.att-made')?.value, 0);
            const total = toSafeNumber(tr.querySelector('.att-total')?.value, 0);
            const pct = total > 0 ? ((made / total) * 100).toFixed(1) : '0.0';
            tr.querySelector('.att-preview').innerText = `${made} / ${total} (${pct}%)`;
        }

        async function submitAttendanceRecord() {
            const rows = Array.from(document.querySelectorAll('#attendance-table-body tr[data-att-student-id]'));
            for (const tr of rows) {
                const sid = tr.getAttribute('data-att-student-id');
                const made = toSafeNumber(tr.querySelector('.att-made')?.value, 0);
                const total = toSafeNumber(tr.querySelector('.att-total')?.value, 70);
                const student = studentsData.find(s => String(s.id) === String(sid));
                if (student) {
                    student.attendanceMade = made;
                    student.attendanceTotal = total;
                    try {
                        const parsedId = !isNaN(student.id) ? Number(student.id) : student.id;
                        await supabaseClient.from('students').update({
                            attendanceMade: made,
                            attendanceTotal: total
                        }).eq('id', parsedId);
                    } catch (e) {}
                }
            }
            renderHistoryView();
            alert('Attendance records saved to student profiles and report cards!');
        }

        function exportAttendance(format) {
            const table = document.querySelector('#tab-attendance table');
            if (!table) return;
            if (format === 'doc') {
                const html = `<html><head><meta charset="utf-8"></head><body>${table.outerHTML}</body></html>`;
                const blob = new Blob([html], { type: 'application/msword' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'Attendance_Register.doc';
                a.click();
                setTimeout(() => URL.revokeObjectURL(url), 1000);
            } else {
                window.print();
            }
        }

        function closeReceiptModal() {
            document.getElementById('receipt-modal').classList.add('hidden');
        }

        async function uploadMultiplePhotos() {
            const input = document.getElementById('multi-photo-file');
            if (!input || !input.files || input.files.length === 0) {
                alert('Please select one or more images to upload.');
                return;
            }
            for (const file of Array.from(input.files)) {
                const reader = new FileReader();
                await new Promise(resolve => {
                    reader.onload = async (ev) => {
                        const compressed = await compressImageDataUrl(ev.target.result, 750, 0.75);
                        const item = { id: Date.now() + Math.random(), url: compressed, title: file.name };
                        try {
                            const { data, error } = await supabaseClient.from('gallery_photos').insert([{
                                url: compressed,
                                title: file.name
                            }]).select();
                            if (!error && Array.isArray(data) && data[0]) item.id = data[0].id;
                        } catch (e) {}
                        galleryPhotos.unshift(item);
                        resolve();
                    };
                    reader.readAsDataURL(file);
                });
            }
            input.value = '';
            renderGallery();
            alert('Photos uploaded to cloud gallery!');
        }

        function renderGallery() {
            const adminGrid = document.getElementById('gallery-grid');
            const teacherGrid = document.getElementById('teacher-gallery-grid');
            if (!galleryPhotos.length) {
                if (adminGrid) adminGrid.innerHTML = `<p class="text-slate-400 italic text-sm">No photos uploaded yet.</p>`;
                if (teacherGrid) teacherGrid.innerHTML = `<p class="text-slate-400 italic text-sm">No photos uploaded by administration yet.</p>`;
                return;
            }
            const html = galleryPhotos.map((p, idx) => `
                <div class="bg-white rounded-xl border shadow-sm overflow-hidden flex flex-col justify-between">
                    <img src="${escapeHtml(p.url)}" alt="${escapeHtml(p.title || 'Photo')}" class="w-full h-36 object-cover">
                    <div class="p-2.5 flex justify-between items-center gap-2">
                        <span class="text-[11px] font-semibold text-slate-700 truncate">${escapeHtml(p.title || 'School Photo')}</span>
                        <a href="${escapeHtml(p.url)}" download="wesley_prep_photo_${idx + 1}.jpg" class="px-2 py-1 bg-blue-900 text-white text-[10px] font-bold rounded">JPG</a>
                    </div>
                </div>
            `).join('');
            if (adminGrid) adminGrid.innerHTML = html;
            if (teacherGrid) teacherGrid.innerHTML = html;
        }

        async function uploadLMSDocument() {
            const title = document.getElementById('lms-doc-title').value.trim();
            const desc = document.getElementById('lms-doc-desc').value.trim();
            const fileInput = document.getElementById('lms-doc-file');
            if (!title) {
                alert('Please enter a document title.');
                return;
            }

            const docItem = {
                id: Date.now(),
                title,
                description: desc || 'Curriculum & teaching resource',
                fileName: fileInput?.files?.[0]?.name || 'Document',
                fileData: null
            };

            if (fileInput && fileInput.files && fileInput.files[0]) {
                const file = fileInput.files[0];
                docItem.fileData = await new Promise((resolve) => {
                    const reader = new FileReader();
                    reader.onload = (ev) => resolve(ev.target.result);
                    reader.onerror = () => resolve(null);
                    reader.readAsDataURL(file);
                });
            }

            try {
                const { data, error } = await supabaseClient.from('lms_documents').insert([{
                    title: docItem.title,
                    description: docItem.description,
                    file_name: docItem.fileName
                }]).select();
                if (!error && Array.isArray(data) && data[0]) docItem.id = data[0].id;
            } catch (e) {}

            lmsDocuments.unshift(docItem);
            renderLMSDocuments();
            document.getElementById('lms-doc-title').value = '';
            document.getElementById('lms-doc-desc').value = '';
            if (fileInput) fileInput.value = '';
            alert('Document added to LMS vault!');
        }

        function renderLMSDocuments() {
            const grid = document.getElementById('lms-documents-grid');
            if (!grid) return;
            if (!lmsDocuments.length) {
                grid.innerHTML = `
                    <div class="bg-slate-50 p-4 rounded-xl border flex justify-between items-center">
                        <div>
                            <h4 class="font-bold text-xs text-blue-950">Sample Curriculum Guide (PDF)</h4>
                            <p class="text-[11px] text-slate-600">Official syllabus breakdown for core subjects.</p>
                        </div>
                        <span class="text-xs text-slate-400 italic">Default</span>
                    </div>
                `;
                return;
            }
            grid.innerHTML = lmsDocuments.map(d => `
                <div class="bg-slate-50 p-4 rounded-xl border flex justify-between items-center gap-3">
                    <div>
                        <h4 class="font-bold text-xs text-blue-950">${escapeHtml(d.title)}</h4>
                        <p class="text-[11px] text-slate-600">${escapeHtml(d.description || '')}</p>
                        <span class="text-[10px] text-slate-400">${escapeHtml(d.fileName || '')}</span>
                    </div>
                    ${d.fileData ? `<a href="${d.fileData}" download="${escapeHtml(d.fileName || 'resource')}" class="px-3 py-1.5 bg-blue-900 text-white text-xs font-bold rounded-lg">Download</a>` : `<span class="text-xs text-slate-400">Cloud</span>`}
                </div>
            `).join('');
        }

        async function saveGeminiKey() {
            const val = document.getElementById('gemini-api-key')?.value.trim();
            if (!val) {
                alert('Please paste a valid Gemini API key.');
                return;
            }
            storedGeminiKey = val;
            await saveCloudSettings();
            alert('Gemini API key saved to cloud settings!');
        }

        function setAiPrompt(promptText) {
            const ta = document.getElementById('ai-user-query');
            if (ta) ta.value = promptText;
        }

        function generateCustomPrompt() {
            const grade = document.getElementById('prompt-grade')?.value || 'Basic 4';
            const subject = document.getElementById('prompt-subject')?.value || 'Mathematics';
            const goal = document.getElementById('prompt-goal')?.value.trim() || 'Core concepts';
            const prompt = `Create a structured GES lesson plan for ${grade} ${subject} on "${goal}", including Starter, Main Activity, Plenary, and Low-Cost TLMs.`;
            setAiPrompt(prompt);
            askAICopilot();
        }

        async function askAICopilot() {
            const query = document.getElementById('ai-user-query')?.value.trim();
            if (!query) {
                alert('Please enter a question or prompt first.');
                return;
            }
            const box = document.getElementById('ai-response-box');
            const content = document.getElementById('ai-response-content');
            if (!box || !content) return;

            box.classList.remove('hidden');
            content.innerText = 'Thinking with Gemini AI...';

            if (!storedGeminiKey) {
                content.innerText = `Gemini API key is not configured yet. Ask your Administrator to save a Gemini API key under "Live Gemini AI Assistant".\n\nPrompt received:\n${query}`;
                return;
            }

            try {
                const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(storedGeminiKey)}`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        contents: [{ parts: [{ text: query }] }]
                    })
                });
                const json = await resp.json();
                const reply = json?.candidates?.[0]?.content?.parts?.[0]?.text || 'No text response returned.';
                content.innerText = reply;
            } catch (err) {
                content.innerText = 'Error contacting Gemini API: ' + err.message;
            }
        }

        function downloadAiAsDoc() {
            const content = document.getElementById('ai-response-content')?.innerText || '';
            if (!content) return;
            const blob = new Blob([`<html><head><meta charset="utf-8"></head><body><pre style="font-family:sans-serif;white-space:pre-wrap;">${escapeHtml(content)}</pre></body></html>`], { type: 'application/msword' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'Gemini_Lesson_Response.doc';
            a.click();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
        }

        let genderChartInstance = null;
        let classChartInstance = null;

        function renderCharts() {
            const activeStudents = getActiveStudents();
            const maleCount = activeStudents.filter(s => s.gender === 'Male').length;
            const femaleCount = activeStudents.filter(s => s.gender === 'Female').length;
            const totalGender = Math.max(1, maleCount + femaleCount);
            const femalePct = Math.round((femaleCount / totalGender) * 100);

            const genderCard = document.getElementById('card-gender');
            if (genderCard) genderCard.style.setProperty('--fill-pct', `${femalePct}%`);

            const gCtx = document.getElementById('genderChart')?.getContext('2d');
            if (gCtx && window.Chart) {
                if (genderChartInstance) genderChartInstance.destroy();
                genderChartInstance = new Chart(gCtx, {
                    type: 'doughnut',
                    data: {
                        labels: ['Male', 'Female'],
                        datasets: [{
                            data: [maleCount, femaleCount],
                            backgroundColor: ['#1e3a8a', '#f59e0b']
                        }]
                    },
                    options: { responsive: true, maintainAspectRatio: false }
                });
            }

            const classLabels = classesData;
            const classCounts = classLabels.map(c => activeStudents.filter(s => s.class === c).length);
            const maxClassCount = Math.max(1, ...classCounts);
            const avgClassFill = Math.min(85, Math.max(20, Math.round((activeStudents.length / Math.max(1, classLabels.length * maxClassCount)) * 100)));

            const classCard = document.getElementById('card-class');
            if (classCard) classCard.style.setProperty('--fill-pct', `${avgClassFill}%`);

            const cCtx = document.getElementById('classChart')?.getContext('2d');
            if (cCtx && window.Chart) {
                if (classChartInstance) classChartInstance.destroy();
                classChartInstance = new Chart(cCtx, {
                    type: 'bar',
                    data: {
                        labels: classLabels,
                        datasets: [{
                            label: 'Active Students',
                            data: classCounts,
                            backgroundColor: '#1e3a8a'
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } }
                    }
                });
            }
        }
    </script>
</body>
</html>
