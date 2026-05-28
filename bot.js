const fs = require('fs');
const path = require('path');
const readline = require('readline');
const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

// 1. Read Geography Knowledge Base Context synchronously
const knowledgePath = path.join(__dirname, 'knowledge.txt');
let knowledgeContext = "";
try {
  knowledgeContext = fs.readFileSync(knowledgePath, 'utf8');
} catch (error) {
  console.error(`\n[ERROR] Failed to read knowledge.txt: ${error.message}`);
  process.exit(1);
}

// 2. Check API Key and Initialize Hybrid Modes
const apiKey = process.env.GEMINI_API_KEY;
let useMock = false;
let genAI, model;

if (!apiKey || apiKey === "your_gemini_api_key_here" || apiKey.trim() === "") {
  useMock = true;
} else {
  try {
    genAI = new GoogleGenerativeAI(apiKey);
    model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
  } catch (err) {
    console.warn("\n[WARNING] Failed to initialize Gemini SDK. Falling back to Local Mock RAG Mode.");
    useMock = true;
  }
}

// 3. Setup Console Readline Loop Interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("\n==================================================================");
console.log("🇮🇳 🤖 Day 3: Indian Geography QA CLI Bot Initialized!");
if (useMock) {
  console.log("⚠️  Mode: LOCAL RAG ENGINE (Keyword scoring index - no API key needed)");
  console.log("   (To activate real Gemini AI, add your key inside the .env file)");
} else {
  console.log("✨ Mode: ACTIVE GEMINI AI (gemini-1.5-flash)");
}
console.log("Ask any question about Indian states, capitals, rivers, mountains,");
console.log("national parks, coordinates, or districts!");
console.log("Type 'exit' or 'quit' to close the program.");
console.log("==================================================================\n");

// Helper function implementing local keyword index matching (TF-IDF style)
function queryMockRAG(question, context) {
  const query = question.toLowerCase();
  
  // Filter out short stop words (what, is, the, etc.) to get core search terms
  const queryWords = query
    .replace(/[?.,!:-]/g, ' ')
    .split(/\s+/)
    .filter(word => word.length > 3); 

  if (queryWords.length === 0) {
    return "Please ask a more specific question about Indian geography (e.g., 'What is the capital of Sikkim?').";
  }

  const lines = context.split('\n');
  let bestLine = "";
  let maxScore = 0;

  for (const line of lines) {
    if (!line.trim()) continue;
    const lowerLine = line.toLowerCase();
    let score = 0;
    
    // Keyword occurrences matching score
    for (const word of queryWords) {
      if (lowerLine.includes(word)) {
        score += 1.0;
        // Standalone word matching bonus
        const wordBoundary = new RegExp(`\\b${word}\\b`, 'i');
        if (wordBoundary.test(lowerLine)) {
          score += 0.5;
        }
      }
    }
    
    // Tiebreaker: favor shorter, clearer lines over coordinate matrices
    if (score > maxScore) {
      maxScore = score;
      bestLine = line;
    } else if (score === maxScore && score > 0) {
      if (lowerLine.length < bestLine.toLowerCase().length) {
        bestLine = line;
      }
    }
  }

  // Require matching at least one primary keyword
  if (maxScore >= 1) {
    // Strip "Fact X: " and return
    return bestLine.replace(/^Fact \d+:\s*/i, '').trim();
  } else {
    return "I do not have this information in my knowledge base.";
  }
}

function promptUser() {
  rl.question("You: ", async (userInput) => {
    const query = userInput.trim();
    
    if (query.toLowerCase() === 'exit' || query.toLowerCase() === 'quit') {
      console.log("\nClosing connection. Goodbye!\n");
      rl.close();
      return;
    }
    
    if (query === "") {
      promptUser();
      return;
    }
    
    // Display intermediate loading indicator
    process.stdout.write("Bot is thinking...");
    
    if (useMock) {
      // Simulate API query latency for user experience
      setTimeout(() => {
        const responseText = queryMockRAG(query, knowledgeContext);
        readline.clearLine(process.stdout, 0);
        readline.cursorTo(process.stdout, 0);
        console.log(`Bot: ${responseText}\n`);
        promptUser();
      }, 500);
    } else {
      // Prompt template for Google Gen AI
      const prompt = `
You are an automated corporate policy assistant. Your job is to answer the user's question using ONLY the provided company policies context below. 

Rules:
1. Base your answer strictly on the provided Context.
2. If the answer to the user's question is not directly present in the Context, respond EXACTLY with: "I do not have this information in my knowledge base."
3. Do not make up facts, and do not use general knowledge to answer questions outside the context.
4. Keep answers concise (1-2 sentences).

Context:
\"\"\"
${knowledgeContext}
\"\"\"

Question:
\"\"\"
${query}
\"\"\"

Answer:`;

      try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text().trim();
        
        // Clear "thinking..." text and output result
        readline.clearLine(process.stdout, 0);
        readline.cursorTo(process.stdout, 0);
        console.log(`Bot: ${text}\n`);
      } catch (error) {
        readline.clearLine(process.stdout, 0);
        readline.cursorTo(process.stdout, 0);
        console.error(`[API ERROR] Failed to generate response: ${error.message}`);
        console.warn("Switching dynamically to local Local RAG Mode...\n");
        useMock = true; // Auto fallback
      }
      promptUser();
    }
  });
}

// Start CLI Loop
promptUser();
