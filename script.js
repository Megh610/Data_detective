// Our fictional investigation data

const cases = {
	missing: {
		title: "CASE 001 — Missing Data",
		message:
			"Investigation complete! We found 5 records with missing information. These records require further review.",
	},

	duplicate: {
		title: "CASE 002 — Duplicate Identity",
		message:
			"Investigation complete! We found 3 possible duplicate records. Check the subject identifiers before taking action.",
	},

	dates: {
		title: "CASE 003 — Date Anomaly",
		message:
			"Investigation complete! We found 4 records with inconsistent dates. Further verification is required.",
	},
};

// This function runs when you click an investigation button

function investigate(caseType) {
	// Find the selected case

	const selectedCase = cases[caseType];

	// Find the results section on our webpage

	const resultSection = document.getElementById("result-section");

	const resultMessage = document.getElementById("result-message");

	// Update the content

	resultSection.querySelector("h2").textContent = selectedCase.title;

	resultMessage.textContent = selectedCase.message;

	// Display a message in the browser console

	console.log("Investigation opened:", caseType);
}
