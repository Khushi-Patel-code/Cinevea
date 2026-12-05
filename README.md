## SOFE 4850U | User Experience Design (Group 15)


## Cinevea 🎬

Cinevea is a movie booking website where users can speak to a guide, type a message or use the on-screen controls.

The idea was to make the booking process easier to follow, especially for people who find using a keyboard or mouse difficult. Users can switch between voice, text and buttons without starting over.

**Try it live: [cinevea.vercel.app](https://cinevea.vercel.app)**

![Cinevea booking screen showing movie choices, booking progress and the hands-free assistant](docs/images/booking-interface.jpg)

## What it does

- Account creation and sign-in through Supabase.
- Seven booking steps: location, movie, date, time, tickets, seats and review.
- Search, genre filters and grid, list or carousel views.
- A movie guide with typed messages, microphone dictation and hands-free voice.
- Visible transcripts, spoken replies and voice preview.
- Adjustable voice, reading speed, recognition language and pause before sending.
- Seat map, row list and suggestions for seats together.
- Changes to earlier choices and a final review before confirmation.
- A separate QR ticket for each seat, ready to print or save as PDF.
- Dark and light themes, labelled controls and keyboard navigation.

## Using the guide 🎙️

The **microphone** turns speech into a draft. Users can check it, edit it and send it.

**Hands-free mode** sends the response after a pause. The guide replies and listens again. Users can pause listening or mute spoken replies at any time.

Voice settings open separately from the conversation. A UK English female voice is preferred when available, but the voice list depends on the browser and device.

The current guide uses browser speech recognition and speech synthesis, with local rules for booking commands. **No AI API key is needed.**

## Run locally

You need **Node.js 22.12 or newer**, npm and a configured Supabase project.

### 1. Clone and install

```bash
git clone https://github.com/Khushi-Patel-code/Cinevea.git
cd Cinevea
npm ci
```

### 2. Add your Supabase settings

Copy [`.env.example`](.env.example) to `.env.local` next to `package.json` and replace both placeholders:

```dotenv
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_publishable_or_anon_key
```

For the existing team database, get these values from the project owner. A new Supabase project also needs the database migrations and catalogue data.

Keep environment files out of Git. Never use a Supabase service-role key or private API key in frontend variables.

### 3. Start the app

```bash
npm run dev
```

Open the address shown in the terminal, then sign in or create an account. If your Supabase project requires email confirmation, verify your email before signing in. Restart the server if you change the environment variables.

For voice input, use a recent desktop version of Chrome and allow microphone access. Open the app through localhost or HTTPS. Browser speech recognition may need an internet connection.

If replies are silent, check the guide’s mute control and your device output, then try **Preview voice** in settings.

## Database setup

Supabase provides authentication, movie and showtime records, seat holds and saved bookings.

The SQL files are in [supabase/migrations](supabase/migrations). For a new project, review and apply them in filename order, then provide the catalogue data. Some historical migrations change data, so do not manually rerun the full history against an existing database.

Before testing edits from the review step, check that [20261124000000_release_own_hold.sql](supabase/migrations/20261124000000_release_own_hold.sql) has been applied. It adds the function used to release the user’s temporary seat hold.

After applying the schema to a new database, add at least one location, theatre, auditorium and movie, then link them through a future showtime. Populate `showtime_seats` for that showtime so users can select and reserve seats. A database with the schema alone has no screenings to book.

The team used the [OMDb import function](supabase/functions/sync-omdb/index.ts) to populate a demo catalogue. It reads `OMDB_API_KEY` and Supabase service credentials in the server environment and generates sample showtimes. Use it only in an admin-controlled environment. The public frontend needs only the two Supabase values above.

The browser guide uses local booking rules and the browser's speech services. The `chat` and `transcribe` Edge Functions are outside the browser booking flow.

## Built with

React 18, TypeScript, Vite, CSS, Tailwind CSS, Lucide React, Supabase and qrcode.react. The website is hosted on Vercel.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start locally |
| `npm run typecheck` | Check TypeScript |
| `npm run lint` | Run ESLint |
| `npm test` | Run automated tests |
| `npm run build` | Create the production build in `dist` |
| `npm run preview` | Preview the build locally |

The recorded automated run passed 139 assertions and eight accessibility audits for labels and structure. The tests use browser and backend mocks. Check voice input, playback and live bookings separately on a real device.

## Finding your way around the code

| File or folder | What it handles |
| --- | --- |
| `src/App.tsx` | Booking state, catalogue loading and assistant actions |
| `src/components/booking/BookingViews.tsx` | Booking screens |
| `src/components/booking/MovieTicket.tsx` | Tickets and QR codes |
| `src/components/VoiceInput.tsx` | Text composer and dictation |
| `src/components/HandsFreeVoice.tsx` | Hands-free controls |
| `src/lib/conversation.ts` | Booking command rules |
| `src/lib/speech.ts` | Speech recognition and playback |
| `src/lib/voiceConversation.ts` | Voice sessions and turn-taking |
| `src/hooks/useAuth.tsx` | Authentication |
| `src/cinema.css` | Ticket and print styles |
| `src/polish.css` and `src/light.css` | Layout and theme refinements |
| `supabase/migrations` | Database changes and booking functions |
| `tests` | Automated checks |

Check `src/main.tsx` for stylesheet order when editing styles. Later files can override earlier rules.

## Deploying

Import the repository into Vercel as a **Vite** project:

- Build command: `npm run build`
- Output directory: `dist`
- Environment variables: the two Supabase values listed above

Redeploy after changing environment variables. If using email confirmation or redirect-based sign-in, check the site URL and allowed redirect URLs in Supabase too.

## Project scope

This is a university prototype. Payment is a method choice only; no money is charged. QR tickets identify prototype bookings and are not valid for cinema entry.

Next, we would like to explain seat suggestions more clearly, improve the seat preview and connect an official cinema data source. A context-aware AI assistant is another possible extension.

## Project team

**SOFE 4850U | User Experience Design**  
**Group 15**  
Ontario Tech University  
Section 001 | CRN 43527

- Khushi Patel - 100940709
- Harsh Patel - 100933394
- Pranav Ashok Chaudhari - 100862999
