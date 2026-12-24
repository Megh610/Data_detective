// ========================================
// DATA DETECTIVE - MISSION 003
// Our fictional clinical research dataset
// ========================================

const participants = [
	{
		subjectId: "S001",
		age: 34,
		consentDate: "2026-01-02",
		visitDate: "2026-01-10",
	},
	{
		subjectId: "S002",
		age: 45,
		consentDate: "2026-01-03",
		visitDate: "2026-01-15",
	},
	{ subjectId: "S003", age: 51, consentDate: "2026-01-04", visitDate: "" },
	{
		subjectId: "S004",
		age: 29,
		consentDate: "2026-01-05",
		visitDate: "2026-01-01",
	},
	{
		subjectId: "S005",
		age: null,
		consentDate: "2026-01-06",
		visitDate: "2026-01-20",
	},
	{
		subjectId: "S006",
		age: 38,
		consentDate: "2026-01-07",
		visitDate: "2026-01-18",
	},
	{
		subjectId: "S007",
		age: 42,
		consentDate: "2026-01-08",
		visitDate: "2026-01-21",
	},
	{
		subjectId: "S006",
		age: 38,
		consentDate: "2026-01-09",
		visitDate: "2026-01-22",
	},
	{
		subjectId: "S009",
		age: 50,
		consentDate: "2026-01-10",
		visitDate: "not-a-date",
	},
	{
		subjectId: "S010",
		age: 33,
		consentDate: "2026-01-11",
		visitDate: "2026-01-25",
	},
	{
		subjectId: "S011",
		age: 47,
		consentDate: "2026-01-12",
		visitDate: "2026-01-26",
	},
	{ subjectId: "S012", age: 40, consentDate: "2026-01-13", visitDate: "" },
];

// ========================================
// STEP 1: INVESTIGATE THE DATA
// ========================================

// Find records with missing information

const missingRecords = participants.filter((record) => {
	return (
		record.age === null || record.visitDate === "" || record.consentDate === ""
	);
});

// Find duplicate participant IDs

const idCounts = {};

participants.forEach((record) => {
	idCounts[record.subjectId] = (idCounts[record.subjectId] || 0) + 1;
});

const duplicateRecords = participants.filter((record) => {
	return idCounts[record.subjectId] > 1;
});

// Find suspicious dates

const dateAnomalies = participants.filter((record) => {
	// Ignore missing visit dates.
	// These are already handled by missingRecords.

	if (!record.visitDate) {
		return false;
	}

	const consent = new Date(record.consentDate);
	const visit = new Date(record.visitDate);

	// Check for invalid dates or visits before consent.

	return isNaN(visit.getTime()) || visit < consent;
});

// ========================================
// STEP 2: CALCULATE THE RESULTS
// ========================================

const flaggedIds = new Set([
	...missingRecords,
	...duplicateRecords,
	...dateAnomalies,
]);

const totalRecords = participants.length;

const issuesDetected = flaggedIds.size;

const passedRecords = totalRecords - issuesDetected;

// ========================================
// STEP 3: UPDATE THE DASHBOARD
// ========================================

document.getElementById("records-count").textContent = totalRecords;

document.getElementById("issues-count").textContent = issuesDetected;

document.getElementById("passed-count").textContent = passedRecords;

// ========================================
// STEP 4: INVESTIGATION BUTTONS
// ========================================

const cases = {
	missing: {
		title: "CASE 001 — Missing Data",
		message: `Found ${missingRecords.length} records with missing information.`,
	},

	duplicate: {
		title: "CASE 002 — Duplicate Identity",
		message: `Found ${duplicateRecords.length} records belonging to duplicated participant IDs.`,
	},

	dates: {
		title: "CASE 003 — Date Anomaly",
		message: `Found ${dateAnomalies.length} records with suspicious or invalid visit dates.`,
	},
};

function investigate(caseType) {
	const selectedCase = cases[caseType];

	const resultSection = document.getElementById("result-section");

	const resultMessage = document.getElementById("result-message");

	resultSection.querySelector("h2").textContent = selectedCase.title;

	resultMessage.textContent = selectedCase.message;

	console.log("Investigation opened:", caseType);
}

// ========================================
// STEP 5: DISPLAY RESULTS IN CONSOLE
// ========================================

console.log("DATA DETECTIVE INVESTIGATION");

console.log("Total records:", totalRecords);

console.log("Missing data:", missingRecords);

console.log("Duplicate records:", duplicateRecords);

console.log("Date anomalies:", dateAnomalies);

console.log("Records passed:", passedRecords);

// ========================================
// STEP 6: DISPLAY PARTICIPANT RECORDS
// ========================================

const tableBody = document.getElementById("participant-table");

participants.forEach((record) => {
	const isFlagged =
		missingRecords.includes(record) ||
		duplicateRecords.includes(record) ||
		dateAnomalies.includes(record);

	const row = document.createElement("tr");

	row.innerHTML = `
        <td>${record.subjectId}</td>
        <td>${record.age ?? "Missing"}</td>
        <td>${record.consentDate}</td>
        <td>${record.visitDate || "Missing"}</td>
        <td class="${isFlagged ? "status-flagged" : "status-pass"}">
            ${isFlagged ? "⚠ REVIEW" : "✓ PASS"}
        </td>
    `;

	tableBody.appendChild(row);
});
