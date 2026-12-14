// Sample prompts
const weakPrompt = "Please help me write something about AI. Thank you.";
const strongPrompt = "You are an experienced AI researcher. Explain the difference between supervised and unsupervised learning. Output as a numbered list with 3 key points.";

// Buttons
document.getElementById("weakBtn").addEventListener("click", () => {
  document.getElementById("promptInput").value = weakPrompt;
});

document.getElementById("strongBtn").addEventListener("click", () => {
  document.getElementById("promptInput").value = strongPrompt;
});

document.getElementById("analyzeBtn").addEventListener("click", analyzePrompt);

function analyzePrompt() {
  const text = document.getElementById("promptInput").value.trim();
  const resultDiv = document.getElementById("result");
  const metricsDiv = document.getElementById("metrics");

  if (text === "") {
    resultDiv.innerHTML = "<div class='alert alert-warning'>Please enter a prompt.</div>";
    metricsDiv.innerHTML = "";
    return;
  }

  const issues = [];
  const lower = text.toLowerCase();

  // Rule 1: Vague words
  if (lower.includes("some") || lower.includes("a few") || lower.includes("related") || lower.includes("appropriate")) {
    issues.push({
      title: "Vague Language",
      explanation: "Words like 'some', 'a few', or 'related' are unclear. The model may not know the exact scope or amount you want.",
      suggestion: "Replace vague words with specific numbers or clear descriptions."
    });
  }

  // Rule 2: Polite filler
  if (lower.includes("please") || lower.includes("thank you") || lower.includes("could you") || lower.includes("help me")) {
    issues.push({
      title: "Polite Filler",
      explanation: "Polite phrases waste tokens and do not improve the quality of the answer.",
      suggestion: "Remove words like 'please' and 'thank you'. State the request directly."
    });
  }

  // Rule 3: Missing format
  if (!lower.includes("list") && !lower.includes("table") && !lower.includes("json") && !lower.includes("step")) {
    issues.push({
      title: "Missing Output Format",
      explanation: "The prompt does not specify how the answer should be structured.",
      suggestion: "Add a format instruction, for example: 'Output as a numbered list' or 'Return in JSON format'."
    });
  }

  // Rule 4: Too short
  if (text.length < 30) {
    issues.push({
      title: "Prompt Too Short",
      explanation: "Very short prompts often lack enough context, which can lead to generic or incorrect answers.",
      suggestion: "Add more background information, a clear goal, or specific requirements."
    });
  }

  // Metrics
  const wordCount = text.split(/\s+/).filter(w => w.length > 0).length;
  const score = Math.max(0, 100 - issues.length * 20);

  metricsDiv.innerHTML = `
    <div class="row">
      <div class="col-md-4"><strong>Quality Score:</strong> ${score}/100</div>
      <div class="col-md-4"><strong>Word Count:</strong> ${wordCount}</div>
      <div class="col-md-4"><strong>Issues Found:</strong> ${issues.length}</div>
    </div>
  `;

  // Show issues
  if (issues.length === 0) {
    resultDiv.innerHTML = "<div class='alert alert-success'>No major issues found. This looks like a solid prompt!</div>";
    return;
  }

  let html = "";
  issues.forEach(issue => {
    html += `
      <div class="card">
        <div class="card-body">
          <h5 class="card-title text-danger">${issue.title}</h5>
          <p class="card-text"><strong>Why:</strong> ${issue.explanation}</p>
          <p class="card-text"><strong>Suggestion:</strong> ${issue.suggestion}</p>
        </div>
      </div>
    `;
  });

  resultDiv.innerHTML = html;
}