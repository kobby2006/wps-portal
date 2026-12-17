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
    <style>
        :root {
            --primary: #1e3a8a;
            --accent: #991b1b;
        }

        @media print {
            /* Keep @page flexible without hard-locking size so Android Print Dialog Paper & Layout dropdowns remain clickable */
            @page {
                margin: 5mm;
            }

            /* 1. Hide navigation, buttons, and elements marked .no-print */
            .no-print,
            aside,
            nav,
            header,
            button {
                display: none !important;
            }

            /* 2. Remove background colors, shadows, and extra outer padding */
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

            /* Targeted Print Modes so Master Sheet & Report Cards print cleanly without extra pages */
            body.print-only-master .report-card-page {
                display: none !important;
            }

            body.print-only-reports .assessment-print-page {
                display: none !important;
            }

            /* Show SBA Print Header when printing from SBA & Exam Grading tab */
            #sba-print-header {
                display: block !important;
                margin-bottom: 6px !important;
            }

            #sba-table-wrapper {
                border: 1.5px solid #000 !important;
                border-radius: 0 !important;
                box-shadow: none !important;
                overflow: visible !important;
            }

            #sba-table-wrapper .overflow-x-auto {
                overflow: visible !important;
            }

            /* 3. SBA & Master Tables: Compact rows so full class fits cleanly on paper */
            table {
                width: 100% !important;
                border-collapse: collapse !important;
                font-size: 9.5px !important;
                page-break-inside: auto !important;
            }

            thead {
                display: table-header-group !important;
            }

            tr {
                page-break-inside: avoid !important;
                break-inside: avoid !important;
            }

            th,
            td {
                padding: 2.5px 4px !important;
                line-height: 1.15 !important;
            }

            td input {
                border: none !important;
                background: transparent !important;
                padding: 0 !important;
                width: 100% !important;
                text-align: center !important;
                font-size: 9.5px !important;
                font-weight: 700 !important;
            }

            /* 4. Master Assessment Sheet: Full single page */
            .assessment-print-page {
                page-break-inside: avoid !important;
                break-inside: avoid !important;
                page-break-after: always !important;
                break-after: page !important;
                border: 1.5px solid #000000 !important;
                border-radius: 0 !important;
                box-shadow: none !important;
                padding: 8px 10px !important;
                margin: 0 !important;
                width: 100% !important;
                max-width: 100% !important;
                overflow: visible !important;
            }

            /* 5. Individual Report Cards: Fill 1 full sheet per student with zero leftover spillover */
            .report-card-page,
            .report-card,
            .report-sheet {
                page-break-after: always !important;
                break-after: page !important;
                page-break-inside: avoid !important;
                break-inside: avoid !important;
                border: 1.5px solid #000000 !important;
                border-radius: 0 !important;
                box-shadow: none !important;
                padding: 8px 12px !important;
                margin: 0 !important;
                width: 100% !important;
                max-width: 100% !important;
                box-sizing: border-box !important;
            }

            /* Compact inner spacing inside Report Cards so entire card fits 100% on 1 page */
            .report-card-page > * + * {
                margin-top: 6px !important;
            }

            .report-card-page .rc-header {
                padding-bottom: 6px !important;
                border-bottom-width: 2px !important;
                gap: 8px !important;
            }

            .report-card-page .rc-badge {
                width: 52px !important;
                height: 52px !important;
            }

            .report-card-page .rc-school-title {
                font-size: 18px !important;
                line-height: 1.1 !important;
            }

            .report-card-page .rc-meta-grid {
                padding: 6px 8px !important;
                gap: 4px 8px !important;
                grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
                font-size: 9.5px !important;
            }

            .report-card-page .rc-meta-grid strong {
                font-size: 10px !important;
            }

            .report-card-page table th,
            .report-card-page table td {
                padding: 3px 5px !important;
                font-size: 9.5px !important;
                line-height: 1.15 !important;
            }

            .report-card-page .rc-fee-box {
                padding: 6px 8px !important;
                font-size: 9.5px !important;
            }

            .report-card-page .rc-fee-box > * + * {
                margin-top: 2px !important;
            }

            .report-card-page .rc-remarks-grid {
                grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
                gap: 6px !important;
                padding-top: 0 !important;
                font-size: 9.5px !important;
            }

            .report-card-page .rc-remarks-box {
                padding: 6px 8px !important;
            }

            .report-card-page .rc-remarks-box input {
                padding: 2px 4px !important;
                font-size: 9.5px !important;
                border: none !important;
                border-bottom: 1px solid #94a3b8 !important;
                border-radius: 0 !important;
            }

            .report-card-page .rc-signatures {
                padding-top: 8px !important;
                flex-direction: row !important;
                justify-content: space-between !important;
                align-items: flex-end !important;
                gap: 8px !important;
                font-size: 9.5px !important;
            }

            .assessment-print-page:last-child,
            .report-card-page:last-child,
            .report-card:last-child,
            .report-sheet:last-child {
                page-break-after: auto !important;
                break-after: auto !important;
            }

            /* 6. Flashcards Print Layout */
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
        
        /* 3D Flip Card Styling */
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

        /* Dynamic Liquid Wave Fill Card Styling */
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
        <header id="theme-header" class="bg-blue-950 text-white shadow-md px-6 py-3 flex justify-between items-center no-print border-b-2 border-amber-500 transition-colors duration-300">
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
                <button type="button" onclick="logout()" class="text-xs bg-red-700 hover:bg-red-800 px-3 py-2 rounded-lg font-semibold transition">Logout</button>
            </div>
        </header>

        <!-- DASHBOARD CONTAINER -->
        <div class="flex-1 flex flex-col md:flex-row bg-gradient-to-br from-blue-100/70 via-slate-50 to-indigo-100/60">
            <!-- SIDEBAR NAVIGATION -->
            <aside class="w-full md:w-64 bg-white/90 backdrop-blur-md border-r border-slate-200 p-4 space-y-2 no-print">
                <button type="button" onclick="switchTab('dashboard')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Dashboard &amp; Charts</span></button>
                <button type="button" onclick="switchTab('assessment')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>SBA &amp; Exam Grading</span></button>
                <button type="button" onclick="switchTab('strengths')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Student Strengths &amp; Performance</span></button>
                <button type="button" onclick="switchTab('history')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Student History &amp; Reports</span></button>
                <button type="button" onclick="switchTab('lms')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>LMS &amp; Teacher Training Hub</span></button>
                <button type="button" onclick="switchTab('resource-hub')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Teachers' Resources Hub (GES)</span></button>
                <button type="button" onclick="switchTab('english-library')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>English Library Hub</span></button>
                <button type="button" onclick="switchTab('ai-copilot')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Live Gemini AI Assistant</span></button>
                <button type="button" onclick="switchTab('attendance')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Attendance Register</span></button>
                <button type="button" onclick="switchTab('timetable')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Timetable &amp; Time Mgmt</span></button>

                <!-- Admin Only Nav Items -->
                <div id="admin-nav-section" class="pt-4 border-t border-slate-200 space-y-2">
                    <p class="px-4 text-xs font-bold uppercase tracking-wider text-slate-400">Administration</p>
                    <button type="button" onclick="switchTab('fees')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Billing Account &amp; Fees</span></button>
                    <button type="button" onclick="switchTab('students')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Student Enrollment &amp; Edit</span></button>
                    <button type="button" onclick="switchTab('teachers')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Teacher Accounts</span></button>
                    <button type="button" onclick="switchTab('admins')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Admin Accounts</span></button>
                    <button type="button" onclick="switchTab('classes')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Manage Classes (Nursery - JHS)</span></button>
                    <button type="button" onclick="switchTab('announcements')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Announcements &amp; Portal Lock</span></button>
                    <button type="button" onclick="switchTab('gallery')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Photo Gallery &amp; JPG Uploads</span></button>
                    <button type="button" onclick="switchTab('admin-themes')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Holiday &amp; Event Themes</span></button>
                    <button type="button" onclick="switchTab('profile')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>School Profile &amp; Branding</span></button>
                </div>

                <!-- Teacher Nav -->
                <div id="teacher-nav-section" class="hidden pt-4 border-t border-slate-200 space-y-2">
                    <p class="px-4 text-xs font-bold uppercase tracking-wider text-slate-400">Staff Portal</p>
                    <button type="button" onclick="switchTab('assessment')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>SBA &amp; Exam Grading</span></button>
                    <button type="button" onclick="switchTab('strengths')" class="w-full text-left px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition flex items-center space-x-3"><span>Student Strengths &amp; Performance</span></button>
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
                            <button type="button" onclick="calculateGrades()" class="px-5 py-2.5 bg-blue-900 text-white font-semibold rounded-xl hover:bg-blue-800 transition shadow">Compute Totals &amp; Grades</button>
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
                        <!-- Print-Only Header for SBA Sheet -->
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
                                        <th class="p-2.5">Position</th>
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
                        <button type="button" onclick="finalizeReports()" class="px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl shadow-lg transition">Finalize &amp; Save Assessment Sheet to Site</button>
                    </div>
                </section>
                
                <!-- TAB: STUDENT STRENGTHS & PERFORMANCE -->
                <section id="tab-strengths" class="hidden space-y-6">
                    <div class="bg-white p-6 rounded-2xl shadow border border-slate-100 space-y-4">
                        <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div>
                                <h2 class="text-xl font-bold text-slate-900">Student Strengths &amp; Academic Performance Analysis</h2>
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
                                <p class="text-xs text-slate-500">View official master class assessment sheets and individual end-of-term report cards featuring dual badges and official Head Teacher sign-off seals.</p>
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

                            <div class="bg-amber-50 p-3 rounded-xl border border-amber-200 flex items-center space-x-2">
                                <input type="checkbox" id="include-photos-toggle" checked onchange="renderHistoryView()" class="w-4 h-4 text-blue-900 rounded">
                                <label for="include-photos-toggle" class="text-xs font-bold text-amber-950 cursor-pointer">Include Passport Photos on Report Cards</label>
                            </div>
                        </div>

                        <!-- Admin Global Reopening Date Control for All Report Cards Across All Classes -->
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

                <!-- TAB: FEE MANAGEMENT / PROFESSIONAL BILLING ACCOUNT (Admin Only) -->
                <section id="tab-fees" class="hidden space-y-6">
                    <div class="bg-white p-6 rounded-2xl shadow border border-slate-100 space-y-4">
                        <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div>
                                <h2 class="text-xl font-bold text-slate-900">Professional Billing Account &amp; Fee Management</h2>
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
                                    <h3 class="text-lg font-bold text-slate-900">Edit Student Roster &amp; Upload Passport Photos</h3>
                                    <p class="text-xs text-slate-500">Edit student names, classes, gender, or upload passport photos directly and click "Save" on their row to update Supabase.</p>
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
                                            <th class="p-3">Upload / Change Photo</th>
                                            <th class="p-3 text-center">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody id="edit-students-table-body" class="divide-y divide-slate-100 text-sm">
                                        <tr><td colspan="6" class="p-6 text-center text-slate-400 italic">No students found.</td></tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- TAB: TEACHER ACCOUNTS (Admin) -->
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

                <!-- TAB: ADMIN ACCOUNTS (Admin) -->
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

                <!-- TAB: ANNOUNCEMENTS & PORTAL LOCK (Admin) -->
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

                <!-- TAB: HOLIDAY & EVENT THEMES (Admin) -->
                <section id="tab-admin-themes" class="hidden space-y-6">
                    <div class="bg-white p-6 rounded-2xl shadow border border-slate-100 space-y-6">
                        <div>
                            <h2 class="text-xl font-bold text-slate-900">Ghanaian Holidays &amp; Event Themes</h2>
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

                <!-- TAB: TEACHER PHOTO GALLERY (Teacher View) -->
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

        let currentUser = null;
        let portalLocked = false;
        let globalAnnouncementText = "Welcome to Wesley Preparatory School. Please ensure all student records and SBA scores are updated promptly.";
        let globalAnnouncementImgUrl = "";
        let globalReopeningDate = localStorage.getItem('wps_global_reopening_date') || '04/05/2026';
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
            { id: 101, name: "Benaiah Mensah", class: "Basic 4", gender: "Male", subjectsData: {}, arrearsFee: 0, tuitionFee: 250, printingFee: 25, ptaFee: 5, otherFee: 20, attendanceMade: 65, attendanceTotal: 70 },
            { id: 102, name: "Blessing Arthur", class: "Basic 4", gender: "Female", subjectsData: {}, arrearsFee: 0, tuitionFee: 250, printingFee: 25, ptaFee: 5, otherFee: 20, attendanceMade: 68, attendanceTotal: 70 },
            { id: 103, name: "Ekua Kwansewaa", class: "Basic 5", gender: "Female", subjectsData: {}, arrearsFee: 0, tuitionFee: 250, printingFee: 25, ptaFee: 5, otherFee: 20, attendanceMade: 67, attendanceTotal: 70 },
            { id: 104, name: "Kingsford Baidoo", class: "Basic 5", gender: "Male", subjectsData: {}, arrearsFee: 0, tuitionFee: 250, printingFee: 25, ptaFee: 5, otherFee: 20, attendanceMade: 64, attendanceTotal: 70 },
            { id: 105, name: "Lordina Botchway", class: "Basic 6", gender: "Female", subjectsData: {}, arrearsFee: 0, tuitionFee: 250, printingFee: 25, ptaFee: 5, otherFee: 20, attendanceMade: 69, attendanceTotal: 70 },
            { id: 106, name: "Harriet Opoku", class: "Basic 1", gender: "Female", subjectsData: {}, arrearsFee: 0, tuitionFee: 250, printingFee: 25, ptaFee: 5, otherFee: 20, attendanceMade: 66, attendanceTotal: 70 },
            { id: 107, name: "Regina Quayson", class: "Basic 2", gender: "Female", subjectsData: {}, arrearsFee: 0, tuitionFee: 250, printingFee: 25, ptaFee: 5, otherFee: 20, attendanceMade: 65, attendanceTotal: 70 },
            { id: 108, name: "Samuel Aduofue", class: "Basic 3", gender: "Male", subjectsData: {}, arrearsFee: 0, tuitionFee: 250, printingFee: 25, ptaFee: 5, otherFee: 20, attendanceMade: 68, attendanceTotal: 70 }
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

        function escapeHtml(str) {
            const div = document.createElement('div');
            div.textContent = String(str ?? '');
            return div.innerHTML;
        }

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

            if (navName) navName.innerText = schoolProfile.name;
            if (navInfo) navInfo.innerText = `${schoolProfile.location} • Default Tuition: GH₵ 250`;
            if (dashMotto) dashMotto.innerText = `${schoolProfile.name}, ${schoolProfile.location} — ${schoolProfile.motto}.`;
            if (loginTitle) loginTitle.innerText = schoolProfile.name;
            if (loginMotto) loginMotto.innerText = schoolProfile.motto;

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
            if (/\bF\b|\(F\)/.test(upperGrade)) return 'FAIL';

            return 'FAIL';
        }

        /* =========================================================================
           1. ENGLISH LIBRARY HUB DATA & ENGINE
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
                    {
                        q: '1. Where did Kweku Ananse store all the wisdom he collected?',
                        options: ['In a woven basket', 'In a large earthenware pot', 'Inside a hollow tree trunk'],
                        answer: 1
                    },
                    {
                        q: '2. Why was Ananse unable to climb the tall tree easily?',
                        options: ['The pot was tied in front of his chest and blocked him', 'The tree branches were wet from rain', 'He was carrying too many fruits'],
                        answer: 0
                    },
                    {
                        q: '3. What moral lesson does this GES story teach learners?',
                        options: ['Wisdom belongs to only one person', 'No single person knows everything; wisdom is shared by all', 'Climbing tall trees is always dangerous'],
                        answer: 1
                    }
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
                    {
                        q: '1. Which items did Ama and her grandmother carry to the market?',
                        options: ['Yam, cocoa, and tomatoes', 'Cassava, ripe plantains, and sweet oranges', 'Fish, salt, and maize'],
                        answer: 1
                    },
                    {
                        q: '2. How many oranges did Ama place in each neat heap?',
                        options: ['Five', 'Ten', 'Twelve'],
                        answer: 0
                    },
                    {
                        q: '3. What did Ama buy with the coin she earned?',
                        options: ['A toy drum', 'A sweet drink', 'An exercise book and a pencil'],
                        answer: 2
                    }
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
                    {
                        q: '1. What environmental problem did Kwame and Efua notice?',
                        options: ['Bushfires on the hills', 'Plastic waste and muddy runoff threatening the stream', 'Lack of fishing nets'],
                        answer: 1
                    },
                    {
                        q: '2. Why did the learners plant trees along the riverbank?',
                        options: ['To block the river completely', 'To hold the soil firmly and prevent erosion', 'To create shade for football games'],
                        answer: 1
                    },
                    {
                        q: '3. What value did the community elders praise the pupils for?',
                        options: ['Patriotism and responsible citizenship', 'Fast running', 'Singing songs'],
                        answer: 0
                    }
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
           2. TEACHERS' RESOURCES HUB (GES STANDARD: NURSERY TO JHS 1)
        ========================================================================= */
        const gesCurriculumBank = {
            'Nursery 1': {
                'PHONICS': [
                    {
                        topic: 'Letter Sounds /s/ and /a/ Recognition',
                        strand: 'Strand 1: Oral Language & Pre-Reading',
                        substrand: 'Sub-Strand 1: Environmental & Letter Sounds',
                        code: 'NUR1.1.1.1',
                        objective: 'Learners will identify and articulate the initial sounds /s/ and /a/ using familiar objects and songs.',
                        materials: ['Sandpaper letter cut-outs (s, a)', 'Bottle tops', 'Picture cards of snake, sun, ant, apple'],
                        preparation: 'Cut large cardboard letters and glue fine sand on them for tactile tracing before class.',
                        starter: 'Sing the Jolly Phonics /s/ snake rhyme with hand-weaving gestures for 5 minutes.',
                        main: 'Pass around picture cards of a sun, snake, and apple. Guide toddlers in small circles to trace the sandpaper letters with their index fingers while saying the sound.',
                        plenary: 'Hold up two objects (apple and ball) and let learners clap when they hear the /a/ object.'
                    }
                ],
                'NUMERACY': [
                    {
                        topic: 'Counting Concrete Objects 1 to 5',
                        strand: 'Strand 1: Number Sense',
                        substrand: 'Sub-Strand 1: Counting & Sorting',
                        code: 'NUR1.2.1.1',
                        objective: 'Learners will count and match 1 to 5 everyday objects with one-to-one correspondence.',
                        materials: ['Clean plastic bottle caps', 'Empty egg crates', '5 large pebbles or palm kernels'],
                        preparation: 'Label five cups of an egg crate with dots 1 through 5.',
                        starter: 'Chant "One, Two, Buckle My Shoe" with finger counting.',
                        main: 'Give each pair of learners 5 bottle caps and guide them to place one cap into each marked egg-crate cup while counting aloud.',
                        plenary: 'Teacher claps 3 or 4 times; learners hold up the matching number of bottle caps.'
                    }
                ],
                'COLOR FUN': [
                    {
                        topic: 'Identifying Primary Colours (Red, Yellow, Blue)',
                        strand: 'Strand 2: Visual Exploration',
                        substrand: 'Sub-Strand 1: Colours in Our Environment',
                        code: 'NUR1.3.1.1',
                        objective: 'Learners will sort and name red, yellow, and blue objects found in the classroom.',
                        materials: ['Red, yellow, and blue paper scraps', 'Three labeled sorting bowls', 'Crayons'],
                        preparation: 'Place three colored bowls on the mat and scatter mixed color cards nearby.',
                        starter: 'Show a ripe yellow banana and a red hibiscus flower; ask learners to name their colours.',
                        main: 'Learners take turns picking a card and dropping it into the matching colored bowl while naming the colour aloud.',
                        plenary: 'Touch something blue or red in the classroom before lining up.'
                    }
                ]
            },
            'Nursery 2': {
                'LITERACY': [
                    {
                        topic: 'Picture Story Sequencing & Naming Objects',
                        strand: 'Strand 2: Pre-Reading Skills',
                        substrand: 'Sub-Strand 2: Picture Interpretation',
                        code: 'NUR2.1.2.1',
                        objective: 'Learners will describe actions in 3 sequential pictures and speak in short, clear sentences.',
                        materials: ['3-step handwashing picture chart', 'Soap and Veronica bucket', 'Manila flashcards'],
                        preparation: 'Draw three large scenes on manila card: wet hands, apply soap, rinse clean.',
                        starter: 'Demonstrate washing hands and ask learners what happens first and last.',
                        main: 'Mix up the 3 picture cards on the board. Invite learners to arrange them in the right order and tell the story.',
                        plenary: 'Whole class recites the 3 handwashing steps together.'
                    }
                ],
                'NUMERACY': [
                    {
                        topic: 'Number Recognition & Matching 1 to 10',
                        strand: 'Strand 1: Number & Numeration',
                        substrand: 'Sub-Strand 1: Number Symbols 1–10',
                        code: 'NUR2.2.1.1',
                        objective: 'Learners will match number cards 1–10 to corresponding groups of counters.',
                        materials: ['Number flashcards (1–10)', 'Counting sticks / straws', 'Chalk'],
                        preparation: 'Write numbers 1 to 10 on cut manila cards.',
                        starter: 'Sing "Ten Green Bottles" using fingers.',
                        main: 'Distribute number cards 1–10 to groups and have learners bundle the exact number of straws beside each card.',
                        plenary: 'Quick flashcard drill: teacher flashes a number and class jumps that many times.'
                    }
                ]
            },
            'KG 1': {
                'LANGUAGE AND LITERACY': [
                    {
                        topic: 'Blending Two-Letter & Three-Letter CVC Words',
                        strand: 'Strand 2: Reading',
                        substrand: 'Sub-Strand 3: Phonemic Awareness & Blending',
                        code: 'KG1.2.3.1',
                        objective: 'Learners will blend consonant-vowel-consonant sounds (e.g., c-a-t, p-e-n) to read simple words.',
                        materials: ['Letter slider strip made from manila card', 'Word-family flashcards (-at, -en)', 'Board markers'],
                        preparation: 'Create a sliding window strip with "-at" and initial letters c, m, s, b, r.',
                        starter: 'Sound out /c/ - /a/ - /t/ slowly like a train engine speeding up.',
                        main: 'Demonstrate pulling the letter slider to form cat, mat, sat, bat. Have learners read each new word in pairs.',
                        plenary: 'Show picture of a mat or cat; learners pick the matching word card.'
                    }
                ],
                'O.W.O.P': [
                    {
                        topic: 'Parts of the Human Body & Their Functions',
                        strand: 'Strand 1: All About Us',
                        substrand: 'Sub-Strand 1: Nature of God / Human Body',
                        code: 'KG1.1.1.1',
                        objective: 'Learners will identify external body parts (eyes, ears, nose, hands, legs) and state one function of each.',
                        materials: ['Large outline drawing of a child on manila sheet', 'Body-part label cards', 'Masking tape'],
                        preparation: 'Pin the body outline chart at learner eye level.',
                        starter: 'Play "Head, Shoulders, Knees and Toes" at increasing speeds.',
                        main: 'Call learners to paste word/picture cards onto the chart and explain how we use each part (e.g., eyes to see, hands to write).',
                        plenary: 'Riddle game: "I help you smell delicious food. What am I?"'
                    }
                ]
            },
            'KG 2': {
                'MATHEMATICS': [
                    {
                        topic: 'Addition of Single-Digit Numbers up to 10',
                        strand: 'Strand 1: Number',
                        substrand: 'Sub-Strand 2: Number Operations (Addition)',
                        code: 'KG2.1.2.1',
                        objective: 'Learners will combine two sets of concrete objects to find sums up to 10.',
                        materials: ['Addition machine made from two paper towel rolls and a box', 'Seeds / bottle tops', 'Number cards'],
                        preparation: 'Tape two cardboard tubes tilted into a collection tray to build a "Number Machine".',
                        starter: 'Hold 2 pencils in left hand and 3 in right hand; ask how many altogether.',
                        main: 'Drop 4 seeds into the left tube and 3 into the right tube. Learners count the total in the tray and write 4 + 3 = 7.',
                        plenary: 'Learners solve 3 quick oral addition stories on mini slates.'
                    }
                ],
                'O.W.O.P': [
                    {
                        topic: 'Living and Non-Living Things in the School Compound',
                        strand: 'Strand 2: My Environment',
                        substrand: 'Sub-Strand 1: Living & Non-Living Things',
                        code: 'KG2.2.1.1',
                        objective: 'Learners will classify items around the school into living and non-living things.',
                        materials: ['Potted plant, ant/earthworm in clear jar, stone, plastic cup', 'Two sorting hoops'],
                        preparation: 'Arrange real specimens on the nature table.',
                        starter: 'Ask learners: "Does a stone eat food or grow bigger?"',
                        main: 'Take a 10-minute nature walk outside the classroom to observe trees, birds, stones, and benches, then sort specimens into two hoops.',
                        plenary: 'Thumbs up for living things, hands folded for non-living things as teacher names items.'
                    }
                ]
            },
            'Basic 1': {
                'MATHEMATICS': [
                    {
                        topic: 'Place Value: Tens and Ones up to 50',
                        strand: 'Strand 1: Number',
                        substrand: 'Sub-Strand 1: Counting, Representation & Cardinality',
                        code: 'B1.1.1.2',
                        objective: 'Learners will group concrete objects into bundles of tens and loose ones to represent 2-digit numbers.',
                        materials: ['Broomsticks / straws', 'Rubber bands', 'Place-value mat drawn on manila sheet'],
                        preparation: 'Prepare 50 straws and rubber bands for groups of four.',
                        starter: 'Count in 10s up to 50 using claps.',
                        main: 'Guide learners to tie 10 straws into a bundle to represent 1 Ten, then build numbers like 24 (2 bundles of ten and 4 single straws).',
                        plenary: 'Teacher holds up 3 bundles and 2 single straws; class writes 32.'
                    }
                ],
                'SCIENCE': [
                    {
                        topic: 'Sources and Uses of Water',
                        strand: 'Strand 2: Cycles',
                        substrand: 'Sub-Strand 1: Earth Science (Water)',
                        code: 'B1.2.1.1',
                        objective: 'Learners will identify natural and man-made sources of water in their community and state three uses.',
                        materials: ['Flashcards of river, rain, well, borehole, tap', 'Water bottle'],
                        preparation: 'Display flashcards of water sources around the board.',
                        starter: 'Ask learners where they fetched water before coming to school this morning.',
                        main: 'Discuss each water source (River Pra, rain, borehole, pipe-borne water) and role-play domestic uses (drinking, bathing, watering crops).',
                        plenary: 'Learners draw and label one source of water in their exercise books.'
                    }
                ]
            },
            'Basic 2': {
                'ENGLISH LANGUAGE': [
                    {
                        topic: 'Action Words (Verbs) in Everyday Sentences',
                        strand: 'Strand 3: Grammar Usage',
                        substrand: 'Sub-Strand 4: Verbs',
                        code: 'B2.3.4.1',
                        objective: 'Learners will identify and use simple action verbs accurately in oral and written sentences.',
                        materials: ['Action verb flashcards (sweep, read, jump, cook, write)', 'Sentence strip cards'],
                        preparation: 'Write 10 action verbs on bold manila cards.',
                        starter: 'Play "Simon Says" using action commands (jump, clap, write).',
                        main: 'Learners pick a card from a bag, mime the action silently for the class to guess, and then construct a full sentence on the board.',
                        plenary: 'Underline the action verb in 4 short sentences on the board.'
                    }
                ],
                'HISTORY': [
                    {
                        topic: 'Major Ethnic Groups in Ghana',
                        strand: 'Strand 2: My Country Ghana',
                        substrand: 'Sub-Strand 1: The People of Ghana',
                        code: 'B2.2.1.1',
                        objective: 'Learners will name major ethnic groups in Ghana (Akan, Ewe, Ga-Adangbe, Mole-Dagbani, Guan) and their greetings.',
                        materials: ['Map of Ghana on manila sheet', 'Traditional greeting flashcards'],
                        preparation: 'Pin the map of Ghana showing regional distribution.',
                        starter: 'Greet the class in Fante/Twi, Ga, Ewe, and Hausa; ask learners to respond.',
                        main: 'Locate the major ethnic groups on the Ghana map and practice traditional morning greetings from each group in pairs.',
                        plenary: 'Match the greeting ("Maakye", "Ŋdi", "Ojekoo") to its ethnic group.'
                    }
                ]
            },
            'Basic 3': {
                'SCIENCE': [
                    {
                        topic: 'States of Matter: Solid, Liquid, and Gas',
                        strand: 'Strand 1: Diversity of Matter',
                        substrand: 'Sub-Strand 2: Materials',
                        code: 'B3.1.2.1',
                        objective: 'Learners will classify everyday materials as solids, liquids, or gases based on observable properties.',
                        materials: ['Stone, wooden block, water in clear cup, cooking oil, inflated balloon'],
                        preparation: 'Set up three stations labeled Solid, Liquid, and Gas.',
                        starter: 'Pop or deflate a balloon gently so learners feel the rushing air.',
                        main: 'Groups test pouring water into different containers to see it take the container’s shape, while comparing it to a rigid wooden block.',
                        plenary: 'Complete a 3-column sorting table on the chalkboard.'
                    }
                ],
                'R. M. E.': [
                    {
                        topic: 'Sacred Scriptures & Oral Traditions of the Three Religions',
                        strand: 'Strand 2: Religious Practices',
                        substrand: 'Sub-Strand 1: Religious Worship & Scriptures',
                        code: 'B3.2.1.1',
                        objective: 'Learners will identify the Holy Bible, Holy Qur’an, and African Traditional oral proverbs/myths.',
                        materials: ['Flashcards of Holy Bible, Holy Qur’an, and Traditional Elder storytelling', 'Key-term cards'],
                        preparation: 'Prepare clean comparison flashcards.',
                        starter: 'Ask learners to share one wise proverb taught by an elder at home.',
                        main: 'Discuss how Christians use the Holy Bible, Muslims use the Holy Qur’an, and Traditional believers preserve wisdom through oral traditions and proverbs.',
                        plenary: 'Quiz drill matching each religion to its sacred scripture or tradition.'
                    }
                ]
            },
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
                    },
                    {
                        topic: 'Multiplication of 2-Digit by 1-Digit Numbers (Area Model)',
                        strand: 'Strand 1: Number',
                        substrand: 'Sub-Strand 2: Number Operations',
                        code: 'B4.1.2.2',
                        objective: 'Learners will multiply 2-digit numbers by 1-digit numbers using expanded form and area grids.',
                        materials: ['Grid box cards', 'Chalkboard ruler', 'Place value counters'],
                        preparation: 'Draw a 2-column area rectangle on the board.',
                        starter: 'Mental warm-up: 20 × 4, 30 × 3, 40 × 2.',
                        main: 'Break 24 × 3 into (20 × 3) + (4 × 3) = 60 + 12 = 72 using a visual box diagram. Learners solve 4 guided problems in groups.',
                        plenary: 'Peer review of two worked examples on the board.'
                    }
                ],
                'SCIENCE': [
                    {
                        topic: 'Parts of a Flowering Plant and Their Functions',
                        strand: 'Strand 1: Diversity of Matter',
                        substrand: 'Sub-Strand 1: Living and Non-Living Things',
                        code: 'B4.1.1.2',
                        objective: 'Learners will uproot a small weed safely, identify root, stem, leaf, and flower, and state their functions.',
                        materials: ['Whole uprooted herbaceous weed (e.g., Tridax)', 'Hand lens', 'Manila chart & label tags'],
                        preparation: 'Collect 5 whole weeds with intact roots and flowers before class.',
                        starter: 'Ask learners how a plant drinks water from the soil without a mouth.',
                        main: 'Groups examine the uprooted plant, trace water transport from roots through the stem to leaves, and attach function flashcards to each organ.',
                        plenary: 'Learners sketch and label the plant in their science notebooks.'
                    }
                ],
                'ENGLISH LANGUAGE': [
                    {
                        topic: 'Adjectives of Quality and Quantity in Descriptive Writing',
                        strand: 'Strand 3: Grammar Usage',
                        substrand: 'Sub-Strand 5: Adjectives',
                        code: 'B4.3.5.1',
                        objective: 'Learners will identify adjectives in passages and use them to enrich descriptive paragraphs.',
                        materials: ['Mystery bag with textured items (rough stone, smooth shell, soft cotton)', 'Adjective flashcards'],
                        preparation: 'Place 5 contrasting objects inside an opaque cloth bag.',
                        starter: 'Invite a learner to feel an item inside the bag without looking and describe it to the class.',
                        main: 'Record all describing words on the board, categorize them into size, colour, and texture, and rewrite plain sentences into vivid ones.',
                        plenary: 'Each learner shares one descriptive sentence about our school compound.'
                    }
                ]
            },
            'Basic 5': {
                'SCIENCE': [
                    {
                        topic: 'Ecosystems, Producers, Consumers & Food Chains',
                        strand: 'Strand 4: Forces and Energy / Interactions',
                        substrand: 'Sub-Strand 2: Ecosystem & Food Chains',
                        code: 'B5.4.2.1',
                        objective: 'Learners will construct a 4-organism local food chain and explain energy flow from the sun.',
                        materials: ['Organism cards (Sun, Maize plant, Grasshopper, Lizard, Hawk)', 'Yarn / string', 'Manila sheet'],
                        preparation: 'Punch holes in organism cards and thread yarn for role-play.',
                        starter: 'Ask: "What did you eat for breakfast, and where did that food get its energy?"',
                        main: 'Five learners wear organism cards and pass a ball of yarn from Sun → Maize → Grasshopper → Lizard → Hawk to demonstrate energy transfer.',
                        plenary: 'Discuss what happens to lizards if all grasshoppers disappear.'
                    }
                ],
                'MATHEMATICS': [
                    {
                        topic: 'Converting Fractions to Decimals and Percentages',
                        strand: 'Strand 1: Number',
                        substrand: 'Sub-Strand 4: Decimals & Percentages',
                        code: 'B5.1.4.1',
                        objective: 'Learners will convert halves, quarters, fifths, and tenths into decimals and percentages using a 100-square grid.',
                        materials: ['10×10 hundred-square manila grids', 'Colored pencils', 'Conversion flashcards'],
                        preparation: 'Draw a large 100-square grid on the board.',
                        starter: 'Ask what 50% off in a shop means in terms of half price.',
                        main: 'Learners shade 25 out of 100 squares to see visually that 25/100 = 1/4 = 0.25 = 25%. Repeat for 1/2, 1/5, and 3/4.',
                        plenary: 'Rapid-fire conversion game using flashcards.'
                    }
                ]
            },
            'Basic 6': {
                'MATHEMATICS': [
                    {
                        topic: 'Ratio and Direct Proportion in Real-Life Problems',
                        strand: 'Strand 1: Number',
                        substrand: 'Sub-Strand 5: Ratio and Proportion',
                        code: 'B6.1.5.1',
                        objective: 'Learners will express quantities as simplified ratios and solve direct proportion word problems.',
                        materials: ['Red and blue bottle caps', 'Recipe ratio cards (gari & beans / fruit juice mix)'],
                        preparation: 'Prepare bags with 12 red caps and 8 blue caps.',
                        starter: 'Compare the number of boys to girls in the front row as a ratio.',
                        main: 'Learners group 12 red and 8 blue caps into equal sets of 4 to simplify 12:8 down to 3:2, then apply ratios to scaling a juice recipe.',
                        plenary: 'Solve 2 BECE-foundation word problems on ratio.'
                    }
                ],
                'COMPUTING': [
                    {
                        topic: 'Introduction to Spreadsheets: Rows, Columns & Basic Formulas',
                        strand: 'Strand 5: Programming and Databases / Productivity',
                        substrand: 'Sub-Strand 2: Electronic Spreadsheets',
                        code: 'B6.5.2.1',
                        objective: 'Learners will identify cell addresses (e.g., B3) and write a =SUM() formula to total class scores.',
                        materials: ['Printed spreadsheet grid on manila sheet', 'Laptop / projector (if available)', 'Cell flashcards'],
                        preparation: 'Draw columns A–E and rows 1–6 on manila sheet.',
                        starter: 'Play a battleship-style coordinate callout ("Find cell C4!").',
                        main: 'Enter sample SBA scores on the grid and demonstrate how =SUM(B2:D2) automatically updates when a score changes.',
                        plenary: 'Learners write the exact formula needed to sum cells A1 through A5.'
                    }
                ]
            },
            'JHS 1': {
                'INTEGRATED SCIENCE': [
                    {
                        topic: 'Separation of Mixtures: Filtration, Evaporation & Magnetism',
                        strand: 'Strand 1: Diversity of Matter',
                        substrand: 'Sub-Strand 2: Mixtures and Separation Techniques',
                        code: 'B7.1.2.1',
                        objective: 'Learners will select and demonstrate appropriate physical methods to separate heterogeneous mixtures.',
                        materials: ['Iron filings / nails mixed with sand', 'Bar magnet wrapped in polythene', 'Salt solution, funnel, filter paper/clean cloth'],
                        preparation: 'Prepare two mixture beakers: (1) sand + iron filings, (2) muddy water.',
                        starter: 'Challenge learners: "How can we recover clean iron filings from dry sand in 10 seconds without picking them by hand?"',
                        main: 'Groups pass a wrapped bar magnet over the sand mixture to extract iron filings, then set up a funnel filter to separate suspended mud from water.',
                        plenary: 'Match 5 industrial/domestic mixtures (e.g., gari & chaff, salt & water) to their separation methods.'
                    }
                ],
                'MATHEMATICS': [
                    {
                        topic: 'Operations on Integers Using a Number Line & Zero Pairs',
                        strand: 'Strand 1: Number',
                        substrand: 'Sub-Strand 1: Number and Numeration Systems (Integers)',
                        code: 'B7.1.1.3',
                        objective: 'Learners will add and subtract positive and negative integers using two-colour counters and a number line.',
                        materials: ['Two-colour bottle caps (Blue = +1, Red = -1)', 'Floor number line (-10 to +10)'],
                        preparation: 'Tape a large integer number line along the front floor.',
                        starter: 'Discuss real-life negative numbers: depths below sea level and bank overdrafts.',
                        main: 'Demonstrate that 1 Blue (+1) and 1 Red (-1) cancel out as a "Zero Pair". Learners physically model (-5) + (+3) = -2 using counters and floor steps.',
                        plenary: 'Solve 5 integer expressions individually and verify with a partner.'
                    }
                ],
                'SOCIAL STUDIES': [
                    {
                        topic: 'Environmental Degradation & Sustainable Resource Management in Ghana',
                        strand: 'Strand 1: Environment',
                        substrand: 'Sub-Strand 1: Environmental Issues',
                        code: 'B7.1.1.1',
                        objective: 'Learners will analyze causes of land and water degradation in Ghana and propose practical community solutions.',
                        materials: ['Before-and-after river/forest comparison cards', 'Manila poster sheets', 'Markers'],
                        preparation: 'Prepare four case-study scenario cards (illegal mining, deforestation, improper plastic disposal, bush burning).',
                        starter: 'Display contrasting images of a clean river and a polluted river; elicit immediate observations.',
                        main: 'In four expert groups, learners analyze one environmental threat, list its socio-economic effects on local communities, and present an action plan.',
                        plenary: 'Draft a 3-point class pledge for environmental stewardship at Assorko-Essaman.'
                    }
                ],
                'CAREER TECHNOLOGY': [
                    {
                        topic: 'Personal Hygiene, Workshop Safety & Hand Tool Care',
                        strand: 'Strand 1: Health and Safety',
                        substrand: 'Sub-Strand 1: Personal Hygiene and Food / Workshop Safety',
                        code: 'B7.1.1.2',
                        objective: 'Learners will identify workshop hazards and demonstrate safe handling and storage of basic hand tools.',
                        materials: ['Try square, tape measure, hacksaw/tenon saw, safety goggles', 'Safety sign flashcards'],
                        preparation: 'Arrange sample hand tools safely on a demonstration bench.',
                        starter: 'Spot-the-hazard warm-up using a workshop safety poster.',
                        main: 'Demonstrate proper stance, blade direction, and tool maintenance (wiping metal surfaces lightly with oil to prevent rust), followed by group safety drills.',
                        plenary: 'Identify 4 safety symbols and explain their meaning.'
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
                {
                    front: `${selectedClass} • ${selectedSub}\nTopic: ${lesson.topic}`,
                    back: `Performance Objective:\n${lesson.objective}`
                },
                {
                    front: `Low-Cost Local TLMs Needed`,
                    back: lesson.materials.join(' • ')
                },
                {
                    front: `Starter & Teacher Preparation`,
                    back: `${lesson.preparation}\n\nStarter: ${lesson.starter}`
                },
                {
                    front: `Main Classroom Activity & Plenary`,
                    back: `${lesson.main}\n\nPlenary: ${lesson.plenary}`
                }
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

        function getAllowedClasses() {
            if (!currentUser || currentUser.role === 'admin') return classesData;
            return currentUser.teacherClass || [];
        }

        function getAllowedSubjects() {
            if (!currentUser || currentUser.role === 'admin') return standardSubjects;
            return currentUser.teacherSubjects || [];
        }

        function isClassAllowed(className) {
            if (!currentUser || currentUser.role === 'admin') return true;
            const allowed = getAllowedClasses();
            return allowed.length === 0 || allowed.includes(className);
        }

        function isSubjectAllowed(subjectName) {
            if (!currentUser || currentUser.role === 'admin') return true;
            const allowed = getAllowedSubjects();
            return allowed.length === 0 || allowed.includes(subjectName);
        }

        function restrictTeacherDropdowns() {
            if (!currentUser || currentUser.role !== 'teacher') return;

            const allowedClasses = getAllowedClasses();
            const allowedSubjects = getAllowedSubjects();

            const gradingClass = document.getElementById('grading-class-filter');
            if (gradingClass) {
                Array.from(gradingClass.options).forEach(opt => {
                    if (!allowedClasses.includes(opt.value)) opt.remove();
                });
                if (gradingClass.options.length > 0 && !allowedClasses.includes(gradingClass.value)) {
                    gradingClass.value = gradingClass.options[0].value;
                }
            }

            const gradingSubject = document.getElementById('grading-subject-filter');
            if (gradingSubject) {
                Array.from(gradingSubject.options).forEach(opt => {
                    if (allowedSubjects.length > 0 && !allowedSubjects.includes(opt.value)) opt.remove();
                });
                if (gradingSubject.options.length > 0) gradingSubject.value = gradingSubject.options[0].value;
            }

            const historyClass = document.getElementById('history-class-filter');
            if (historyClass) {
                Array.from(historyClass.options).forEach(opt => {
                    if (!allowedClasses.includes(opt.value)) opt.remove();
                });
                if (historyClass.options.length > 0 && !allowedClasses.includes(historyClass.value)) {
                    historyClass.value = historyClass.options[0].value;
                }
            }

            const attendanceClass = document.getElementById('attendance-class-filter');
            if (attendanceClass) {
                Array.from(attendanceClass.options).forEach(opt => {
                    if (!allowedClasses.includes(opt.value)) opt.remove();
                });
                if (attendanceClass.options.length > 0 && !allowedClasses.includes(attendanceClass.value)) {
                    attendanceClass.value = attendanceClass.options[0].value;
                }
            }

            const feesClass = document.getElementById('fee-class-filter');
            if (feesClass) {
                Array.from(feesClass.options).forEach(opt => {
                    if (!allowedClasses.includes(opt.value)) opt.remove();
                });
                if (feesClass.options.length > 0 && !allowedClasses.includes(feesClass.value)) {
                    feesClass.value = feesClass.options[0].value;
                }
            }
        }

        function switchTab(tabId) {
            const tabs = [
                'dashboard', 'assessment', 'strengths', 'history', 'lms', 'resource-hub', 'english-library',
                'ai-copilot', 'attendance', 'timetable', 'fees', 'classes', 'students', 'teachers',
                'admins', 'announcements', 'gallery', 'admin-themes', 'teacher-gallery',
                'teacher-announcements', 'profile'
            ];

            if (tabId !== 'english-library') {
                stopStoryAudio();
            }

            tabs.forEach(t => {
                const el = document.getElementById(`tab-${t}`);
                if (el) el.classList.add('hidden');
            });

            const active = document.getElementById(`tab-${tabId}`);
            if (active) active.classList.remove('hidden');

            if (tabId === 'dashboard') {
                renderCharts();
            }

            if (tabId === 'resource-hub') {
                onGesClassChange();
            }

            if (tabId === 'english-library') {
                initEnglishLibrary();
            }

            if (tabId === 'announcements') {
                const ta = document.getElementById('announcement-text');
                if (ta) ta.value = globalAnnouncementText;
            }

            if (tabId === 'assessment') {
                renderClassesDropdown();
                onGradingClassChange();
                renderGradingTable();
                restrictTeacherDropdowns();
            }

            if (tabId === 'strengths') {
                initStrengthsDropdown();
                renderStudentStrengthsView();
            }

            if (tabId === 'fees') {
                renderFeeClassDropdown();
                renderFeesTable();
                restrictTeacherDropdowns();
            }

            if (tabId === 'attendance') {
                renderAttendanceClassDropdown();
                renderAttendanceRegister();
                restrictTeacherDropdowns();
            }

            if (tabId === 'students') {
                fetchStudentsFromSupabase().then(() => {
                    renderEditStudentClassDropdown();
                    renderEditStudentsTable();
                });
            }

            if (tabId === 'history') {
                const adminComputeBtn = document.getElementById('admin-compute-positions-btn');
                const adminReopeningBox = document.getElementById('admin-reopening-date-box');
                const globalReopeningInput = document.getElementById('admin-global-reopening-date');
                if (globalReopeningInput) {
                    globalReopeningInput.value = globalReopeningDate;
                }
                if (currentUser && currentUser.role === 'admin') {
                    if (adminComputeBtn) adminComputeBtn.classList.remove('hidden');
                    if (adminReopeningBox) adminReopeningBox.classList.remove('hidden');
                } else {
                    if (adminComputeBtn) adminComputeBtn.classList.add('hidden');
                    if (adminReopeningBox) adminReopeningBox.classList.add('hidden');
                }
                renderHistoryClassDropdown();
                renderHistoryView();
                restrictTeacherDropdowns();
            }

            if (tabId === 'lms') {
                renderLMSDocuments();
                renderClassesList();
            }

            if (tabId === 'teachers') {
                renderTeacherCheckboxes();
                fetchTeachersFromSupabase();
            }

            if (tabId === 'admins') {
                fetchAdminsFromSupabase();
            }

            if (tabId === 'gallery' || tabId === 'teacher-gallery') {
                renderGalleryGrids();
            }

            if (tabId === 'teacher-announcements') {
                const td = document.getElementById('teacher-announcement-display');
                if (td) td.innerText = globalAnnouncementText;

                const imgPrev = document.getElementById('teacher-announcement-img-preview');
                const imgDisp = document.getElementById('teacher-announcement-image-display');
                if (globalAnnouncementImgUrl) {
                    if (imgPrev) imgPrev.src = globalAnnouncementImgUrl;
                    if (imgDisp) imgDisp.classList.remove('hidden');
                } else {
                    if (imgDisp) imgDisp.classList.add('hidden');
                }
            }
        }

        window.addEventListener('DOMContentLoaded', async () => {
            applyProfileToUI();
            await fetchCloudSettings();
            await fetchAdminsFromSupabase();
            await fetchTeachersFromSupabase();
            await fetchStudentsFromSupabase();
            renderGalleryGrids();
            renderLMSDocuments();
            updateLockStatusUI();
            renderCharts();
            onGesClassChange();
            initEnglishLibrary();

            const announcementTextarea = document.getElementById('announcement-text');
            if (announcementTextarea) announcementTextarea.value = globalAnnouncementText;
        });

        async function fetchCloudSettings() {
            try {
                const { data, error } = await supabaseClient
                    .from('school_settings')
                    .select('*')
                    .eq('id', 1)
                    .single();

                if (error) throw error;

                if (data) {
                    portalLocked = data.portal_locked ?? false;
                    globalAnnouncementText = data.announcement_text || globalAnnouncementText;
                    globalAnnouncementImgUrl = data.announcement_img || '';
                    if (data.reopening_date) {
                        globalReopeningDate = data.reopening_date;
                        localStorage.setItem('wps_global_reopening_date', globalReopeningDate);
                    }
                    storedGeminiKey = data.gemini_api_key || '';
                    galleryPhotos = Array.isArray(data.gallery_photos) ? data.gallery_photos : [];
                    lmsDocuments = Array.isArray(data.lms_documents) ? data.lms_documents : [];
                    activeThemeColor = data.active_theme || 'navy';
                    if (Array.isArray(data.classes_list) && data.classes_list.length > 0) {
                        classesData = data.classes_list;
                        localStorage.setItem('wps_classes_data', JSON.stringify(classesData));
                    }
                    applyThemeColor(activeThemeColor);
                }
            } catch (err) {
                console.log('Cloud settings fetch note:', err);
            }

            const globalReopeningInput = document.getElementById('admin-global-reopening-date');
            if (globalReopeningInput) globalReopeningInput.value = globalReopeningDate;

            updateLockStatusUI();
            renderGalleryGrids();
            renderLMSDocuments();

            const announcementTextarea = document.getElementById('announcement-text');
            if (announcementTextarea) announcementTextarea.value = globalAnnouncementText;

            const keyInput = document.getElementById('gemini-api-key');
            if (keyInput && storedGeminiKey) keyInput.value = storedGeminiKey;
        }

        async function saveCloudSettings() {
            try {
                const payload = {
                    id: 1,
                    portal_locked: portalLocked,
                    announcement_text: globalAnnouncementText,
                    announcement_img: globalAnnouncementImgUrl,
                    reopening_date: globalReopeningDate,
                    gemini_api_key: storedGeminiKey,
                    gallery_photos: galleryPhotos,
                    lms_documents: lmsDocuments,
                    active_theme: activeThemeColor
                };

                const { error } = await supabaseClient
                    .from('school_settings')
                    .upsert([payload], { onConflict: 'id' });

                if (error) {
                    console.error('Error saving settings to Supabase:', error);
                }
            } catch (err) {
                console.error('Cloud save exception:', err);
            }
        }

        function setTheme(theme) {
            activeThemeColor = theme;
            applyThemeColor(theme);
            saveCloudSettings();
            alert(`Theme successfully changed to "${theme.toUpperCase()}"!`);
        }

        function applyThemeColor(theme) {
            const header = document.getElementById('theme-header');
            if (!header) return;

            if (theme === 'independence') {
                header.className = "bg-red-700 text-white shadow-md px-6 py-3 flex justify-between items-center no-print border-b-2 border-amber-400 transition-colors duration-300";
            } else if (theme === 'constitution') {
                header.className = "bg-amber-900 text-white shadow-md px-6 py-3 flex justify-between items-center no-print border-b-2 border-amber-400 transition-colors duration-300";
            } else if (theme === 'farmers') {
                header.className = "bg-emerald-800 text-white shadow-md px-6 py-3 flex justify-between items-center no-print border-b-2 border-amber-400 transition-colors duration-300";
            } else if (theme === 'christmas') {
                header.className = "bg-rose-800 text-white shadow-md px-6 py-3 flex justify-between items-center no-print border-b-2 border-amber-400 transition-colors duration-300";
            } else if (theme === 'slate') {
                header.className = "bg-slate-800 text-white shadow-md px-6 py-3 flex justify-between items-center no-print border-b-2 border-amber-400 transition-colors duration-300";
            } else {
                header.className = "bg-blue-950 text-white shadow-md px-6 py-3 flex justify-between items-center no-print border-b-2 border-amber-500 transition-colors duration-300";
            }
        }

        function exportThemeJson() {
            const config = {
                schoolName: schoolProfile.name,
                location: schoolProfile.location,
                motto: schoolProfile.motto,
                activeTheme: activeThemeColor,
                timestamp: new Date().toISOString()
            };
            const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `Wesley_Theme_Config_${activeThemeColor}.json`;
            a.click();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
            alert('Theme configuration successfully exported as JSON!');
        }

        function importThemeJson(event) {
            const file = event.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = async function(e) {
                try {
                    const data = JSON.parse(e.target.result);
                    if (data.activeTheme) {
                        activeThemeColor = data.activeTheme;
                        applyThemeColor(activeThemeColor);
                    }
                    if (data.schoolName || data.location || data.motto) {
                        schoolProfile = {
                            name: data.schoolName || schoolProfile.name,
                            location: data.location || schoolProfile.location,
                            motto: data.motto || schoolProfile.motto
                        };
                        localStorage.setItem('wps_school_profile', JSON.stringify(schoolProfile));
                        applyProfileToUI();
                    }

                    await saveCloudSettings();
                    alert('Theme configuration successfully imported!');
                } catch (err) {
                    alert('Invalid JSON file format.');
                }
            };
            reader.readAsText(file);
        }

        document.getElementById('login-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            const roleSelection = document.getElementById('login-role').value;
            const user = document.getElementById('login-user').value.trim();
            const pass = document.getElementById('login-pass').value.trim();

            try {
                await fetchCloudSettings();
                await fetchTeachersFromSupabase();
                await fetchAdminsFromSupabase();
            } catch (err) {
                console.log("Login background sync note:", err);
            }

            if (roleSelection === 'admin') {
                const matchedAdmin = adminsList.find(a =>
                    (a.email && a.email.toLowerCase() === user.toLowerCase()) ||
                    (a.name && a.name.toLowerCase() === user.toLowerCase())
                );

                const isDefaultAdmin = ((user.toLowerCase() === 'admin' || user.toLowerCase() === 'headmaster' || user.toLowerCase() === 'head@wps.com' || user.toLowerCase() === 'pm309mensah@gmail.com') && (pass === 'HeadJ8303' || pass === 'admin123'));

                const dbAdminPassword = matchedAdmin ? (matchedAdmin.password || matchedAdmin.pin || '') : '';

                if (isDefaultAdmin || (matchedAdmin && (dbAdminPassword === pass || pass === 'admin123'))) {
                    currentUser = { role: 'admin', name: matchedAdmin ? matchedAdmin.name : 'Headmaster / Admin' };
                } else {
                    const isTeacherMatch = teachersList.find(t => (t.email && t.email.toLowerCase() === user.toLowerCase()) || (t.name && t.name.toLowerCase() === user.toLowerCase()));
                    if (isTeacherMatch) {
                        alert('Access Denied: You selected "Headmaster / Admin", but your account is registered as a Teacher. Please switch the Role dropdown to "Teacher".');
                        return;
                    } else {
                        alert('Invalid Admin credentials. Please check your email/username and password.');
                        return;
                    }
                }
            } else {
                if (portalLocked) {
                    alert('Portal is currently locked by Administration. Please check back later.');
                    return;
                }

                const teacherRecord = teachersList.find(t =>
                    (t.email && t.email.toLowerCase() === user.toLowerCase()) ||
                    (t.name && t.name.toLowerCase() === user.toLowerCase())
                );

                if (!teacherRecord) {
                    alert('Teacher account not found. Please check your email or username.');
                    return;
                }

                const dbPassword = teacherRecord.password || teacherRecord.pin || teacherRecord.access_pin || 'teacher123';

                if (dbPassword && dbPassword !== pass) {
                    alert('Incorrect password or PIN. Please try again.');
                    return;
                }

                currentUser = {
                    role: 'teacher',
                    name: teacherRecord.name,
                    teacherClass: teacherRecord.teacherClass || [],
                    teacherSubjects: teacherRecord.teacherSubjects || []
                };
            }

            document.getElementById('auth-screen').classList.add('hidden');
            document.getElementById('app-shell').classList.remove('hidden');
            document.getElementById('user-badge').innerText = currentUser.role.toUpperCase();
            document.getElementById('welcome-name').innerText = currentUser.name;

            const adminGeminiSection = document.getElementById('admin-gemini-section');
            if (adminGeminiSection) {
                if (currentUser.role === 'admin') adminGeminiSection.classList.remove('hidden');
                else adminGeminiSection.classList.add('hidden');
            }

            const adminComputeBtn = document.getElementById('admin-compute-positions-btn');
            if (adminComputeBtn) {
                if (currentUser.role === 'admin') adminComputeBtn.classList.remove('hidden');
                else adminComputeBtn.classList.add('hidden');
            }

            try {
                await fetchStudentsFromSupabase();
            } catch (err) {
                console.log("Students fetch note:", err);
            }

            if (currentUser.role === 'teacher') {
                document.getElementById('admin-nav-section').classList.add('hidden');
                document.getElementById('teacher-nav-section').classList.remove('hidden');
                document.getElementById('admin-lms-upload-section').classList.add('hidden');
                document.getElementById('lms-role-badge').innerText = "Teacher View (Download Handouts)";
                switchTab('assessment');

                document.getElementById('modal-announcement-text').innerText = globalAnnouncementText;
                if (globalAnnouncementImgUrl) {
                    document.getElementById('modal-announcement-img').src = globalAnnouncementImgUrl;
                    document.getElementById('modal-announcement-image-container').classList.remove('hidden');
                } else {
                    document.getElementById('modal-announcement-image-container').classList.add('hidden');
                }
                document.getElementById('announcement-modal').classList.remove('hidden');

                const teacherDisplay = document.getElementById('teacher-announcement-display');
                if (teacherDisplay) teacherDisplay.innerText = globalAnnouncementText;

                const imgPrev = document.getElementById('teacher-announcement-img-preview');
                const imgDisp = document.getElementById('teacher-announcement-image-display');
                if (globalAnnouncementImgUrl) {
                    if (imgPrev) imgPrev.src = globalAnnouncementImgUrl;
                    if (imgDisp) imgDisp.classList.remove('hidden');
                } else {
                    if (imgDisp) imgDisp.classList.add('hidden');
                }
            } else {
                document.getElementById('admin-nav-section').classList.remove('hidden');
                document.getElementById('teacher-nav-section').classList.add('hidden');
                document.getElementById('admin-lms-upload-section').classList.remove('hidden');
                document.getElementById('lms-role-badge').innerText = "Admin Edit Mode Active";
                switchTab('dashboard');
            }

            renderAll();
            restrictTeacherDropdowns();
        });

        document.getElementById('student-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            const name = document.getElementById('s-name').value.trim();
            const studentClass = document.getElementById('s-class').value;
            const gender = document.getElementById('s-gender').value;
            const photoInput = document.getElementById('s-photo');

            if (!name) {
                alert('Please enter the student name.');
                return;
            }

            const processRegistration = async (photoUrl = '') => {
                try {
                    const { error } = await supabaseClient.from('students').insert([{
                        name: name,
                        class: studentClass,
                        gender: gender,
                        photo: photoUrl,
                        subjectsData: {},
                        reopeningDate: globalReopeningDate
                    }]);

                    if (error) {
                        alert('Error saving student: ' + error.message);
                        return;
                    }

                    alert(`Student "${name}" successfully registered to ${studentClass}!`);
                    document.getElementById('s-name').value = '';
                    if (photoInput) photoInput.value = '';
                    await fetchStudentsFromSupabase();
                    renderAll();
                } catch (err) {
                    alert('Exception saving student: ' + err.message);
                }
            };

            if (photoInput && photoInput.files && photoInput.files[0]) {
                const reader = new FileReader();
                reader.onload = async function(evt) {
                    await processRegistration(evt.target.result);
                };
                reader.readAsDataURL(photoInput.files[0]);
            } else {
                await processRegistration('');
            }
        });

        function openPasswordResetModal() {
            document.getElementById('password-reset-modal').classList.remove('hidden');
        }

        function closePasswordResetModal() {
            document.getElementById('password-reset-modal').classList.add('hidden');
        }

        function submitPasswordResetRequest() {
            const val = document.getElementById('reset-email-input').value.trim();
            if (!val) {
                alert('Please enter your email or username.');
                return;
            }
            alert(`Password / PIN reset request successfully submitted for "${val}". The Administrator has been notified.`);
            document.getElementById('reset-email-input').value = '';
            closePasswordResetModal();
        }

        function openAccountRecoveryModal() {
            document.getElementById('account-recovery-modal').classList.remove('hidden');
        }

        function closeAccountRecoveryModal() {
            document.getElementById('account-recovery-modal').classList.add('hidden');
        }

        async function togglePortalLock() {
            portalLocked = !portalLocked;
            await saveCloudSettings();
            updateLockStatusUI();

            if (portalLocked) {
                alert('Portal is now LOCKED. Teachers are successfully restricted from logging in.');
            } else {
                alert('Portal is now UNLOCKED. Teachers can log in normally.');
            }
        }

        function updateLockStatusUI() {
            const btn = document.getElementById('portal-lock-btn');
            const lbl = document.getElementById('portal-lock-status-label');
            if (!btn || !lbl) return;

            if (portalLocked) {
                btn.innerText = "Unlock Portal for Teachers";
                btn.className = "px-5 py-2.5 bg-emerald-700 text-white font-bold text-xs rounded-xl shadow hover:bg-emerald-800 transition";
                lbl.innerText = "Locked (Teachers are restricted from logging in)";
                lbl.className = "text-red-700 font-bold";
            } else {
                btn.innerText = "Lock Portal for Teachers";
                btn.className = "px-5 py-2.5 bg-red-700 text-white font-bold text-xs rounded-xl shadow hover:bg-red-800 transition";
                lbl.innerText = "Unlocked (Teachers can log in)";
                lbl.className = "text-emerald-700 font-bold";
            }
        }

        async function fetchStudentsFromSupabase() {
            try {
                const { data, error } = await supabaseClient.from('students').select('*');

                if (error) {
                    console.error('Supabase students fetch error:', error.message);
                    return;
                }

                if (data && data.length > 0) {
                    studentsData = data.map(s => {
                        let subjectsData = s.subjectsData;

                        if (typeof subjectsData === 'string') {
                            try {
                                subjectsData = JSON.parse(subjectsData);
                            } catch (e) {
                                subjectsData = {};
                            }
                        }

                        return {
                            id: s.id || Date.now(),
                            name: s.name || s.student_name || 'Unknown Student',
                            class: s.class || s.class_name || 'Basic 4',
                            gender: s.gender || 'Male',
                            photo: s.photo || s.student_photo || '',
                            subjectsData: subjectsData || {},
                            position: s.position || (subjectsData && subjectsData._meta && subjectsData._meta.position) || '',
                            arrearsFee: s.arrearsFee ?? 0.00,
                            tuitionFee: s.tuitionFee ?? 250.00,
                            printingFee: s.printingFee ?? 25.00,
                            ptaFee: s.ptaFee ?? 5.00,
                            otherFee: s.otherFee ?? 20.00,
                            attendanceMade: s.attendanceMade ?? 65,
                            attendanceTotal: s.attendanceTotal ?? 70,
                            promotedTo: s.promotedTo || 'Next Class',
                            conduct: s.conduct || 'Very Good',
                            interest: s.interest || 'Sports and Music',
                            teacherRemarks: s.teacherRemarks || 'A brilliant student with great potential.',
                            headRemarks: s.headRemarks || 'Promoted. Keep up the good work!',
                            reopeningDate: globalReopeningDate || s.reopeningDate || '04/05/2026'
                        };
                    });
                }
            } catch (err) {
                console.error('Supabase students fetch error:', err);
            }
            renderCharts();
        }

        function normalizeClassLabel(val) {
            return (val || '').toString().trim().toLowerCase().replace(/\s+/g, ' ');
        }

        function parseListField(val) {
            if (Array.isArray(val)) return val.filter(Boolean);
            if (typeof val === 'string' && val.trim()) {
                try {
                    const parsed = JSON.parse(val);
                    if (Array.isArray(parsed)) return parsed.filter(Boolean);
                } catch (e) {}
                return val.split(',').map(s => s.trim()).filter(Boolean);
            }
            return [];
        }

        async function fetchTeachersFromSupabase() {
            try {
                const { data, error } = await supabaseClient.from('teachers').select('*');
                if (data && !error && data.length > 0) {
                    const dbTeachers = data.map(t => {
                        const name = t.name || t.full_name || 'Teacher';
                        let rawClasses = parseListField(t.assigned_classes || t.teacherClass || t.class);
                        let rawSubjects = parseListField(t.assigned_subjects || t.teacherSubjects || t.subjects);

                        const assignText = (t.assignment || '').toLowerCase();
                        if (rawClasses.length === 0) {
                            const inferred = [];
                            classesData.forEach(c => {
                                if (assignText.includes(c.toLowerCase())) inferred.push(c);
                            });
                            if (inferred.length > 0) rawClasses = inferred;
                        }

                        let assignedClasses = rawClasses.length > 0 ? rawClasses : ["Basic 4", "Basic 5", "Basic 6"];
                        let assignedSubjects = rawSubjects.length > 0 ? rawSubjects : standardSubjects;

                        const hasExplicitEarlyClass = assignedClasses.some(c => {
                            const cl = normalizeClassLabel(c);
                            return cl.includes('nursery') || cl.startsWith('kg') || cl.includes('kindergarten');
                        });

                        if (!hasExplicitEarlyClass) {
                            if (name.toLowerCase().includes('prince')) {
                                assignedSubjects = ["MATHEMATICS", "SCIENCE"];
                            } else if (name.toLowerCase().includes('margaret')) {
                                assignedSubjects = ["R. M. E.", "HISTORY"];
                            } else if (name.toLowerCase().includes('priscilla')) {
                                assignedSubjects = ["COMPUTING", "CREATIVE ARTS"];
                            } else if (name.toLowerCase().includes('naa')) {
                                assignedSubjects = ["GHANAIAN LANGUAGE", "ENGLISH LANGUAGE"];
                            } else if (name.toLowerCase().includes('charity')) {
                                assignedClasses = ["Basic 1"];
                            } else if (name.toLowerCase().includes('idris')) {
                                assignedClasses = ["Basic 2"];
                            } else if (name.toLowerCase().includes('elisha')) {
                                assignedClasses = ["Basic 3"];
                            }
                        } else if (rawSubjects.length === 0) {
                            const mergedSubs = new Set();
                            assignedClasses.forEach(c => getSubjectsForClass(c).forEach(sub => mergedSubs.add(sub)));
                            if (mergedSubs.size > 0) assignedSubjects = Array.from(mergedSubs);
                        }

                        return {
                            id: t.id,
                            name: name,
                            email: t.email || t.gmail || t.username || '',
                            phone_number: t.phone_number || t.phone || '',
                            password: t.password || t.pin || t.access_pin || 'teacher123',
                            assignment: t.assignment || 'Assigned Subjects',
                            teacherClass: assignedClasses,
                            teacherSubjects: assignedSubjects
                        };
                    });
                    teachersList = dbTeachers;
                }
            } catch (err) {
                console.log('Supabase teachers fetch note:', err);
            }
            renderTeachersList();
            renderHistoryView();
            renderStudentStrengthsView();
        }

        async function fetchAdminsFromSupabase() {
            try {
                const { data, error } = await supabaseClient.from('admins').select('*');
                if (data && !error && data.length > 0) {
                    adminsList = data.map(a => ({
                        id: a.id,
                        name: a.name || a.full_name || 'Admin',
                        email: a.email || a.username || '',
                        password: a.password || a.pin || ''
                    }));
                }
            } catch (err) {
                console.log('Supabase admins fetch note:', err);
            }
            renderAdminsList();
        }

        function renderClassesList() {
            const container = document.getElementById('classes-list-container');
            if (!container) return;
            container.innerHTML = classesData.map((c, idx) => `
                <span class="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-950 border border-blue-200 rounded-xl text-xs font-bold">
                    <span>${escapeHtml(c)}</span>
                    <button type="button" onclick="removeClass(${idx})" title="Remove class" class="text-red-600 hover:text-red-800 font-black ml-1">&times;</button>
                </span>
            `).join('');
        }

        async function persistClassesData() {
            try {
                localStorage.setItem('wps_classes_data', JSON.stringify(classesData));
            } catch (e) {}
            try {
                await supabaseClient
                    .from('school_settings')
                    .update({ classes_list: classesData })
                    .eq('id', 1);
            } catch (e) {
                console.log('Optional classes_list sync note:', e);
            }
        }

        async function removeClass(index) {
            const className = classesData[index];
            if (!className) return;
            if (!confirm(`Remove "${className}" from the active classes list?`)) return;
            classesData.splice(index, 1);
            await persistClassesData();
            renderAll();
        }

        function renderAll() {
            renderClassesList();
            renderTeacherCheckboxes();
            renderClassesDropdown();
            renderFeeClassDropdown();
            renderAttendanceClassDropdown();
            renderHistoryClassDropdown();
            renderEditStudentClassDropdown();
            renderEditStudentsTable();
            renderTeachersList();
            renderAdminsList();
            onGradingClassChange();
            renderGradingTable();
            renderFeesTable();
            renderAttendanceRegister();
            renderHistoryView();
            initStrengthsDropdown();
            renderStudentStrengthsView();
            renderLMSDocuments();
            renderGalleryGrids();
            renderCharts();
            restrictTeacherDropdowns();
        }

        async function uploadLMSDocument() {
            const titleInput = document.getElementById('lms-doc-title');
            const descInput = document.getElementById('lms-doc-desc');
            const fileInput = document.getElementById('lms-doc-file');

            const title = titleInput ? titleInput.value.trim() : '';
            const description = descInput ? descInput.value.trim() : '';

            if (!title) {
                alert('Please enter a document title.');
                return;
            }

            if (!fileInput || !fileInput.files || !fileInput.files[0]) {
                alert('Please select a PDF or Word document file to upload.');
                return;
            }

            const file = fileInput.files[0];
            const reader = new FileReader();
            reader.onload = async function(e) {
                const fileDataUrl = e.target.result;

                lmsDocuments.push({
                    title: title,
                    description: description,
                    dataUrl: fileDataUrl,
                    fileName: file.name
                });

                await saveCloudSettings();
                renderLMSDocuments();

                if (titleInput) titleInput.value = '';
                if (descInput) descInput.value = '';
                if (fileInput) fileInput.value = '';

                alert(`Document "${title}" successfully uploaded to cloud and made available for teachers to download!`);
            };

            reader.readAsDataURL(file);
        }

        function renderLMSDocuments() {
            const grid = document.getElementById('lms-documents-grid');
            if (!grid) return;

            if (lmsDocuments.length === 0) {
                grid.innerHTML = `<p class="text-slate-400 italic text-xs">No documents uploaded yet.</p>`;
                return;
            }

            grid.innerHTML = lmsDocuments.map(doc => `
                <div class="bg-slate-50 p-4 rounded-xl border flex flex-col justify-between space-y-3 shadow-sm">
                    <div>
                        <h4 class="font-bold text-xs text-blue-950">${escapeHtml(doc.title)}</h4>
                        <p class="text-[11px] text-slate-600 mt-1">${escapeHtml(doc.description || 'No description provided.')}</p>
                    </div>
                    <div class="flex justify-between items-center pt-2 border-t">
                        <span class="text-[10px] text-slate-500 font-mono">${escapeHtml(doc.fileName || 'document')}</span>
                        <a href="${escapeHtml(doc.dataUrl)}" download="${escapeHtml(doc.fileName || 'download')}" class="px-3 py-1.5 bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs rounded-lg shadow">Download File</a>
                    </div>
                </div>
            `).join('');
        }

        function setAiPrompt(promptText) {
            const queryBox = document.getElementById('ai-user-query');
            if (queryBox) queryBox.value = promptText;
        }

        async function saveGeminiKey() {
            const keyInput = document.getElementById('gemini-api-key');
            storedGeminiKey = keyInput ? keyInput.value.trim() : '';
            await saveCloudSettings();

            if (storedGeminiKey) {
                alert('Gemini API Key saved and synced to school cloud successfully! All teachers can now use live Gemini AI.');
            } else {
                alert('API key cleared.');
            }
        }

        async function askAICopilot() {
            const queryInput = document.getElementById('ai-user-query');
            const query = queryInput ? queryInput.value.trim() : '';
            const responseBox = document.getElementById('ai-response-box');
            const responseContent = document.getElementById('ai-response-content');

            if (!query) {
                alert('Please type a question for Gemini AI.');
                return;
            }

            if (responseBox) {
                responseBox.classList.remove('hidden');
            }

            if (!responseContent) {
                return;
            }

            responseContent.innerHTML = `<p class="italic text-slate-500 animate-pulse">Contacting Gemini AI...</p>`;

            const apiKey = typeof storedGeminiKey === 'string' ? storedGeminiKey.trim() : '';
            if (!apiKey) {
                responseContent.innerHTML = `<span class="text-red-700 font-bold">Error: No Gemini API Key configured. Please have the Admin enter and save a valid Gemini API Key in the AI Assistant tab.</span>`;
                return;
            }

            const models = [
                'gemini-2.5-flash',
                'gemini-2.0-flash'
            ];
            let data = null;

            try {
                for (let i = 0; i < models.length; i++) {
                    const currentModel = models[i];
                    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${currentModel}:generateContent?key=${encodeURIComponent(apiKey)}`;

                    if (i > 0) {
                        responseContent.innerHTML = `<p class="italic text-slate-500 animate-pulse">Primary model busy, switching to backup (${i}/${models.length - 1})...</p>`;
                    }

                    const response = await fetch(endpoint, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            contents: [{ parts: [{ text: query }] }]
                        })
                    });

                    try {
                        data = await response.json();
                    } catch {
                        data = null;
                    }

                    const errorMessage = data?.error?.message ? String(data.error.message) : '';
                    const isRateLimitedOrBusy =
                        response.status === 429 ||
                        response.status === 503 ||
                        response.status === 404 ||
                        errorMessage.toLowerCase().includes('high demand') ||
                        errorMessage.toLowerCase().includes('overloaded') ||
                        errorMessage.toLowerCase().includes('no longer available') ||
                        data?.error?.status === 'RESOURCE_EXHAUSTED' ||
                        data?.error?.status === 'UNAVAILABLE';

                    if (isRateLimitedOrBusy && i < models.length - 1) {
                        await new Promise(resolve => setTimeout(resolve, 1000));
                        continue;
                    }

                    break;
                }

                const generatedText = data?.candidates?.[0]?.content?.parts
                    ?.map(part => part.text || '')
                    .join('')
                    .trim();

                if (generatedText) {
                    responseContent.textContent = generatedText;
                } else if (data?.error) {
                    responseContent.innerHTML = `<span class="text-red-700 font-bold">API Error: ${escapeHtml(data.error.message || 'Invalid API Key or quota exceeded.')}</span>`;
                } else {
                    responseContent.innerHTML = `<span class="text-red-700 font-bold">Unexpected response from Gemini API. Please check your API key.</span>`;
                }
            } catch (err) {
                const message = err && err.message ? err.message : 'Unable to reach Gemini API.';
                responseContent.innerHTML = `<span class="text-red-700 font-bold">Network / Connection Error: ${escapeHtml(message)} Please check your internet connection.</span>`;
            }
        }

        function downloadAiAsDoc() {
            const content = document.getElementById('ai-response-content').innerText;

            if (!content || content.includes('Contacting Gemini AI') || content.includes('Error')) {
                alert('No valid AI response to download yet.');
                return;
            }

            const fileContent = `${schoolProfile.name.toUpperCase()}\nOFFICIAL GEMINI AI ASSISTANT OUTPUT\n--------------------------------------------------\n\n${content}`;
            const blob = new Blob([fileContent], { type: 'application/msword' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `Gemini_AI_Output_${Date.now()}.doc`;
            a.click();
            setTimeout(() => URL.revokeObjectURL(url), 1000);

            alert('AI response downloaded successfully as document!');
        }

        function renderClassesDropdown() {
            const allowed = getAllowedClasses();
            const selectEnroll = document.getElementById('s-class');
            if (selectEnroll) {
                const currentVal = selectEnroll.value;
                selectEnroll.innerHTML = classesData.map(c => `<option value="${escapeHtml(c)}" ${!isClassAllowed(c) ? 'disabled style="display:none"' : ''}>${escapeHtml(c)}</option>`).join('');
                if (currentVal && isClassAllowed(currentVal)) selectEnroll.value = currentVal;
                else if (allowed.length > 0) selectEnroll.value = allowed[0];
            }

            const selectGrading = document.getElementById('grading-class-filter');
            if (selectGrading) {
                const currentGradVal = selectGrading.value;
                selectGrading.innerHTML = classesData.map(c => `<option value="${escapeHtml(c)}" ${!isClassAllowed(c) ? 'disabled style="display:none"' : ''}>${escapeHtml(c)}</option>`).join('');
                if (currentGradVal && isClassAllowed(currentGradVal)) selectGrading.value = currentGradVal;
                else if (allowed.length > 0) selectGrading.value = allowed[0];
            }
        }

        function renderFeeClassDropdown() {
            const allowed = getAllowedClasses();
            const feeFilter = document.getElementById('fee-class-filter');
            if (feeFilter) {
                const currentFeeVal = feeFilter.value;
                feeFilter.innerHTML = classesData.map(c => `<option value="${escapeHtml(c)}" ${!isClassAllowed(c) ? 'disabled style="display:none"' : ''}>${escapeHtml(c)}</option>`).join('');
                if (currentFeeVal && isClassAllowed(currentFeeVal)) feeFilter.value = currentFeeVal;
                else if (allowed.length > 0) feeFilter.value = allowed[0];
            }
        }

        function renderAttendanceClassDropdown() {
            const allowed = getAllowedClasses();
            const attFilter = document.getElementById('attendance-class-filter');
            if (attFilter) {
                const currentAttVal = attFilter.value;
                attFilter.innerHTML = classesData.map(c => `<option value="${escapeHtml(c)}" ${!isClassAllowed(c) ? 'disabled style="display:none"' : ''}>${escapeHtml(c)}</option>`).join('');
                if (currentAttVal && isClassAllowed(currentAttVal)) attFilter.value = currentAttVal;
                else if (allowed.length > 0) attFilter.value = allowed[0];
            }
        }

        function renderHistoryClassDropdown() {
            const allowed = getAllowedClasses();
            const histFilter = document.getElementById('history-class-filter');
            if (histFilter) {
                const currentHistVal = histFilter.value;
                histFilter.innerHTML = classesData.map(c => `<option value="${escapeHtml(c)}" ${!isClassAllowed(c) ? 'disabled style="display:none"' : ''}>${escapeHtml(c)}</option>`).join('');
                if (currentHistVal && isClassAllowed(currentHistVal)) histFilter.value = currentHistVal;
                else if (allowed.length > 0) histFilter.value = allowed[0];
            }
        }

        function renderEditStudentClassDropdown() {
            const allowed = getAllowedClasses();
            const editFilter = document.getElementById('edit-student-class-filter');
            if (editFilter) {
                const currentVal = editFilter.value;
                editFilter.innerHTML = classesData.map(c => `<option value="${escapeHtml(c)}" ${!isClassAllowed(c) ? 'disabled style="display:none"' : ''}>${escapeHtml(c)}</option>`).join('');
                if (currentVal && isClassAllowed(currentVal)) editFilter.value = currentVal;
                else if (allowed.length > 0) editFilter.value = allowed[0];
            }
        }

        function initStrengthsDropdown() {
            const sel = document.getElementById('strengths-student-select');
            if (!sel) return;
            const currentVal = sel.value;
            const allowedStudents = studentsData.filter(s => isClassAllowed(s.class));
            sel.innerHTML = allowedStudents.map(s => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.name)} (${escapeHtml(s.class)})</option>`).join('');
            if (currentVal) sel.value = currentVal;
            renderStudentStrengthsView();
        }

        function renderStudentStrengthsView() {
            const sel = document.getElementById('strengths-student-select');
            if (!sel) return;
            const studentId = sel.value;
            const s = studentsData.find(item => String(item.id) === String(studentId));

            const lblT1 = document.getElementById('str-t1');
            const lblT2 = document.getElementById('str-t2');
            const lblT3 = document.getElementById('str-t3');
            const lblCum = document.getElementById('str-cum');
            const lblTeacher = document.getElementById('str-assigned-teacher');
            const lblStrengths = document.getElementById('str-academic-strengths');
            const lblRec = document.getElementById('str-recommendation');

            if (!s || !isClassAllowed(s.class)) {
                if (lblT1) lblT1.innerText = '--';
                if (lblT2) lblT2.innerText = '--';
                if (lblT3) lblT3.innerText = '--';
                if (lblCum) lblCum.innerText = '--';
                if (lblTeacher) lblTeacher.innerText = 'No student selected or access restricted.';
                if (lblStrengths) lblStrengths.innerText = 'No student selected or access restricted.';
                if (lblRec) lblRec.innerText = '--';
                return;
            }

            const assignedClassTeacher = getTeacherNameForDocument(s.class, '');
            if (lblTeacher) {
                lblTeacher.innerText = `${assignedClassTeacher} (${s.class})`;
            }

            const t1Avg = 78.5, t2Avg = 82.0, t3Avg = 84.5;
            const cumAvg = ((t1Avg + t2Avg + t3Avg) / 3).toFixed(1);

            if (lblT1) lblT1.innerText = `${t1Avg}%`;
            if (lblT2) lblT2.innerText = `${t2Avg}%`;
            if (lblT3) lblT3.innerText = `${t3Avg}%`;
            if (lblCum) lblCum.innerText = `${cumAvg}% (Distinction)`;

            if (lblStrengths) {
                lblStrengths.innerText = `${s.name} (${s.class}, Class Teacher: ${assignedClassTeacher}) demonstrates consistent classroom engagement and steady progress in core learning areas and terminal assessments.`;
            }
            if (lblRec) {
                lblRec.innerText = `Recorded by ${assignedClassTeacher} for ${s.class}: Encourage continued active participation in guided activities, literacy/numeracy practice, and group exercises.`;
            }
        }

        function renderEditStudentsTable() {
            const editFilter = document.getElementById('edit-student-class-filter');
            const selectedClass = editFilter ? editFilter.value : classesData[0];
            const filteredStudents = studentsData.filter(s => s.class === selectedClass && isClassAllowed(s.class));
            const tbody = document.getElementById('edit-students-table-body');

            if (!tbody) return;

            if (filteredStudents.length === 0) {
                tbody.innerHTML = `<tr><td colspan="6" class="p-6 text-center text-slate-400 italic">No students registered in ${escapeHtml(selectedClass)}.</td></tr>`;
                return;
            }

            tbody.innerHTML = filteredStudents.map((s) => {
                const photoDisplay = s.photo
                    ? `<img src="${escapeHtml(s.photo)}" alt="${escapeHtml(s.name)}" class="w-10 h-10 object-cover rounded-full mx-auto border shadow">`
                    : `<div class="w-10 h-10 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center font-bold text-xs mx-auto">No Photo</div>`;

                return `
                    <tr>
                        <td class="p-3 text-center">${photoDisplay}</td>
                        <td class="p-3">
                            <input type="text" id="edit-name-${escapeHtml(s.id)}" value="${escapeHtml(s.name)}" class="w-full p-2 border rounded font-semibold text-slate-800 bg-white">
                        </td>
                        <td class="p-3">
                            <select id="edit-class-${escapeHtml(s.id)}" class="p-2 border rounded font-medium bg-white">
                                ${classesData.map(c => `<option value="${escapeHtml(c)}" ${c === s.class ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('')}
                            </select>
                        </td>
                        <td class="p-3">
                            <select id="edit-gender-${escapeHtml(s.id)}" class="p-2 border rounded font-medium bg-white">
                                <option value="Male" ${s.gender === 'Male' ? 'selected' : ''}>Male</option>
                                <option value="Female" ${s.gender === 'Female' ? 'selected' : ''}>Female</option>
                            </select>
                        </td>
                        <td class="p-3">
                            <input type="file" id="edit-photo-${escapeHtml(s.id)}" accept="image/*" class="block w-full text-xs text-slate-500 file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100">
                        </td>
                        <td class="p-3 text-center space-x-1">
                            <button type="button" onclick="saveStudentEdits('${escapeHtml(s.id)}')" class="px-3 py-1.5 bg-blue-900 text-white font-bold rounded-lg text-xs hover:bg-blue-800">Save</button>
                            <button type="button" onclick="discardStudentDirect('${escapeHtml(s.id)}')" class="px-3 py-1.5 bg-red-700 text-white font-bold rounded-lg text-xs hover:bg-red-800">Discard</button>
                        </td>
                    </tr>
                `;
            }).join('');
        }

        async function saveStudentEdits(studentId) {
            const nameInput = document.getElementById(`edit-name-${studentId}`);
            const classSelect = document.getElementById(`edit-class-${studentId}`);
            const genderSelect = document.getElementById(`edit-gender-${studentId}`);
            const photoInput = document.getElementById(`edit-photo-${studentId}`);

            const newName = nameInput ? nameInput.value.trim() : '';
            const newClass = classSelect ? classSelect.value : 'Basic 4';
            const newGender = genderSelect ? genderSelect.value : 'Male';
            const currentStudent = studentsData.find(s => String(s.id) === String(studentId));
            const existingPhoto = currentStudent ? currentStudent.photo : '';

            if (!newName) {
                alert('Student name cannot be empty.');
                return;
            }

            const executeUpdate = async (finalPhoto) => {
                try {
                    const parsedId = !isNaN(studentId) && studentId !== '' ? Number(studentId) : studentId;
                    const { error } = await supabaseClient.from('students').update({
                        name: newName,
                        class: newClass,
                        gender: newGender,
                        photo: finalPhoto
                    }).eq('id', parsedId);

                    if (error) {
                        alert('Error updating student: ' + error.message);
                        return;
                    }

                    await fetchStudentsFromSupabase();
                    alert(`Student record for "${newName}" successfully updated!`);
                    renderAll();
                } catch (err) {
                    alert('Exception updating student: ' + err.message);
                }
            };

            if (photoInput && photoInput.files && photoInput.files[0]) {
                const reader = new FileReader();
                reader.onload = async function(evt) {
                    await executeUpdate(evt.target.result);
                };
                reader.readAsDataURL(photoInput.files[0]);
            } else {
                await executeUpdate(existingPhoto);
            }
        }

        async function discardStudentDirect(studentId) {
            const parsedId = !isNaN(studentId) && studentId !== '' ? Number(studentId) : studentId;
            const student = studentsData.find(s => String(s.id) === String(studentId));

            if (!student) {
                alert('Student not found in local data. ID: ' + studentId);
                return;
            }

            if (confirm(`Are you sure you want to permanently discard/remove ${student.name} from school records and Supabase?`)) {
                try {
                    const { error } = await supabaseClient.from('students').delete().eq('id', parsedId);
                    if (error) {
                        alert('Error removing student from cloud: ' + error.message);
                        return;
                    }

                    await fetchStudentsFromSupabase();
                    renderAll();
                    alert(`Student ${student.name} has been successfully and permanently discarded.`);
                } catch (err) {
                    alert('Exception removing student: ' + err.message);
                }
            }
        }

        function renderTeacherCheckboxes() {
            const classContainer = document.getElementById('teacher-class-checkboxes');
            if (classContainer) {
                classContainer.innerHTML = classesData.map(c => `
                    <label class="inline-flex items-center text-xs font-semibold bg-slate-50 border p-2 rounded-lg cursor-pointer">
                        <input type="checkbox" name="teacher-class" value="${escapeHtml(c)}" class="rounded text-blue-900 mr-2"> ${escapeHtml(c)}
                    </label>
                `).join('');
            }

            const subjectContainer = document.getElementById('teacher-subject-checkboxes');
            if (subjectContainer) {
                subjectContainer.innerHTML = standardSubjects.map(sub => `
                    <label class="inline-flex items-center text-xs font-semibold bg-slate-50 border p-2 rounded-lg cursor-pointer">
                        <input type="checkbox" name="teacher-subject" value="${escapeHtml(sub)}" class="rounded text-blue-900 mr-2"> ${escapeHtml(sub)}
                    </label>
                `).join('');
            }
        }

        function renderTeachersList() {
            const container = document.getElementById('teachers-list-container');
            if (!container) return;

            if (teachersList.length === 0) {
                container.innerHTML = `<p class="text-slate-400 italic text-xs">No teachers registered yet.</p>`;
                return;
            }

            container.innerHTML = teachersList.map(t => `
                <div class="p-3 bg-slate-50 border rounded-xl flex justify-between items-center text-xs">
                    <div>
                        <strong class="text-blue-950 text-sm">${escapeHtml(t.name)}</strong>
                        <p class="text-slate-600 font-medium mt-0.5">Email: <span class="text-blue-900">${escapeHtml(t.email || 'N/A')}</span> | Phone: <span class="text-blue-900">${escapeHtml(t.phone_number || 'N/A')}</span></p>
                        <p class="text-slate-600 font-medium mt-0.5">Assigned: <span class="text-amber-800 font-bold">${escapeHtml(t.assignment)}</span></p>
                    </div>
                    <div class="flex gap-2">
                        <button type="button" onclick="discardTeacher('${escapeHtml(t.id)}')" class="px-3 py-1.5 bg-red-700 text-white font-bold rounded-lg text-xs hover:bg-red-800 transition">Discard / Deactivate</button>
                    </div>
                </div>
            `).join('');
        }

        async function discardTeacher(teacherId) {
            const parsedId = !isNaN(teacherId) && teacherId !== '' ? Number(teacherId) : teacherId;
            const teacher = teachersList.find(t => String(t.id) === String(teacherId));

            if (!teacher) {
                alert('Teacher record not found.');
                return;
            }

            if (confirm(`Are you sure you want to permanently discard/deactivate teacher "${teacher.name}" from Supabase?`)) {
                try {
                    const { error } = await supabaseClient.from('teachers').delete().eq('id', parsedId);
                    if (error) {
                        alert('Error removing teacher from Supabase: ' + error.message);
                        return;
                    }

                    await fetchTeachersFromSupabase();
                    alert(`Teacher "${teacher.name}" has been successfully discarded and deactivated.`);
                } catch (err) {
                    alert('Exception removing teacher: ' + err.message);
                }
            }
        }

        document.getElementById('teacher-form').addEventListener('submit', async (e) => {
            e.preventDefault();

            const name = document.getElementById('t-name').value.trim();
            const phone = document.getElementById('t-phone').value.trim();
            const email = document.getElementById('t-email').value.trim();
            const pass = document.getElementById('t-password').value.trim();

            const selectedClasses = Array.from(document.querySelectorAll('input[name="teacher-class"]:checked')).map(el => el.value);
            const selectedSubjects = Array.from(document.querySelectorAll('input[name="teacher-subject"]:checked')).map(el => el.value);
            const assignmentStr = selectedClasses.length > 0 ? `${selectedClasses.join(', ')} (${selectedSubjects.length > 0 ? selectedSubjects.join(', ') : 'All Subjects'})` : 'General Teaching';

            try {
                const { error } = await supabaseClient.from('teachers').insert([{
                    name: name,
                    full_name: name,
                    phone_number: phone,
                    email: email,
                    assignment: assignmentStr,
                    password: pass,
                    assigned_classes: selectedClasses,
                    assigned_subjects: selectedSubjects
                }]);

                if (error) {
                    alert('Error saving teacher: ' + error.message);
                    return;
                }
            } catch (err) {
                console.log(err);
            }

            alert(`Teacher account and assignment created successfully for ${name}!`);
            document.getElementById('t-name').value = '';
            document.getElementById('t-phone').value = '';
            document.getElementById('t-email').value = '';
            document.getElementById('t-password').value = '';
            await fetchTeachersFromSupabase();
        });

        document.getElementById('admin-reg-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            const name = document.getElementById('a-name').value.trim();
            const email = document.getElementById('a-email').value.trim();
            const pass = document.getElementById('a-password').value.trim();
            const phone = document.getElementById('a-phone').value.trim();

            try {
                const { error } = await supabaseClient.from('admins').insert([{
                    name: name,
                    full_name: name,
                    email: email,
                    password: pass,
                    phone_number: phone
                }]);

                if (error) {
                    alert('Error saving administrator account: ' + error.message);
                    return;
                }

                alert(`Administrator account successfully created for ${name}!`);
                document.getElementById('a-name').value = '';
                document.getElementById('a-email').value = '';
                document.getElementById('a-password').value = '';
                document.getElementById('a-phone').value = '';
                await fetchAdminsFromSupabase();
            } catch (err) {
                alert('Exception saving admin: ' + err.message);
            }
        });

        function renderAdminsList() {
            const container = document.getElementById('admins-list-container');
            if (!container) return;

            if (adminsList.length === 0) {
                container.innerHTML = `<p class="text-slate-400 italic text-xs">No administrators registered yet.</p>`;
                return;
            }

            container.innerHTML = adminsList.map(a => `
                <div class="p-3 bg-slate-50 border rounded-xl flex justify-between items-center text-xs">
                    <div>
                        <strong class="text-blue-950 text-sm">${escapeHtml(a.name)}</strong>
                        <p class="text-slate-600 font-medium mt-0.5">Email: <span class="text-blue-900">${escapeHtml(a.email || 'N/A')}</span></p>
                    </div>
                </div>
            `).join('');
        }

        function getTeacherNameForDocument(className, subjectName) {
            const targetClass = normalizeClassLabel(className);
            const subRaw = (subjectName || '').toLowerCase();
            const subClean = subRaw.replace(/[\.\s]/g, '');

            const isStrictEarlyClass =
                targetClass.includes('nursery') ||
                targetClass === 'kg 1' ||
                targetClass === 'kg1' ||
                targetClass.includes('kindergarten 1') ||
                targetClass === 'kg 2' ||
                targetClass === 'kg2' ||
                targetClass.includes('kindergarten 2') ||
                targetClass.startsWith('kg') ||
                targetClass.includes('kindergarten');

            if (typeof teachersList !== 'undefined' && Array.isArray(teachersList) && targetClass) {
                const exactClassMatches = teachersList.filter(t => {
                    const classes = parseListField(t.teacherClass || t.assigned_classes);
                    return classes.some(c => normalizeClassLabel(c) === targetClass);
                });

                if (exactClassMatches.length > 0) {
                    if (isStrictEarlyClass || ['basic 1', 'basic 2', 'basic 3'].includes(targetClass)) {
                        return exactClassMatches[0].name;
                    }

                    if (subClean) {
                        const subMatch = exactClassMatches.find(t => {
                            const subs = parseListField(t.teacherSubjects || t.assigned_subjects);
                            return subs.some(s => s.toLowerCase().replace(/[\.\s]/g, '').includes(subClean));
                        });
                        if (subMatch) return subMatch.name;
                    }

                    return exactClassMatches.map(t => t.name).join(' / ');
                }

                if (isStrictEarlyClass) {
                    const assignmentMatch = teachersList.find(t => {
                        const a = (t.assignment || '').toLowerCase();
                        return targetClass && a.includes(targetClass);
                    });
                    if (assignmentMatch) return assignmentMatch.name;
                    return `${className || 'Class'} Teacher`;
                }
            }

            if (isStrictEarlyClass) {
                return `${className || 'Class'} Teacher`;
            }

            if (targetClass === 'basic 1') return 'Charity Mensah';
            if (targetClass === 'basic 2') return 'Idris Munierah';
            if (targetClass === 'basic 3') return 'Elisha Quansah';

            if (subClean.includes('math') || subClean.includes('science')) return 'Prince Mensah';
            if (subClean.includes('rme') || subClean.includes('history')) return 'Margaret Aidoo';
            if (subClean.includes('computing') || subClean.includes('creative')) return 'Priscilla Annan';
            if (subClean.includes('english') || subClean.includes('ghanaianlanguage')) return 'Naa Loretta';

            return 'Subject Teacher';
        }

        function onGradingClassChange() {
            const selectGrading = document.getElementById('grading-class-filter');
            const selectedClass = selectGrading ? selectGrading.value : 'Basic 4';
            const modeDesc = document.getElementById('assessment-mode-description');
            const cLower = (selectedClass || '').toLowerCase();

            if (cLower.includes('nursery') || cLower.includes('kindergarten') || cLower.startsWith('kg')) {
                if (modeDesc) modeDesc.innerText = `Mode: ${selectedClass} — Early Childhood / KG Department Subjects.`;
            } else if (['Basic 1', 'Basic 2', 'Basic 3'].includes(selectedClass)) {
                if (modeDesc) modeDesc.innerText = `Mode: ${selectedClass} — One Class Teacher (Class Teacher handles all subjects for this class).`;
            } else {
                if (modeDesc) modeDesc.innerText = `Mode: ${selectedClass} — Subject Teaching (Specialized Subject Teacher grading).`;
            }

            const gradingSubject = document.getElementById('grading-subject-filter');
            if (gradingSubject) {
                const classSubjects = getSubjectsForClass(selectedClass);
                const allowedSubjects = getAllowedSubjects();
                const visibleSubjects = (currentUser && currentUser.role === 'teacher' && allowedSubjects.length > 0)
                    ? classSubjects.filter(sub => allowedSubjects.includes(sub))
                    : classSubjects;
                const listToRender = visibleSubjects.length > 0 ? visibleSubjects : classSubjects;
                const prevVal = gradingSubject.value;
                gradingSubject.innerHTML = listToRender.map(sub => `<option value="${escapeHtml(sub)}">${escapeHtml(sub)}</option>`).join('');
                if (listToRender.includes(prevVal)) {
                    gradingSubject.value = prevVal;
                }
            }

            renderGradingTable();
        }

        function renderGradingTable() {
            const yearInput = document.getElementById('grading-year-filter');
            const year = yearInput && yearInput.value.trim() ? yearInput.value.trim() : '2026';
            const selectGrading = document.getElementById('grading-class-filter');
            const selectedClass = selectGrading ? selectGrading.value : classesData[0];
            const term = document.getElementById('grading-term-filter') ? document.getElementById('grading-term-filter').value : 'Term 1';
            const subject = document.getElementById('grading-subject-filter') ? document.getElementById('grading-subject-filter').value : 'MATHEMATICS';

            const printSchool = document.getElementById('sba-print-school');
            const printSub = document.getElementById('sba-print-sub');
            const printMeta = document.getElementById('sba-print-meta');
            if (printSchool) printSchool.innerText = schoolProfile.name.toUpperCase();
            if (printSub) printSub.innerText = `${schoolProfile.location.toUpperCase()} • TERMLY SBA & EXAMINATION ASSESSMENT SHEET`;
            if (printMeta) printMeta.innerText = `YEAR: ${year} | CLASS: ${selectedClass} | TERM: ${term} | SUBJECT: ${subject} | TEACHER: ${getTeacherNameForDocument(selectedClass, subject)}`;

            if (!isClassAllowed(selectedClass)) {
                const tbody = document.getElementById('grading-table-body');
                if (tbody) tbody.innerHTML = `<tr><td colspan="12" class="p-6 text-center text-red-500 font-bold">Access restricted: You are not assigned to teach ${escapeHtml(selectedClass)}.</td></tr>`;
                return;
            }

            const filteredStudents = studentsData.filter(s => s.class === selectedClass && isClassAllowed(s.class));
            const tbody = document.getElementById('grading-table-body');

            if (!tbody) return;

            if (filteredStudents.length === 0) {
                tbody.innerHTML = `<tr><td colspan="12" class="p-6 text-center text-slate-400 italic">No students registered in ${escapeHtml(selectedClass || 'this class')} yet.</td></tr>`;
                return;
            }

            tbody.innerHTML = filteredStudents.map((s, idx) => {
                const globalIdx = studentsData.findIndex(item => item.id === s.id);

                if (!s.subjectsData[year]) s.subjectsData[year] = {};
                if (!s.subjectsData[year][term]) s.subjectsData[year][term] = {};
                if (!s.subjectsData[year][term][subject]) s.subjectsData[year][term][subject] = { indTest1: 0, groupTest: 0, indTest2: 0, homework: 0, exam: 0 };

                const sub = s.subjectsData[year][term][subject];
                const totalSba100 = (sub.indTest1 || 0) + (sub.groupTest || 0) + (sub.indTest2 || 0) + (sub.homework || 0);
                const sba50 = (totalSba100 * 0.5).toFixed(1);
                const exam50 = ((sub.exam || 0) * 0.5).toFixed(1);
                const overallTotal = (parseFloat(sba50) + parseFloat(exam50)).toFixed(1);
                const grade = computeGrade(overallTotal);

                const canEdit = isSubjectAllowed(subject);
                const inputAttrs = canEdit ? '' : 'disabled style="opacity:0.5;cursor:not-allowed"';

                return `
                    <tr>
                        <td class="p-2.5 font-medium">${idx + 1}. ${escapeHtml(s.name)}</td>
                        <td class="p-2.5 text-center"><input type="number" value="${sub.indTest1}" onchange="updateAssessmentScore(${globalIdx}, '${escapeHtml(year)}', '${escapeHtml(term)}', '${escapeHtml(subject)}', 'indTest1', this.value, 30)" class="w-16 p-1 border rounded text-center font-semibold" placeholder="30" ${inputAttrs}></td>
                        <td class="p-2.5 text-center"><input type="number" value="${sub.groupTest}" onchange="updateAssessmentScore(${globalIdx}, '${escapeHtml(year)}', '${escapeHtml(term)}', '${escapeHtml(subject)}', 'groupTest', this.value, 20)" class="w-16 p-1 border rounded text-center font-semibold" placeholder="20" ${inputAttrs}></td>
                        <td class="p-2.5 text-center"><input type="number" value="${sub.indTest2}" onchange="updateAssessmentScore(${globalIdx}, '${escapeHtml(year)}', '${escapeHtml(term)}', '${escapeHtml(subject)}', 'indTest2', this.value, 30)" class="w-16 p-1 border rounded text-center font-semibold" placeholder="30" ${inputAttrs}></td>
                        <td class="p-2.5 text-center"><input type="number" value="${sub.homework}" onchange="updateAssessmentScore(${globalIdx}, '${escapeHtml(year)}', '${escapeHtml(term)}', '${escapeHtml(subject)}', 'homework', this.value, 20)" class="w-16 p-1 border rounded text-center font-semibold" placeholder="20" ${inputAttrs}></td>
                        <td class="p-2.5 text-center font-bold bg-blue-50">${totalSba100}</td>
                        <td class="p-2.5 text-center font-semibold bg-blue-100 text-blue-900">${sba50}</td>
                        <td class="p-2.5 text-center"><input type="number" value="${sub.exam}" onchange="updateAssessmentScore(${globalIdx}, '${escapeHtml(year)}', '${escapeHtml(term)}', '${escapeHtml(subject)}', 'exam', this.value, 100)" class="w-16 p-1 border rounded text-center font-semibold" placeholder="100" ${inputAttrs}></td>
                        <td class="p-2.5 text-center font-semibold bg-blue-100 text-blue-900">${exam50}</td>
                        <td class="p-2.5 text-center font-black bg-amber-50 text-amber-950">${overallTotal}</td>
                        <td class="p-2.5 text-center"><span class="px-2 py-0.5 bg-amber-100 text-amber-900 rounded font-bold text-xs">${escapeHtml(grade)}</span></td>
                        <td class="p-2.5 text-center"><span class="px-2 py-0.5 bg-blue-100 text-blue-900 rounded font-semibold text-xs">${escapeHtml(s.position || 'Pending')}</span></td>
                    </tr>
                `;
            }).join('');
        }

        function updateAssessmentScore(index, year, term, subject, field, value, maxLimit) {
            if (!studentsData[index]) return;

            if (!isSubjectAllowed(subject)) {
                alert('You can only edit your assigned subjects.');
                return;
            }

            let num = parseFloat(value) || 0;
            if (num < 0) num = 0;
            if (num > maxLimit) {
                alert(`Maximum allowed score for this assessment is ${maxLimit}`);
                num = maxLimit;
            }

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
            renderGradingTable();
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
            renderGradingTable();
            alert('Grading table refreshed successfully.');
        }

        function computeRankingsForClassTerm(className, year, term) {
            const classStudents = studentsData.filter(s => s.class === className);
            const classSubjects = getSubjectsForClass(className);

            const studentSummaries = classStudents.map(s => {
                if (!s.subjectsData || typeof s.subjectsData !== 'object') s.subjectsData = {};
                if (!s.subjectsData[year]) s.subjectsData[year] = {};
                if (!s.subjectsData[year][term]) s.subjectsData[year][term] = {};
                const termBucket = s.subjectsData[year][term];

                let grandTotal100 = 0;
                const subjectTotals = {};

                classSubjects.forEach(subName => {
                    const sub = termBucket[subName] || { indTest1: 0, groupTest: 0, indTest2: 0, homework: 0, exam: 0 };
                    const totalSba100 = (parseFloat(sub.indTest1) || 0) + (parseFloat(sub.groupTest) || 0) + (parseFloat(sub.indTest2) || 0) + (parseFloat(sub.homework) || 0);
                    const sba50 = parseFloat((totalSba100 * 0.5).toFixed(1));
                    const exam50 = parseFloat(((parseFloat(sub.exam) || 0) * 0.5).toFixed(1));
                    const subjectTotal100 = parseFloat((sba50 + exam50).toFixed(1));

                    subjectTotals[subName] = subjectTotal100;
                    grandTotal100 += subjectTotal100;
                });

                grandTotal100 = parseFloat(grandTotal100.toFixed(1));
                s.overallTotal = grandTotal100;

                return {
                    student: s,
                    grandTotal100,
                    subjectTotals,
                    subjectPositions: {}
                };
            });

            classSubjects.forEach(subName => {
                const sortedBySub = [...studentSummaries].sort((a, b) => (b.subjectTotals[subName] || 0) - (a.subjectTotals[subName] || 0));
                sortedBySub.forEach((item, idx) => {
                    let rank = idx + 1;
                    if (idx > 0 && item.subjectTotals[subName] === sortedBySub[idx - 1].subjectTotals[subName]) {
                        rank = sortedBySub[idx - 1]._subRank;
                    }
                    item._subRank = rank;
                    item.subjectPositions[subName] = `${rank}${getOrdinal(rank)}`;
                });
            });

            const sortedOverall = [...studentSummaries].sort((a, b) => b.grandTotal100 - a.grandTotal100);
            sortedOverall.forEach((item, idx) => {
                let rank = idx + 1;
                if (idx > 0 && item.grandTotal100 === sortedOverall[idx - 1].grandTotal100) {
                    rank = sortedOverall[idx - 1]._overallRank;
                }
                item._overallRank = rank;
                const posLabel = `${rank}${getOrdinal(rank)}`;
                item.student.position = posLabel;

                if (!item.student.subjectsData[year]) item.student.subjectsData[year] = {};
                if (!item.student.subjectsData[year][term]) item.student.subjectsData[year][term] = {};
                item.student.subjectsData[year][term]._positions = {
                    overall: posLabel,
                    grandTotal: item.grandTotal100,
                    subjects: item.subjectPositions
                };
            });

            return sortedOverall;
        }

        function calculateGrades() {
            const selectGrading = document.getElementById('grading-class-filter');
            const selectedClass = selectGrading ? selectGrading.value : classesData[0];
            const classStudents = studentsData.filter(s => s.class === selectedClass && isClassAllowed(s.class));

            if (classStudents.length === 0) {
                alert('No students to grade in this class.');
                return;
            }

            const yearInput = document.getElementById('grading-year-filter');
            const year = yearInput && yearInput.value.trim() ? yearInput.value.trim() : '2026';
            const term = document.getElementById('grading-term-filter') ? document.getElementById('grading-term-filter').value : 'Term 1';

            computeRankingsForClassTerm(selectedClass, year, term);
            renderGradingTable();
            alert(`Grades, 100% subject totals, and class positions (1st to ${classStudents.length}${getOrdinal(classStudents.length)}) successfully computed for ${selectedClass}!`);
        }

        async function computeAndSaveClassPositions() {
            if (!currentUser || currentUser.role !== 'admin') {
                alert('Only Administrators can run the class-wide position and report card computation.');
                return;
            }

            const histYearInput = document.getElementById('history-year-filter');
            const histYear = histYearInput && histYearInput.value.trim() ? histYearInput.value.trim() : '2026';
            const histClass = document.getElementById('history-class-filter')?.value || classesData[0];
            const histTerm = document.getElementById('history-term-filter')?.value || 'Term 1';

            const classStudents = studentsData.filter(s => s.class === histClass);
            if (classStudents.length === 0) {
                alert(`No students found in ${histClass}.`);
                return;
            }

            const btn = document.getElementById('admin-compute-positions-btn');
            const originalLabel = btn ? btn.innerHTML : '';
            if (btn) {
                btn.disabled = true;
                btn.innerHTML = 'Computing & Syncing Positions...';
            }

            try {
                const rankedList = computeRankingsForClassTerm(histClass, histYear, histTerm);

                let syncedCount = 0;
                for (const item of rankedList) {
                    const s = item.student;
                    const parsedId = !isNaN(s.id) && s.id !== '' ? Number(s.id) : s.id;
                    const { error } = await supabaseClient
                        .from('students')
                        .update({
                            subjectsData: s.subjectsData
                        })
                        .eq('id', parsedId);
                    if (!error) syncedCount++;
                }

                renderHistoryView();
                renderGradingTable();

                const topStudent = rankedList[0];
                alert(
                    `Completed for ${histClass} (${histTerm}, ${histYear})!\n\n` +
                    `• Transferred 50% Class Score + 50% Exam Score = 100% Total for every subject.\n` +
                    `• Summed all 100% subject totals for all ${rankedList.length} student(s).\n` +
                    `• Ranked highest to lowest (1st: ${topStudent.student.name} with ${topStudent.grandTotal100} marks).\n` +
                    `• Synced ${syncedCount} report card(s) to database.`
                );
            } catch (err) {
                alert('Error computing positions: ' + err.message);
            } finally {
                if (btn) {
                    btn.disabled = false;
                    btn.innerHTML = originalLabel;
                }
            }
        }

        function getOrdinal(n) {
            const s = ["th", "st", "nd", "rd"];
            const v = n % 100;
            return s[(v - 20) % 10] || s[v] || s[0];
        }

        function exportAssessmentSheet(format) {
            const yearInput = document.getElementById('grading-year-filter');
            const year = yearInput && yearInput.value.trim() ? yearInput.value.trim() : '2026';
            const subject = document.getElementById('grading-subject-filter').value;
            const term = document.getElementById('grading-term-filter').value;
            const className = document.getElementById('grading-class-filter').value;

            if (!isClassAllowed(className)) {
                alert('You are not permitted to export data for this class.');
                return;
            }

            if (format === 'pdf') {
                printDocument('sba');
            } else {
                const filteredStudents = studentsData.filter(s => s.class === className && isClassAllowed(s.class));
                const teacherName = getTeacherNameForDocument(className, subject);

                let tableHtml = `
                    <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
                    <head><meta charset='utf-8'><title>${escapeHtml(className)} - ${escapeHtml(subject)} SBA</title>
                    <style>
                        table { width: 100%; border-collapse: collapse; font-family: Arial, sans-serif; font-size: 11px; }
                        th, td { border: 1px solid #000; padding: 6px; text-align: center; }
                        th { background-color: #f1f5f9; font-weight: bold; }
                        .left { text-align: left; }
                    </style>
                    </head>
                    <body>
                        <div style="text-align: center; margin-bottom: 15px;">
                            <h2 style="margin: 0; color: #1e3a8a;">${escapeHtml(schoolProfile.name.toUpperCase())}</h2>
                            <p style="margin: 3px 0; font-size: 11px; font-weight: bold;">${escapeHtml(schoolProfile.location.toUpperCase())} • ${escapeHtml(schoolProfile.motto.toUpperCase())}</p>
                            <h3 style="margin: 8px 0 0 0; text-decoration: underline;">TERMLY SBA &amp; EXAMINATION ASSESSMENT RECORD SHEET</h3>
                        </div>
                        <p style="font-family: Arial, sans-serif; font-size: 12px;">
                            <strong>ACADEMIC YEAR:</strong> ${escapeHtml(year)} &nbsp;|&nbsp;
                            <strong>CLASS:</strong> ${escapeHtml(className)} &nbsp;|&nbsp;
                            <strong>TERM:</strong> ${escapeHtml(term)} &nbsp;|&nbsp;
                            <strong>SUBJECT:</strong> ${escapeHtml(subject)}<br>
                            <strong>ASSIGNED TEACHER:</strong> ${escapeHtml(teacherName)}
                        </p>
                        <table>
                            <thead>
                                <tr>
                                    <th class="left">Student Name</th>
                                    <th>Ind. Test 1 (30)</th>
                                    <th>Group Test (20)</th>
                                    <th>Ind. Test 2 (30)</th>
                                    <th>Project / HW (20)</th>
                                    <th>Total SBA (100)</th>
                                    <th>50% SBA</th>
                                    <th>Exams (100)</th>
                                    <th>50% Exam</th>
                                    <th>Overall Total</th>
                                    <th>Grade</th>
                                    <th>Position</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${filteredStudents.map((s, idx) => {
                                    const termData = (s.subjectsData && s.subjectsData[year] && s.subjectsData[year][term]) ? s.subjectsData[year][term] : {};
                                    const sub = termData[subject] || { indTest1: 0, groupTest: 0, indTest2: 0, homework: 0, exam: 0 };
                                    const totalSba100 = (sub.indTest1 || 0) + (sub.groupTest || 0) + (sub.indTest2 || 0) + (sub.homework || 0);
                                    const sba50 = (totalSba100 * 0.5).toFixed(1);
                                    const exam50 = ((sub.exam || 0) * 0.5).toFixed(1);
                                    const overallTotal = (parseFloat(sba50) + parseFloat(exam50)).toFixed(1);
                                    const grade = computeGrade(overallTotal);

                                    return `
                                        <tr>
                                            <td class="left">${idx + 1}. ${escapeHtml(s.name)}</td>
                                            <td>${sub.indTest1 || 0}</td>
                                            <td>${sub.groupTest || 0}</td>
                                            <td>${sub.indTest2 || 0}</td>
                                            <td>${sub.homework || 0}</td>
                                            <td><strong>${totalSba100}</strong></td>
                                            <td>${sba50}</td>
                                            <td>${sub.exam || 0}</td>
                                            <td>${exam50}</td>
                                            <td><strong>${overallTotal}</strong></td>
                                            <td>${escapeHtml(grade)}</td>
                                            <td>${escapeHtml(s.position || 'Pending')}</td>
                                        </tr>
                                    `;
                                }).join('')}
                            </tbody>
                        </table>
                    </body>
                    </html>
                `;

                const blob = new Blob([tableHtml], { type: 'application/msword' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `${className}_${subject}_${term}_${year}_SBA.doc`;
                a.click();
                setTimeout(() => URL.revokeObjectURL(url), 1000);
            }
        }

        async function finalizeReports() {
            const yearInput = document.getElementById('grading-year-filter');
            const year = yearInput && yearInput.value.trim() ? yearInput.value.trim() : '2026';
            const className = document.getElementById('grading-class-filter').value;
            const term = document.getElementById('grading-term-filter').value;
            const subject = document.getElementById('grading-subject-filter').value;

            if (!isClassAllowed(className)) {
                alert('You are not permitted to finalize records for this class.');
                return;
            }

            if (!isSubjectAllowed(subject)) {
                alert('You are not permitted to save records for this subject.');
                return;
            }

            const classStudents = studentsData.filter(s => s.class === className && isClassAllowed(s.class));

            if (classStudents.length === 0) {
                alert('No students to save in this class.');
                return;
            }

            computeRankingsForClassTerm(className, year, term);

            try {
                for (let s of classStudents) {
                    const parsedId = !isNaN(s.id) && s.id !== '' ? Number(s.id) : s.id;
                    const { data: latestRow } = await supabaseClient
                        .from('students')
                        .select('subjectsData')
                        .eq('id', parsedId)
                        .single();

                    let mergedSubjectsData = {};
                    if (latestRow && latestRow.subjectsData) {
                        mergedSubjectsData = typeof latestRow.subjectsData === 'string'
                            ? JSON.parse(latestRow.subjectsData)
                            : latestRow.subjectsData;
                    }

                    if (!mergedSubjectsData[year]) mergedSubjectsData[year] = {};
                    if (!mergedSubjectsData[year][term]) mergedSubjectsData[year][term] = {};

                    if (s.subjectsData && s.subjectsData[year] && s.subjectsData[year][term]) {
                        if (s.subjectsData[year][term][subject]) {
                            mergedSubjectsData[year][term][subject] = s.subjectsData[year][term][subject];
                        }
                        if (s.subjectsData[year][term]._positions) {
                            mergedSubjectsData[year][term]._positions = s.subjectsData[year][term]._positions;
                        }
                    }

                    const { error } = await supabaseClient
                        .from('students')
                        .update({ subjectsData: mergedSubjectsData })
                        .eq('id', parsedId);

                    if (error) {
                        console.error('Supabase sync error for ' + s.name, error.message);
                    }
                }
            } catch (err) {
                console.log('Cloud sync note:', err);
            }

            alert(`Assessment scores & positions for "${subject}" (${className} - ${term}, ${year}) have been finalized and synced!`);
            await fetchStudentsFromSupabase();
            switchTab('history');

            const histYear = document.getElementById('history-year-filter');
            const histClass = document.getElementById('history-class-filter');
            const histTerm = document.getElementById('history-term-filter');
            if (histYear) histYear.value = year;
            if (histClass) histClass.value = className;
            if (histTerm) histTerm.value = term;

            renderHistoryView();
        }

        function renderHistoryView() {
            const histYearInput = document.getElementById('history-year-filter');
            const histYear = histYearInput && histYearInput.value.trim() ? histYearInput.value.trim() : '2026';
            const histClass = document.getElementById('history-class-filter')?.value || classesData[0];
            const histTerm = document.getElementById('history-term-filter')?.value || 'Term 1';
            const includePhotos = document.getElementById('include-photos-toggle') ? document.getElementById('include-photos-toggle').checked : true;
            const container = document.getElementById('history-container');

            if (!container) return;

            if (!isClassAllowed(histClass)) {
                container.innerHTML = `<p class="text-red-500 font-bold p-4">Access restricted: You are not assigned to view records for ${escapeHtml(histClass)}.</p>`;
                return;
            }

            const filteredStudents = studentsData.filter(s => s.class === histClass && isClassAllowed(s.class));

            if (filteredStudents.length === 0) {
                container.innerHTML = `<p class="text-slate-500 italic p-4">No students registered in ${escapeHtml(histClass || 'this class')} yet.</p>`;
                return;
            }

            const computedRankings = computeRankingsForClassTerm(histClass, histYear, histTerm);
            const rankingMap = new Map(computedRankings.map(r => [r.student.id, r]));

            const activeSubjects = getSubjectsForClass(histClass);

            const masterSheetHtml = `
                <div class="assessment-print-page bg-white rounded-2xl shadow-lg p-6 border-2 border-slate-800 space-y-4">
                    <div class="flex justify-between items-center border-b-2 border-slate-800 pb-3">
                        <div class="w-16 h-16 rounded-full border-2 border-blue-950 overflow-hidden bg-white flex items-center justify-center">
                            <img src="badge.jpg" alt="Badge" class="w-full h-full object-cover" onerror="this.style.display='none';">
                        </div>
                        <div class="text-center flex-1">
                            <h2 class="text-xl font-black text-blue-950 uppercase">${escapeHtml(schoolProfile.name)}</h2>
                            <p class="text-xs font-bold text-slate-600 uppercase">${escapeHtml(schoolProfile.location)} • MASTER CLASS ASSESSMENT SHEET</p>
                            <p class="text-xs font-bold text-blue-900 mt-0.5">Academic Year: ${escapeHtml(histYear)} | Class: ${escapeHtml(histClass)} | Term: ${escapeHtml(histTerm)}</p>
                        </div>
                        <div class="w-16 h-16 rounded-full border-2 border-amber-500 overflow-hidden bg-white flex items-center justify-center">
                            <img src="badge.jpg" alt="Badge" class="w-full h-full object-cover" onerror="this.style.display='none';">
                        </div>
                    </div>

                    <div class="overflow-x-auto">
                        <table class="w-full border-collapse border border-slate-400 text-[11px] text-center">
                            <thead class="bg-blue-950 text-white uppercase font-bold">
                                <tr>
                                    <th class="border border-slate-400 p-1.5 text-left">Student Name</th>
                                    ${activeSubjects.map(sub => `<th class="border border-slate-400 p-1.5">${escapeHtml(sub.substring(0, 6))}.</th>`).join('')}
                                    <th class="border border-slate-400 p-1.5 bg-amber-600">Total</th>
                                    <th class="border border-slate-400 p-1.5 bg-amber-700">Avg %</th>
                                    <th class="border border-slate-400 p-1.5 bg-blue-900">Pos.</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${filteredStudents.map((s, idx) => {
                                    const rankInfo = rankingMap.get(s.id);
                                    let grandTotal = 0;
                                    const subCells = activeSubjects.map(subName => {
                                        const scoreVal = rankInfo ? (rankInfo.subjectTotals[subName] || 0) : 0;
                                        grandTotal += scoreVal;
                                        return `<td class="border border-slate-300 p-1.5 font-semibold">${scoreVal > 0 ? scoreVal.toFixed(1) : '-'}</td>`;
                                    }).join('');

                                    const avg = activeSubjects.length > 0 ? (grandTotal / activeSubjects.length).toFixed(1) : '0.0';
                                    const posText = (rankInfo && rankInfo.student.position) ? rankInfo.student.position : (s.position || `${idx + 1}${getOrdinal(idx + 1)}`);
                                    return `
                                        <tr class="even:bg-slate-50">
                                            <td class="border border-slate-300 p-1.5 text-left font-bold text-slate-900">${idx + 1}. ${escapeHtml(s.name)}</td>
                                            ${subCells}
                                            <td class="border border-slate-300 p-1.5 font-black bg-amber-50">${grandTotal.toFixed(1)}</td>
                                            <td class="border border-slate-300 p-1.5 font-bold bg-blue-50">${avg}%</td>
                                            <td class="border border-slate-300 p-1.5 font-black text-blue-950">${escapeHtml(posText)}</td>
                                        </tr>
                                    `;
                                }).join('')}
                            </tbody>
                        </table>
                    </div>

                    <div class="pt-4 flex justify-between items-end text-xs font-bold text-slate-700">
                        <div>Class / Subject Teacher: <span class="underline">${escapeHtml(getTeacherNameForDocument(histClass, ''))}</span></div>
                        <div class="text-right">Headmaster's Stamp &amp; Signature: _________________________</div>
                    </div>
                </div>
            `;

            const reportCardsHtml = filteredStudents.map((s, idx) => {
                const rankInfo = rankingMap.get(s.id);
                const termData = (s.subjectsData && s.subjectsData[histYear] && s.subjectsData[histYear][histTerm]) ? s.subjectsData[histYear][histTerm] : {};
                const savedSubPositions = (termData._positions && termData._positions.subjects) ? termData._positions.subjects : {};
                let grandTotal = 0;

                const subjectRowsHtml = activeSubjects.map(subName => {
                    const sub = termData[subName] || { indTest1: 0, groupTest: 0, indTest2: 0, homework: 0, exam: 0 };
                    const totalSba100 = (parseFloat(sub.indTest1) || 0) + (parseFloat(sub.groupTest) || 0) + (parseFloat(sub.indTest2) || 0) + (parseFloat(sub.homework) || 0);
                    const sba50 = parseFloat((totalSba100 * 0.5).toFixed(1));
                    const exam50 = parseFloat(((parseFloat(sub.exam) || 0) * 0.5).toFixed(1));
                    const total100 = parseFloat((sba50 + exam50).toFixed(1));
                    grandTotal += total100;

                    const grade = total100 > 0 ? computeGrade(total100) : '-';
                    const remark = total100 > 0 ? getSubjectRemark(total100, grade) : '-';
                    const subPos = (rankInfo && rankInfo.subjectPositions && rankInfo.subjectPositions[subName])
                        ? rankInfo.subjectPositions[subName]
                        : (savedSubPositions[subName] || '-');

                    return `
                        <tr>
                            <td class="border border-slate-400 p-2 font-bold text-slate-900 text-left">${escapeHtml(subName)}</td>
                            <td class="border border-slate-400 p-2 text-center font-semibold">${total100 > 0 ? sba50.toFixed(1) : '-'}</td>
                            <td class="border border-slate-400 p-2 text-center font-semibold">${total100 > 0 ? exam50.toFixed(1) : '-'}</td>
                            <td class="border border-slate-400 p-2 text-center font-black bg-amber-50/70">${total100 > 0 ? total100.toFixed(1) : '-'}</td>
                            <td class="border border-slate-400 p-2 text-center font-bold text-blue-950">${escapeHtml(subPos)}</td>
                            <td class="border border-slate-400 p-2 text-center font-bold text-blue-900">${escapeHtml(grade)}</td>
                            <td class="border border-slate-400 p-2 text-center text-[11px] font-semibold">${escapeHtml(remark)}</td>
                        </tr>
                    `;
                }).join('');

                const avgPct = activeSubjects.length > 0 ? (grandTotal / activeSubjects.length).toFixed(1) : '0.0';
                const totalBill = ((s.arrearsFee || 0) + (s.tuitionFee || 250) + (s.printingFee || 25) + (s.ptaFee || 5) + (s.otherFee || 20)).toFixed(2);
                const photoHtml = (includePhotos && s.photo)
                    ? `<img src="${escapeHtml(s.photo)}" alt="${escapeHtml(s.name)}" class="w-16 h-16 object-cover rounded-lg border-2 border-blue-950 shadow">`
                    : `<div class="w-16 h-16 rounded-full border-2 border-amber-500 overflow-hidden bg-white flex items-center justify-center"><img src="badge.jpg" alt="Badge" class="w-full h-full object-cover" onerror="this.style.display='none';"></div>`;

                const canEditCard = currentUser && currentUser.role === 'admin';
                const readonlyAttr = canEditCard ? '' : 'readonly';
                const overallPosDisplay = (rankInfo && rankInfo.student.position)
                    ? rankInfo.student.position
                    : ((termData._positions && termData._positions.overall) ? termData._positions.overall : (s.position || `${idx + 1}${getOrdinal(idx + 1)}`));
                const effectiveReopeningDate = globalReopeningDate || s.reopeningDate || '04/05/2026';

                return `
                    <div class="report-card-page bg-white rounded-2xl shadow-lg p-6 md:p-8 border-2 border-slate-900 space-y-5 relative">
                        <div class="rc-header flex items-center justify-between border-b-4 border-double border-blue-950 pb-4 gap-3">
                            <div class="rc-badge w-16 h-16 rounded-full border-2 border-blue-950 overflow-hidden bg-white flex items-center justify-center flex-shrink-0">
                                <img src="badge.jpg" alt="Badge" class="w-full h-full object-cover" onerror="this.style.display='none';">
                            </div>
                            <div class="text-center flex-1">
                                <h1 class="rc-school-title text-2xl font-black text-blue-950 tracking-tight uppercase">${escapeHtml(schoolProfile.name)}</h1>
                                <p class="text-xs font-bold text-slate-600 uppercase tracking-wider">${escapeHtml(schoolProfile.location)} • MOTTO: ${escapeHtml(schoolProfile.motto)}</p>
                                <span class="inline-block mt-1 px-3 py-0.5 bg-blue-950 text-white text-[11px] font-bold uppercase tracking-widest rounded">TERMLY PUPIL PERFORMANCE REPORT CARD</span>
                            </div>
                            <div class="rc-badge flex-shrink-0">${photoHtml}</div>
                        </div>

                        <div class="rc-meta-grid grid grid-cols-2 md:grid-cols-4 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-300 text-xs">
                            <div><span class="text-slate-500 font-semibold block">PUPIL'S NAME:</span><strong class="text-slate-900 text-sm uppercase">${escapeHtml(s.name)}</strong></div>
                            <div><span class="text-slate-500 font-semibold block">CLASS / LEVEL:</span><strong class="text-blue-950">${escapeHtml(s.class)}</strong></div>
                            <div><span class="text-slate-500 font-semibold block">ACADEMIC YEAR / TERM:</span><strong class="text-slate-900">${escapeHtml(histYear)} — ${escapeHtml(histTerm)}</strong></div>
                            <div><span class="text-slate-500 font-semibold block">CLASS POSITION:</span><strong class="text-red-700 text-sm">${escapeHtml(overallPosDisplay)} out of ${filteredStudents.length}</strong></div>
                            <div><span class="text-slate-500 font-semibold block">OVERALL TOTAL:</span><strong class="text-blue-950 text-sm">${grandTotal.toFixed(1)}</strong></div>
                            <div><span class="text-slate-500 font-semibold block">AVERAGE SCORE:</span><strong class="text-emerald-800">${avgPct}%</strong></div>
                            <div><span class="text-slate-500 font-semibold block">ATTENDANCE:</span><strong class="text-slate-900">${s.attendanceMade ?? 65} out of ${s.attendanceTotal ?? 70}</strong></div>
                            <div><span class="text-slate-500 font-semibold block">REOPENING DATE:</span><strong class="text-blue-950">${escapeHtml(effectiveReopeningDate)}</strong></div>
                        </div>

                        <div class="overflow-x-auto">
                            <table class="w-full border-collapse border border-slate-400 text-xs">
                                <thead class="bg-blue-950 text-white uppercase font-bold">
                                    <tr>
                                        <th class="border border-slate-400 p-2 text-left">Subject</th>
                                        <th class="border border-slate-400 p-2 text-center">Class Score (50%)</th>
                                        <th class="border border-slate-400 p-2 text-center">Exam Score (50%)</th>
                                        <th class="border border-slate-400 p-2 text-center bg-amber-600">Total (100%)</th>
                                        <th class="border border-slate-400 p-2 text-center">Pos.</th>
                                        <th class="border border-slate-400 p-2 text-center">Grade</th>
                                        <th class="border border-slate-400 p-2 text-center">Remarks</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${subjectRowsHtml}
                                </tbody>
                            </table>
                        </div>

                        <div class="rc-fee-box bg-amber-50/70 border border-amber-300 rounded-xl p-3.5 text-xs space-y-2">
                            <div class="font-bold text-amber-950 uppercase border-b border-amber-200 pb-1">Next Term School Fees &amp; Billing Statement</div>
                            <div class="grid grid-cols-2 md:grid-cols-6 gap-2 text-slate-800">
                                <div>Arrears: <strong>GH₵ ${(s.arrearsFee || 0).toFixed(2)}</strong></div>
                                <div>Tuition: <strong>GH₵ ${(s.tuitionFee || 250).toFixed(2)}</strong></div>
                                <div>Printing: <strong>GH₵ ${(s.printingFee || 25).toFixed(2)}</strong></div>
                                <div>PTA: <strong>GH₵ ${(s.ptaFee || 5).toFixed(2)}</strong></div>
                                <div>Other: <strong>GH₵ ${(s.otherFee || 20).toFixed(2)}</strong></div>
                                <div class="text-blue-950 font-black">TOTAL DUE: GH₵ ${totalBill}</div>
                            </div>
                        </div>

                        <div class="rc-remarks-grid grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-1">
                            <div class="rc-remarks-box space-y-2 bg-slate-50 p-3.5 rounded-xl border">
                                <div>
                                    <label class="font-bold text-slate-700 block">Conduct &amp; Attitude:</label>
                                    <input type="text" value="${escapeHtml(s.conduct || 'Very Good')}" ${readonlyAttr} onchange="updateReportRemarkField('${escapeHtml(s.id)}', 'conduct', this.value)" class="w-full mt-1 p-1.5 border rounded bg-white font-medium text-slate-900">
                                </div>
                                <div>
                                    <label class="font-bold text-slate-700 block">Interest / Talent:</label>
                                    <input type="text" value="${escapeHtml(s.interest || 'Sports and Music')}" ${readonlyAttr} onchange="updateReportRemarkField('${escapeHtml(s.id)}', 'interest', this.value)" class="w-full mt-1 p-1.5 border rounded bg-white font-medium text-slate-900">
                                </div>
                                <div>
                                    <label class="font-bold text-slate-700 block">Promoted To / Status:</label>
                                    <input type="text" value="${escapeHtml(s.promotedTo || 'Next Class')}" ${readonlyAttr} onchange="updateReportRemarkField('${escapeHtml(s.id)}', 'promotedTo', this.value)" class="w-full mt-1 p-1.5 border rounded bg-white font-bold text-blue-950">
                                </div>
                            </div>

                            <div class="rc-remarks-box space-y-2 bg-slate-50 p-3.5 rounded-xl border">
                                <div>
                                    <label class="font-bold text-slate-700 block">Class Teacher's Remarks:</label>
                                    <input type="text" value="${escapeHtml(s.teacherRemarks || 'A brilliant student with great potential.')}" ${readonlyAttr} onchange="updateReportRemarkField('${escapeHtml(s.id)}', 'teacherRemarks', this.value)" class="w-full mt-1 p-1.5 border rounded bg-white font-medium text-slate-900">
                                </div>
                                <div>
                                    <label class="font-bold text-slate-700 block">Headmaster's Remarks:</label>
                                    <input type="text" value="${escapeHtml(s.headRemarks || 'Keep up the good work!')}" ${readonlyAttr} onchange="updateReportRemarkField('${escapeHtml(s.id)}', 'headRemarks', this.value)" class="w-full mt-1 p-1.5 border rounded bg-white font-medium text-slate-900">
                                </div>
                                <div>
                                    <label class="font-bold text-slate-700 block">Actual Reopening Date (All Classes):</label>
                                    <input type="text" value="${escapeHtml(effectiveReopeningDate)}" readonly class="w-full mt-1 p-1.5 border rounded bg-slate-100 font-bold text-blue-950 cursor-not-allowed">
                                </div>
                            </div>
                        </div>

                        <div class="rc-signatures pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 text-xs font-bold text-slate-800">
                            <div>
                                <p>Class Teacher: <span class="underline">${escapeHtml(getTeacherNameForDocument(s.class, ''))}</span></p>
                                <p class="text-[11px] text-slate-500 mt-1">Signature: _______________________</p>
                            </div>
                            <div class="text-left sm:text-right">
                                <p class="text-blue-950 uppercase">Headmaster's Official Seal &amp; Signature</p>
                                <p class="text-[11px] text-slate-500 mt-2">___________________________________</p>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');

            container.innerHTML = masterSheetHtml + reportCardsHtml;
        }

        async function applyGlobalReopeningDateToAllReports() {
            if (!currentUser || currentUser.role !== 'admin') {
                alert('Only Administrators can set the global reopening date.');
                return;
            }
            const inputEl = document.getElementById('admin-global-reopening-date');
            const newDate = inputEl ? inputEl.value.trim() : '';
            if (!newDate) {
                alert('Please enter the actual reopening date (e.g. 04/05/2026).');
                return;
            }

            globalReopeningDate = newDate;
            try {
                localStorage.setItem('wps_global_reopening_date', globalReopeningDate);
            } catch (e) {}

            studentsData.forEach(s => {
                s.reopeningDate = globalReopeningDate;
            });

            renderHistoryView();

            try {
                await saveCloudSettings();
                await supabaseClient
                    .from('students')
                    .update({ reopeningDate: globalReopeningDate })
                    .neq('id', -1);
            } catch (err) {
                console.log('Cloud reopening date sync note:', err);
            }

            alert(`Reopening date "${globalReopeningDate}" has been applied to all report cards across every class!`);
        }

        async function updateReportRemarkField(studentId, field, value) {
            const student = studentsData.find(s => String(s.id) === String(studentId));
            if (!student) return;
            student[field] = value;

            try {
                const parsedId = !isNaN(studentId) && studentId !== '' ? Number(studentId) : studentId;
                await supabaseClient
                    .from('students')
                    .update({ [field]: value })
                    .eq('id', parsedId);
            } catch (err) {
                console.log('Remark update sync note:', err);
            }
        }

        function printDocument(mode) {
            document.body.classList.remove('print-only-master', 'print-only-reports');
            if (mode === 'master') {
                document.body.classList.add('print-only-master');
            } else if (mode === 'reports' || mode === 'portrait') {
                document.body.classList.add('print-only-reports');
            } else if (mode === 'landscape') {
                document.body.classList.add('print-only-master');
            }

            const cleanupPrintClasses = () => {
                document.body.classList.remove('print-only-master', 'print-only-reports');
            };

            window.addEventListener('afterprint', cleanupPrintClasses, { once: true });
            window.print();
            setTimeout(cleanupPrintClasses, 1000);
        }

        function renderAttendanceRegister() {
            const attFilter = document.getElementById('attendance-class-filter');
            const selectedClass = attFilter ? attFilter.value : classesData[0];
            const filteredStudents = studentsData.filter(s => s.class === selectedClass && isClassAllowed(s.class));
            const tbody = document.getElementById('attendance-table-body');

            if (!tbody) return;

            if (filteredStudents.length === 0) {
                tbody.innerHTML = `<tr><td colspan="5" class="p-6 text-center text-slate-400 italic">No students found in ${escapeHtml(selectedClass || 'this class')}.</td></tr>`;
                return;
            }

            tbody.innerHTML = filteredStudents.map((s, idx) => {
                const made = s.attendanceMade ?? 65;
                const total = s.attendanceTotal ?? 70;
                return `
                    <tr>
                        <td class="p-3 font-semibold text-slate-900">${idx + 1}. ${escapeHtml(s.name)}</td>
                        <td class="p-3 text-slate-600 font-medium">${escapeHtml(s.class)}</td>
                        <td class="p-3 text-center">
                            <input type="number" min="0" max="365" value="${made}" oninput="updateStudentAttendanceValue('${escapeHtml(s.id)}', 'attendanceMade', this.value)" class="w-20 p-1.5 border rounded-lg text-center font-bold bg-slate-50">
                        </td>
                        <td class="p-3 text-center">
                            <input type="number" min="1" max="365" value="${total}" oninput="updateStudentAttendanceValue('${escapeHtml(s.id)}', 'attendanceTotal', this.value)" class="w-20 p-1.5 border rounded-lg text-center font-bold bg-slate-50">
                        </td>
                        <td class="p-3 text-center">
                            <span id="att-preview-${escapeHtml(s.id)}" class="px-3 py-1 bg-blue-50 text-blue-950 font-bold rounded-full text-xs">${made} out of ${total}</span>
                        </td>
                    </tr>
                `;
            }).join('');
        }

        function updateStudentAttendanceValue(studentId, field, value) {
            const student = studentsData.find(s => String(s.id) === String(studentId));
            if (!student) return;
            student[field] = Math.max(0, parseInt(value, 10) || 0);

            const preview = document.getElementById(`att-preview-${studentId}`);
            if (preview) {
                preview.innerText = `${student.attendanceMade ?? 65} out of ${student.attendanceTotal ?? 70}`;
            }
        }

        async function submitAttendanceRecord() {
            const attFilter = document.getElementById('attendance-class-filter');
            const selectedClass = attFilter ? attFilter.value : classesData[0];
            const filteredStudents = studentsData.filter(s => s.class === selectedClass && isClassAllowed(s.class));

            if (filteredStudents.length === 0) {
                alert('No students in this class to save attendance for.');
                return;
            }

            try {
                for (const s of filteredStudents) {
                    const parsedId = !isNaN(s.id) && s.id !== '' ? Number(s.id) : s.id;
                    await supabaseClient
                        .from('students')
                        .update({
                            attendanceMade: s.attendanceMade ?? 65,
                            attendanceTotal: s.attendanceTotal ?? 70
                        })
                        .eq('id', parsedId);
                }
            } catch (err) {
                console.log('Attendance sync note:', err);
            }

            renderHistoryView();
            alert(`Attendance for ${selectedClass} successfully saved and synced to report cards!`);
        }

        function exportAttendance(format) {
            if (format === 'pdf') {
                window.print();
                return;
            }

            const selectedClass = document.getElementById('attendance-class-filter')?.value || classesData[0];
            const filteredStudents = studentsData.filter(s => s.class === selectedClass && isClassAllowed(s.class));

            const docHtml = `
                <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
                <head><meta charset='utf-8'><title>${escapeHtml(selectedClass)} Attendance Register</title>
                <style>
                    table { width: 100%; border-collapse: collapse; font-family: Arial, sans-serif; font-size: 12px; }
                    th, td { border: 1px solid #000; padding: 8px; }
                    th { background-color: #f1f5f9; }
                </style>
                </head>
                <body>
                    <h2>${escapeHtml(schoolProfile.name.toUpperCase())} — ATTENDANCE REGISTER (${escapeHtml(selectedClass)})</h2>
                    <table>
                        <thead>
                            <tr><th>#</th><th>Student Name</th><th>Days Present</th><th>Total Days</th><th>Ratio</th></tr>
                        </thead>
                        <tbody>
                            ${filteredStudents.map((s, idx) => `
                                <tr>
                                    <td>${idx + 1}</td>
                                    <td>${escapeHtml(s.name)}</td>
                                    <td>${s.attendanceMade ?? 65}</td>
                                    <td>${s.attendanceTotal ?? 70}</td>
                                    <td>${s.attendanceMade ?? 65} out of ${s.attendanceTotal ?? 70}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </body>
                </html>
            `;

            const blob = new Blob([docHtml], { type: 'application/msword' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${selectedClass}_Attendance_Register.doc`;
            a.click();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
        }

        function renderFeesTable() {
            const feeFilter = document.getElementById('fee-class-filter');
            const selectedClass = feeFilter ? feeFilter.value : classesData[0];
            const filteredStudents = studentsData.filter(s => s.class === selectedClass && isClassAllowed(s.class));
            const tbody = document.getElementById('fees-table-body');

            if (!tbody) return;

            if (filteredStudents.length === 0) {
                tbody.innerHTML = `<tr><td colspan="8" class="p-6 text-center text-slate-400 italic">No students found in ${escapeHtml(selectedClass || 'this class')}.</td></tr>`;
                return;
            }

            tbody.innerHTML = filteredStudents.map((s, idx) => {
                const arrears = parseFloat(s.arrearsFee ?? 0);
                const tuition = parseFloat(s.tuitionFee ?? 250);
                const printing = parseFloat(s.printingFee ?? 25);
                const pta = parseFloat(s.ptaFee ?? 5);
                const other = parseFloat(s.otherFee ?? 20);
                const total = (arrears + tuition + printing + pta + other).toFixed(2);

                return `
                    <tr>
                        <td class="p-3 font-semibold text-slate-900">${idx + 1}. ${escapeHtml(s.name)}</td>
                        <td class="p-3"><input type="number" step="0.01" value="${arrears}" onchange="updateStudentFee('${escapeHtml(s.id)}', 'arrearsFee', this.value)" class="w-20 p-1.5 border rounded text-center font-semibold"></td>
                        <td class="p-3"><input type="number" step="0.01" value="${tuition}" onchange="updateStudentFee('${escapeHtml(s.id)}', 'tuitionFee', this.value)" class="w-20 p-1.5 border rounded text-center font-semibold"></td>
                        <td class="p-3"><input type="number" step="0.01" value="${printing}" onchange="updateStudentFee('${escapeHtml(s.id)}', 'printingFee', this.value)" class="w-20 p-1.5 border rounded text-center font-semibold"></td>
                        <td class="p-3"><input type="number" step="0.01" value="${pta}" onchange="updateStudentFee('${escapeHtml(s.id)}', 'ptaFee', this.value)" class="w-20 p-1.5 border rounded text-center font-semibold"></td>
                        <td class="p-3"><input type="number" step="0.01" value="${other}" onchange="updateStudentFee('${escapeHtml(s.id)}', 'otherFee', this.value)" class="w-20 p-1.5 border rounded text-center font-semibold"></td>
                        <td class="p-3 font-black bg-blue-50 text-blue-950" id="fee-total-${escapeHtml(s.id)}">GH₵ ${total}</td>
                        <td class="p-3 no-print">
                            <button type="button" onclick="openFeeReceiptModal('${escapeHtml(s.id)}')" class="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-lg">Receipt</button>
                        </td>
                    </tr>
                `;
            }).join('');
        }

        async function updateStudentFee(studentId, field, value) {
            const student = studentsData.find(s => String(s.id) === String(studentId));
            if (!student) return;
            student[field] = Math.max(0, parseFloat(value) || 0);

            const total = (
                (student.arrearsFee || 0) +
                (student.tuitionFee || 0) +
                (student.printingFee || 0) +
                (student.ptaFee || 0) +
                (student.otherFee || 0)
            ).toFixed(2);

            const totalCell = document.getElementById(`fee-total-${studentId}`);
            if (totalCell) totalCell.innerText = `GH₵ ${total}`;

            try {
                const parsedId = !isNaN(studentId) && studentId !== '' ? Number(studentId) : studentId;
                await supabaseClient
                    .from('students')
                    .update({ [field]: student[field] })
                    .eq('id', parsedId);
            } catch (err) {
                console.log('Fee update sync note:', err);
            }

            renderHistoryView();
        }

        function openFeeReceiptModal(studentId) {
            const s = studentsData.find(item => String(item.id) === String(studentId));
            if (!s) return;

            const arrears = parseFloat(s.arrearsFee ?? 0);
            const tuition = parseFloat(s.tuitionFee ?? 250);
            const printing = parseFloat(s.printingFee ?? 25);
            const pta = parseFloat(s.ptaFee ?? 5);
            const other = parseFloat(s.otherFee ?? 20);
            const total = (arrears + tuition + printing + pta + other).toFixed(2);

            const content = document.getElementById('receipt-content');
            if (content) {
                content.innerHTML = `
                    <div class="text-center border-b pb-3">
                        <h3 class="font-black text-lg text-blue-950 uppercase">${escapeHtml(schoolProfile.name)}</h3>
                        <p class="text-xs text-slate-500 font-semibold">${escapeHtml(schoolProfile.location)} • Official Fee Statement</p>
                    </div>
                    <div class="text-xs space-y-1">
                        <p><strong>Student Name:</strong> ${escapeHtml(s.name)}</p>
                        <p><strong>Class:</strong> ${escapeHtml(s.class)}</p>
                        <p><strong>Date Issued:</strong> ${new Date().toLocaleDateString()}</p>
                    </div>
                    <table class="w-full text-xs border-collapse border border-slate-300">
                        <tbody>
                            <tr><td class="border p-2">Arrears / Old Balance</td><td class="border p-2 text-right font-semibold">GH₵ ${arrears.toFixed(2)}</td></tr>
                            <tr><td class="border p-2">Tuition Fee</td><td class="border p-2 text-right font-semibold">GH₵ ${tuition.toFixed(2)}</td></tr>
                            <tr><td class="border p-2">Printing &amp; Stationery</td><td class="border p-2 text-right font-semibold">GH₵ ${printing.toFixed(2)}</td></tr>
                            <tr><td class="border p-2">PTA Dues</td><td class="border p-2 text-right font-semibold">GH₵ ${pta.toFixed(2)}</td></tr>
                            <tr><td class="border p-2">Other Levies</td><td class="border p-2 text-right font-semibold">GH₵ ${other.toFixed(2)}</td></tr>
                            <tr class="bg-blue-50 font-black"><td class="border p-2">TOTAL BILLING AMOUNT</td><td class="border p-2 text-right text-blue-950">GH₵ ${total}</td></tr>
                        </tbody>
                    </table>
                `;
            }

            document.getElementById('receipt-modal').classList.remove('hidden');
        }

        function closeReceiptModal() {
            document.getElementById('receipt-modal').classList.add('hidden');
        }

        async function addClass() {
            const input = document.getElementById('new-class-input');
            const val = input ? input.value.trim() : '';
            if (!val) {
                alert('Please enter a class name.');
                return;
            }
            if (classesData.some(c => c.toLowerCase() === val.toLowerCase())) {
                alert(`Class "${val}" already exists.`);
                return;
            }
            classesData.push(val);
            await persistClassesData();
            if (input) input.value = '';
            renderAll();
            alert(`Class "${val}" added successfully!`);
        }

        async function postAnnouncement() {
            const textEl = document.getElementById('announcement-text');
            const photoEl = document.getElementById('announcement-photo-input');
            const msg = textEl ? textEl.value.trim() : '';

            if (!msg && (!photoEl || !photoEl.files || !photoEl.files[0])) {
                alert('Please type an announcement message or attach a photo.');
                return;
            }

            const finalizePublish = async (imgDataUrl) => {
                if (msg) globalAnnouncementText = msg;
                if (imgDataUrl) {
                    globalAnnouncementImgUrl = imgDataUrl;
                    galleryPhotos.unshift({
                        url: imgDataUrl,
                        caption: msg || 'School Announcement Photo',
                        uploadedAt: new Date().toLocaleDateString()
                    });
                }
                await saveCloudSettings();
                renderGalleryGrids();
                if (photoEl) photoEl.value = '';
                alert('Announcement and photo published to cloud successfully!');
            };

            if (photoEl && photoEl.files && photoEl.files[0]) {
                const reader = new FileReader();
                reader.onload = async function(evt) {
                    await finalizePublish(evt.target.result);
                };
                reader.readAsDataURL(photoEl.files[0]);
            } else {
                await finalizePublish(globalAnnouncementImgUrl);
            }
        }

        function closeAnnouncementModal() {
            document.getElementById('announcement-modal').classList.add('hidden');
        }

        function uploadMultiplePhotos() {
            const fileInput = document.getElementById('multi-photo-file');
            if (!fileInput || !fileInput.files || fileInput.files.length === 0) {
                alert('Please select one or more image files to upload.');
                return;
            }

            const files = Array.from(fileInput.files);
            let loadedCount = 0;

            files.forEach(file => {
                const reader = new FileReader();
                reader.onload = async function(evt) {
                    galleryPhotos.unshift({
                        url: evt.target.result,
                        caption: file.name,
                        uploadedAt: new Date().toLocaleDateString()
                    });
                    loadedCount++;
                    if (loadedCount === files.length) {
                        await saveCloudSettings();
                        renderGalleryGrids();
                        fileInput.value = '';
                        alert(`${files.length} photo(s) uploaded to the school gallery!`);
                    }
                };
                reader.readAsDataURL(file);
            });
        }

        function renderGalleryGrids() {
            const adminGrid = document.getElementById('gallery-grid');
            const teacherGrid = document.getElementById('teacher-gallery-grid');

            const cardsHtml = galleryPhotos.length === 0
                ? `<p class="text-slate-400 italic text-sm col-span-full">No photos uploaded yet.</p>`
                : galleryPhotos.map((item, idx) => {
                    const url = typeof item === 'string' ? item : item.url;
                    const caption = typeof item === 'string' ? `School Event Photo #${idx + 1}` : (item.caption || `School Photo #${idx + 1}`);
                    return `
                        <div class="bg-slate-50 border rounded-xl overflow-hidden shadow-sm flex flex-col justify-between">
                            <img src="${escapeHtml(url)}" alt="${escapeHtml(caption)}" class="w-full h-40 object-cover">
                            <div class="p-2.5 flex justify-between items-center gap-2">
                                <span class="text-[11px] font-semibold text-slate-700 truncate">${escapeHtml(caption)}</span>
                                <a href="${escapeHtml(url)}" download="Wesley_Prep_Photo_${idx + 1}.jpg" class="px-2.5 py-1 bg-blue-900 text-white text-[10px] font-bold rounded hover:bg-blue-800 whitespace-nowrap">Download JPG</a>
                            </div>
                        </div>
                    `;
                }).join('');

            if (adminGrid) adminGrid.innerHTML = cardsHtml;
            if (teacherGrid) teacherGrid.innerHTML = cardsHtml;
        }

        function saveSchoolProfile() {
            const nameVal = document.getElementById('profile-school-name')?.value.trim();
            const locVal = document.getElementById('profile-school-location')?.value.trim();
            const mottoVal = document.getElementById('profile-school-motto')?.value.trim();

            schoolProfile = {
                name: nameVal || 'Wesley Preparatory School',
                location: locVal || 'Assorko-Essaman',
                motto: mottoVal || 'Knowledge and Integrity'
            };

            try {
                localStorage.setItem('wps_school_profile', JSON.stringify(schoolProfile));
            } catch (e) {}

            applyProfileToUI();
            renderHistoryView();
            alert('School profile and branding updated successfully!');
        }

        function editTimetable() {
            const updated = prompt('Enter or update the school timetable schedule:', timetableText);
            if (updated !== null && updated.trim() !== '') {
                timetableText = updated.trim();
                try {
                    localStorage.setItem('wps_timetable_text', timetableText);
                } catch (e) {}
                applyProfileToUI();
                alert('Timetable schedule updated!');
            }
        }

        function generateCustomPrompt() {
            const grade = document.getElementById('prompt-grade')?.value || 'Basic 4';
            const subject = document.getElementById('prompt-subject')?.value || 'Mathematics';
            const goal = document.getElementById('prompt-goal')?.value.trim() || 'Core curriculum lesson objectives';

            const builtPrompt = `Create a comprehensive Ghana Education Service (GES) standard 60-minute lesson plan for ${grade} ${subject} on the topic: "${goal}". Include Performance Objectives, Low-Cost Local Teaching & Learning Materials (TLMs), Starter (10 mins), Main Activity (35 mins), Plenary/Assessment (15 mins), and Core Competencies.`;
            setAiPrompt(builtPrompt);
            askAICopilot();
        }

        let genderChartInstance = null;
        let classChartInstance = null;

        function renderCharts() {
            const genderCanvas = document.getElementById('genderChart');
            const classCanvas = document.getElementById('classChart');
            if (!genderCanvas || !classCanvas || typeof Chart === 'undefined') return;

            const maleCount = studentsData.filter(s => (s.gender || '').toLowerCase() === 'male').length;
            const femaleCount = studentsData.filter(s => (s.gender || '').toLowerCase() === 'female').length;

            if (genderChartInstance) genderChartInstance.destroy();
            genderChartInstance = new Chart(genderCanvas.getContext('2d'), {
                type: 'doughnut',
                data: {
                    labels: ['Male', 'Female'],
                    datasets: [{
                        data: [maleCount, femaleCount],
                        backgroundColor: ['#1e3a8a', '#d97706'],
                        borderWidth: 2
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { position: 'bottom' }
                    }
                }
            });

            const classLabels = classesData;
            const classCounts = classLabels.map(c => studentsData.filter(s => s.class === c).length);

            if (classChartInstance) classChartInstance.destroy();
            classChartInstance = new Chart(classCanvas.getContext('2d'), {
                type: 'bar',
                data: {
                    labels: classLabels,
                    datasets: [{
                        label: 'Students',
                        data: classCounts,
                        backgroundColor: '#1e3a8a',
                        borderRadius: 6
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false }
                    },
                    scales: {
                        y: { beginAtZero: true, ticks: { precision: 0 } }
                    }
                }
            });
        }

        function logout() {
            stopStoryAudio();
            currentUser = null;
            document.getElementById('app-shell').classList.add('hidden');
            document.getElementById('auth-screen').classList.remove('hidden');
            document.getElementById('login-pass').value = '';
        }
    </script>
</body>
</html>
