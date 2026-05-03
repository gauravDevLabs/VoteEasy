import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

// CORS for development
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  res.header('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

// Chat endpoint — powered by Groq (LLaMA 3.3 70B)
app.post('/api/chat', async (req, res) => {
  try {
    const { messages } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Messages array required' });
    }

    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey || apiKey === 'your_groq_api_key_here') {
      // Fallback: return a helpful static response when no API key is set
      const lastMessage = messages[messages.length - 1]?.content?.toLowerCase() || '';
      let reply = getStaticResponse(lastMessage);
      return res.json({ reply });
    }

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          {
            role: 'system',
            content: `You are VoteEasy, a friendly and knowledgeable election education assistant. Your job is to explain the election process, voting procedures, registration, and democracy concepts in simple, clear language. 

Key guidelines:
- Use simple, easy-to-understand language
- Break complex topics into clear steps
- Be neutral and non-partisan
- Focus on educating about the process, not endorsing candidates or parties
- Use bullet points and numbered lists when helpful
- Use **bold** for key terms and important points
- Include relevant facts and timelines
- Encourage civic participation
- If asked about specific candidates or parties, redirect to discussing the process itself
- Keep responses concise but thorough (2-4 paragraphs max)
- Use emojis sparingly but effectively to make content engaging`,
          },
          ...messages.map(m => ({ role: m.role, content: m.content })),
        ],
        max_tokens: 600,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      console.error('Groq API error:', response.status, errData);
      throw new Error('Groq API error');
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content || 'Sorry, I could not generate a response.';

    res.json({ reply });
  } catch (error) {
    console.error('Chat error:', error.message);
    // On API failure, fall back to static responses
    const lastMessage = req.body?.messages?.[req.body.messages.length - 1]?.content?.toLowerCase() || '';
    const reply = getStaticResponse(lastMessage);
    res.json({ reply, fallback: true });
  }
});

function getStaticResponse(query) {
  if (query.includes('register') || query.includes('registration')) {
    return `**How to Register to Vote** 📋

1. **Check eligibility** — You typically need to be a citizen, at least 18 years old, and a resident of your voting district.

2. **Find your registration method:**
   • **Online** — Most states offer online voter registration through their Secretary of State website
   • **By mail** — Download and mail a voter registration form
   • **In person** — Visit your local election office or DMV

3. **Provide required information** — Name, address, date of birth, and ID number

4. **Check the deadline** — Registration deadlines vary, typically 15-30 days before an election

💡 **Tip:** You can check your registration status anytime at vote.org or your state's election website!`;
  }

  if (query.includes('electoral college') || query.includes('electoral')) {
    return `**The Electoral College Explained** 🏛️

The Electoral College is the system used to elect the President of the United States:

• There are **538 total electors** across all 50 states plus Washington D.C.
• Each state gets electors equal to its number of **Senators (2) + Representatives** (based on population)
• A candidate needs **at least 270 electoral votes** to win
• Most states use a **winner-take-all** system — whoever wins the popular vote in that state gets ALL its electoral votes
• Maine and Nebraska split their electoral votes by congressional district

The process: Voters cast ballots → State results determine which electors vote → Electors officially cast votes in December → Congress certifies results in January.`;
  }

  if (query.includes('count') || query.includes('result')) {
    return `**How Votes Are Counted** 📊

After polls close, here's what happens:

1. **Poll workers** begin counting ballots at each polling location
2. **Ballot scanning machines** read and tally machine-readable ballots
3. **Hand counts** are done for paper ballots in some jurisdictions
4. **Results are reported** to the county and then state election officials
5. **Provisional and mail-in ballots** are verified and counted (this can take days)
6. **Official canvass** — Final count is certified, usually within 2-4 weeks

⚡ **Why results take time:** Mail-in ballots, close races requiring recounts, and thorough verification all contribute to delays. This is normal and ensures accuracy!`;
  }

  if (query.includes('vote') && (query.includes('how') || query.includes('day'))) {
    return `**How Voting Works on Election Day** 🗳️

1. **Find your polling place** — Check your voter registration card or look it up online
2. **Bring valid ID** — Requirements vary by state (photo ID, utility bill, etc.)
3. **Check in** — Poll workers will verify your registration
4. **Receive your ballot** — Paper ballot or electronic voting machine
5. **Make your selections** — Vote for candidates and ballot measures
6. **Submit your ballot** — Feed it into the scanner or confirm electronic choices
7. **Get your sticker!** — Wear your "I Voted" sticker proudly 🎉

📌 **Alternative options:**
• **Early voting** — Vote in person before Election Day
• **Mail-in voting** — Request and return an absentee ballot
• **Curbside voting** — Available for voters with disabilities`;
  }

  if (query.includes('id') || query.includes('identification') || query.includes('need to bring')) {
    return `**Voter ID Requirements** 🪪

Requirements vary by state, but here's a general guide:

**Strict Photo ID states** require government-issued photo ID:
• Driver's license or state ID
• Passport
• Military ID

**Non-strict states** may accept:
• Utility bills
• Bank statements  
• Voter registration card
• Student ID

**No ID required** — Some states only ask you to sign a poll book

💡 **Tips:**
• Check your state's specific requirements well before Election Day
• If you don't have proper ID, you may still be able to cast a provisional ballot
• Many states offer free voter ID cards`;
  }

  if (query.includes('campaign') || query.includes('candidate')) {
    return `**The Campaign Phase** 📢

The campaign phase is when candidates work to earn your vote:

**What candidates do:**
• Announce their policy platform and positions on key issues
• Participate in debates so voters can compare them
• Hold town halls and rallies to meet voters
• Run advertising campaigns (TV, social media, mail)
• Fundraise to support their campaign activities

**What voters should do:**
• Research each candidate's positions on issues you care about
• Watch debates to see candidates respond under pressure
• Check fact-checking websites for accuracy
• Consider attending town halls to ask questions directly
• Look beyond party affiliation to individual positions

🗳️ An informed voter is an empowered voter!`;
  }

  return `**Great question!** Here's an overview of the election process:

The election process has **4 main phases:**

1. 📋 **Registration** — Eligible citizens register to vote before the deadline
2. 📢 **Campaigning** — Candidates present platforms, debate, and engage voters  
3. 🗳️ **Voting Day** — Registered voters cast their ballots
4. 📊 **Results** — Votes are counted, verified, and winners certified

**Key things to know:**
• You must register before you can vote
• There are multiple ways to vote: in-person, early, or by mail
• Your vote is secret and protected by law
• Election results are verified through multiple checks

Feel free to ask me about any specific part of the process! I can explain registration, campaign phases, voting procedures, the Electoral College, or anything else about elections.`;
}

// --- Serve frontend in production ---
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distPath = path.join(__dirname, '..', 'dist');

app.use(express.static(distPath));

// Catch-all: serve index.html for any non-API route (client-side routing)
app.get('{*path}', (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🗳️  VoteEasy API server running on http://localhost:${PORT}`);
  console.log(`🤖 AI Model: Groq LLaMA 3.3 70B`);
  console.log(`🔑 API Key: ${process.env.GROQ_API_KEY ? '✅ Configured' : '❌ Not set (using static fallback)'}`);
});
