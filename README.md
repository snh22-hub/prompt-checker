# Prompt Diagnostic Tool

A simple client-side web tool that checks AI prompts and points out common problems.

## How to Use

1. Open the live demo: https://snh22-hub.github.io/prompt-checker/
2. Paste your prompt into the text box, or click "Load Weak Prompt" / "Load Strong Prompt".
3. Click "Analyze Prompt".
4. The tool will show a quality score, word count, and any issues it finds, along with suggestions.

## Rules I Used

1. Vague Words**  
I check if the prompt has words like "some", "a few", "related", or "appropriate". These words are unclear, so the AI might not know exactly what you want. Better to use specific numbers or clearer descriptions.

2. Polite Filler**  
If the prompt includes "please", "thank you", "could you", or "help me", I flag it. These words don’t really help and just take up space. It’s better to just say what you need directly.

3. Missing Format**  
I look for words like "list", "table", "json", or "step". If none of them are there, the prompt doesn’t tell the AI how to structure the answer. Adding something like “output as a numbered list” makes it clearer.

4. Too Short**  
If the prompt is shorter than about 20 characters, I mark it as too short. Short prompts usually don’t give enough information, so the AI might guess or make things up. Adding more details about the goal or background helps.

## How I Used AI

I used AI tools (mainly ChatGPT and Grok) to help with this project. 

I asked it to explain common problems in prompts and help me come up with the four rules. It also gave me some ideas for the HTML structure and JavaScript logic. When I got stuck on small bugs, I used it to understand what was going wrong.

I didn’t just copy everything. I tested the code myself, changed parts that didn’t work well, and made sure the rules actually made sense for the assignment.

## Files

- `index.html` – main page
- `style.css` – basic styling
- `app.js` – analysis logic
