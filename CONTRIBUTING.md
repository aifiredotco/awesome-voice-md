# Contributing

1. Copy `templates/VOICE.md` to `voices/<slug>/VOICE.md`.
2. Fill in all seven sections. Read [SPEC.md](SPEC.md) first.
3. Use invented examples. Do not imitate a real person or a named company.
4. Set `status: ready`, then run:

   ```bash
   npm test
   npm run build
   ```

5. Open a pull request with one voice per pull request.
