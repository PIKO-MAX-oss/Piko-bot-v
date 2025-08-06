const API_BASE = "https://piko-backend.onrender.com"; // غيّره إلى رابط الباكند الحقيقي

function validateCode() { const code = document.getElementById("codeInput").value; if (code.length > 3) { document.getElementById("featurePanel").classList.remove("hidden"); } else { alert("يرجى إدخال كود صالح"); } }

function sendVisit() { const uid = document.getElementById("visitUid").value; fetch(${API_BASE}/visit?uid=${uid}) .then(res => res.json()) .then(data => showStatus(data)) .catch(() => showStatus({ message: "فشل في إرسال الزيارة" })); }

function sendLike() { const uid = document.getElementById("likeUid").value; fetch(${API_BASE}/like?uid=${uid}) .then(res => res.json()) .then(data => showStatus(data)) .catch(() => showStatus({ message: "فشل في إرسال لايك" })); }

function sendSpam() { const uid = document.getElementById("spamUid").value; fetch(${API_BASE}/spam?uid=${uid}) .then(res => res.json()) .then(data => showStatus(data)) .catch(() => showStatus({ message: "فشل في إرسال السبام" })); }

function createTeam3() { const uid = document.getElementById("team3Uid").value; showStatus({ message: تم إنشاء فريق 3 لـ UID: ${uid} }); // يمكنك لاحقًا ربطه بـ API حقيقي }

function createTeam5() { const uid = document.getElementById("team5Uid").value; showStatus({ message: تم إنشاء فريق 5 لـ UID: ${uid} }); }

function createTeam6() { const uid = document.getElementById("team6Uid").value; showStatus({ message: تم إنشاء فريق 6 لـ UID: ${uid} }); }

function checkStatus() { const uid = document.getElementById("statusUid").value; showStatus({ message: الحالة لـ UID: ${uid} غير متوفرة حالياً }); }

function getInfo() { const uid = document.getElementById("infoUid").value; showStatus({ message: معلومات UID: ${uid} قيد التحميل... }); }

function showStatus(data) { document.getElementById("status").textContent = data.message || "تم بنجاح"; }

