# Running the agent on another machine

1. Install Node 18 or newer, git and Claude Code. Sign in to GitHub with an account that can push to `aifiredotco/awesome-voice-md`.
2. Get the repo and check that it works:

   ```bash
   git clone https://github.com/aifiredotco/awesome-voice-md.git
   cd awesome-voice-md
   npm test
   npm run build
   ```

3. Open Claude Code in the folder and paste:

   ```text
   Read AGENTS.md and follow the plan in it, starting from the first step that is not done.
   Commit and push after each voice. Keep going without asking me until I stop you.
   If something blocks you, write it in docs/blocked.md and move on.
   ```

4. To check progress from anywhere, look at the commit list on GitHub or the "Voices" count in the README.

To stop, press Esc in Claude Code. To resume later, paste the same prompt: the agent works out where it left off from the `voices/` folder and the git log.
