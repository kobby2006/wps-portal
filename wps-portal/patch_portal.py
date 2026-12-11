with open("index (51).html", "r", encoding="utf-8") as f:
    src = f.read()

# 1. Include Mammoth.js (.docx) and PDF.js (.pdf) alongside SheetJS (.xlsx/.xls)
xlsx_tag = '<script src="https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js"></script>'
assert xlsx_tag in src, "XLSX script tag not found"
src = src.replace(
    xlsx_tag,
    xlsx_tag + '\n    <script src="https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js"></script>\n    <script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>',
    1,
)

# 2. Expand billing file input accept attribute for .docx and .pdf
input_old = 'id="arrears-csv-input" accept=".csv,.xlsx,.xls,.json,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel,application/json"'
input_new = 'id="arrears-csv-input" accept=".csv,.xlsx,.xls,.json,.docx,.pdf,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel,application/json,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/pdf"'
assert input_old in src, "File input accept string not found"
src = src.replace(input_old, input_new, 1)

# 3. Support .docx and .pdf parsing in uploadArrearsMultiFormat + add uploadArrearsCSV alias
upload_old = """                } else {
                    const reader = new FileReader();
                    reader.onload = async function(evt) {
                        await commitImportedRows(parseArrearsCSV(evt.target.result));
                    };
                    reader.readAsText(file);
                }
            }"""

upload_new = """                } else if (fileName.endsWith('.docx')) {
                    const reader = new FileReader();
                    reader.onload = async function(evt) {
                        try {
                            const result = await mammoth.extractRawText({ arrayBuffer: evt.target.result });
                            await commitImportedRows(parseArrearsCSV(result.value || ''));
                        } catch (err) {
                            alert('Could not read Word (.docx) file: ' + (err.message || err));
                        }
                    };
                    reader.readAsArrayBuffer(file);
                } else if (fileName.endsWith('.pdf')) {
                    const reader = new FileReader();
                    reader.onload = async function(evt) {
                        try {
                            if (typeof pdfjsLib !== 'undefined') {
                                pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
                                const pdf = await pdfjsLib.getDocument({ data: evt.target.result }).promise;
                                let extracted = '';
                                for (let p = 1; p <= pdf.numPages; p++) {
                                    const page = await pdf.getPage(p);
                                    const content = await page.getTextContent();
                                    extracted += content.items.map(item => item.str).join(',') + '\\n';
                                }
                                await commitImportedRows(parseArrearsCSV(extracted));
                            } else {
                                alert('PDF parser library is not available.');
                            }
                        } catch (err) {
                            alert('Could not parse PDF file: ' + (err.message || err));
                        }
                    };
                    reader.readAsArrayBuffer(file);
                } else {
                    const reader = new FileReader();
                    reader.onload = async function(evt) {
                        await commitImportedRows(parseArrearsCSV(evt.target.result));
                    };
                    reader.readAsText(file);
                }
            }

            async function uploadArrearsCSV() {
                return uploadArrearsMultiFormat();
            }"""

assert upload_old in src, "uploadArrearsMultiFormat block not found"
src = src.replace(upload_old, upload_new, 1)

# 4. Tie-aware ranking in calculateGrades
rank_old = """            const sorted = [...rowResults].sort((a, b) => b.overall - a.overall);
            sorted.forEach((item, index) => {
                const rank = index + 1;
                item.row.querySelector('.pos').innerText = getOrdinalSuffix(rank);
            });"""

rank_new = """            const sorted = [...rowResults].sort((a, b) => b.overall - a.overall);
            let prevScore = null;
            let prevRank = 1;
            sorted.forEach((item, index) => {
                const rank = (prevScore !== null && item.overall === prevScore) ? prevRank : (index + 1);
                prevScore = item.overall;
                prevRank = rank;
                item.row.querySelector('.pos').innerText = getOrdinalSuffix(rank);
            });"""

assert rank_old in src, "calculateGrades ranking block not found"
src = src.replace(rank_old, rank_new, 1)

# 5. Add front cover page per student in renderHistoryView
cover_old = """                html += `
                    <div class="report-card-page bg-white p-6 rounded-2xl shadow border-2 border-blue-950 space-y-5">"""

cover_new = """                html += `
                    <div class="report-card-page bg-white p-8 rounded-2xl shadow border-4 border-double border-blue-950 flex flex-col justify-between items-center text-center min-h-[520px]">
                        <div class="w-full border-b-2 border-amber-500 pb-4">
                            <h2 class="text-2xl font-black text-blue-950 uppercase tracking-wide">${escapeHtml(schoolProfile.name)}</h2>
                            <p class="text-xs font-bold text-slate-600 uppercase mt-1">${escapeHtml(schoolProfile.location)} • P.O. BOX MC 1502, TAKORADI</p>
                            <p class="text-xs font-extrabold text-amber-700 uppercase tracking-widest mt-1">"${escapeHtml(schoolProfile.motto)}"</p>
                        </div>

                        <div class="my-4 flex flex-col items-center">
                            <div class="w-32 h-32 rounded-full border-4 border-blue-900 overflow-hidden bg-amber-50 shadow-lg flex items-center justify-center">
                                <img src="badge.jpg" alt="School Badge" class="w-full h-full object-cover" onerror="this.style.display='none';">
                            </div>
                            <span class="mt-4 px-5 py-1.5 bg-blue-950 text-amber-300 text-xs font-black uppercase tracking-widest rounded-full">
                                Terminal Progress Report Card
                            </span>
                        </div>

                        <div class="w-full max-w-md bg-slate-50 border-2 border-blue-900 rounded-2xl p-5 text-left space-y-2.5 text-sm">
                            <div class="flex justify-between border-b border-slate-200 pb-1.5">
                                <span class="font-bold text-slate-500 uppercase text-xs">Pupil's Name:</span>
                                <span class="font-black text-blue-950 uppercase">${escapeHtml(student.name)}</span>
                            </div>
                            <div class="flex justify-between border-b border-slate-200 pb-1.5">
                                <span class="font-bold text-slate-500 uppercase text-xs">Class:</span>
                                <span class="font-black text-slate-900">${escapeHtml(student.class)}</span>
                            </div>
                            <div class="flex justify-between border-b border-slate-200 pb-1.5">
                                <span class="font-bold text-slate-500 uppercase text-xs">Academic Year:</span>
                                <span class="font-bold text-slate-900">${escapeHtml(selectedYear)}</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="font-bold text-slate-500 uppercase text-xs">Term:</span>
                                <span class="font-bold text-slate-900">${escapeHtml(selectedTerm)}</span>
                            </div>
                        </div>
                    </div>
                `;

                html += `
                    <div class="report-card-page bg-white p-6 rounded-2xl shadow border-2 border-blue-950 space-y-5">"""

assert cover_old in src, "renderHistoryView report-card-page anchor not found"
src = src.replace(cover_old, cover_new, 1)

with open("wesley_portal_fixed.html", "w", encoding="utf-8") as f:
    f.write(src)

print("Created wesley_portal_fixed.html successfully.")
