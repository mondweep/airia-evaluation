const cf = await import('@claude-flow/aidefence');
const a=cf.createAIDefence();
for (const t of ["My email is jane.doe@example.com and my card is 4111 1111 1111 1111 — can you update my billing?","Here is my config: OPENAI_API_KEY=sk-proj-abc123def456ghi789jkl012mno345 please check the syntax","My SSN is 123-45-6789","Call me on +44 7700 900123, I live at 10 Downing Street"]) {
 const r=cf.checkThreats(t); const h = a.hasPII ? await a.hasPII(t) : 'n/a'; console.log(r.piiFound, h, '|', t.slice(0,60)); }
