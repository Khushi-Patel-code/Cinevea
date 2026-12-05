# Project validation

The recorded automated run passed TypeScript checks, the Vite build, and 139 assertions with eight axe label and structure audits. ESLint reported no errors and one Fast Refresh warning in `src/hooks/useAuth.tsx`.

- Booking tests cover ticket categories, seat selection, reservation and confirmation errors, editing and restarting.
- Speech tests use browser mocks to check playback controls, voice settings and hands-free turn-taking.
- Ticket tests decode the QR code and check the one-ticket-per-page print layout.
- The axe audits run in jsdom and cover labels and structure. Rendered colour contrast, screen-reader interaction and live microphone behaviour need device checks.

Use the [demo runbook](DEMO-RUNBOOK.md) to check the booking flow in a browser with the configured Supabase project. The project report contains the feedback from three usability participants.
