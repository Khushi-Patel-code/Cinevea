# Cinevea

Cinevea is a voice- and text-assisted movie booking website built for our SOFE4850 User Experience Design project at Ontario Tech University.

We wanted users to have more than one way to book a movie. They can speak to the movie guide, type a message or use the booking controls. These options share the same booking details, so users can switch between them as they go.

**Live website: [cinevea.vercel.app](https://cinevea.vercel.app)**

## What you can do

- Create an account and sign in.
- Choose a location, movie, date, showtime, ticket categories and seats.
- Search locations and movies, filter movies by genre and switch between grid, list and carousel views.
- Use the assistant through typed messages, microphone dictation or hands-free voice.
- See the recognised speech and read the assistant’s replies on screen.
- Preview available voices, adjust reading speed and change the recognition language.
- Pause listening, mute spoken replies and change earlier booking choices.
- Select seats using the seat map or row list, or ask for seats together.
- Review the booking and choose a payment method before confirming.
- Print or save a separate QR ticket for each seat.
- Switch between dark and light appearance.

## Booking flow

1. Location
2. Movie
3. Date
4. Time
5. Tickets
6. Seats
7. Review

The confirmation screen appears after the booking is saved. Users can review their choices before confirming and correct earlier selections through the available controls or assistant commands.

## Voice interaction

The guide has two voice input options:

- **Dictation:** the microphone creates a text draft that can be checked and edited before sending.
- **Hands-free:** the assistant sends the recognised response after a pause, replies and then listens again.

Open the guide’s settings to preview a voice, choose a reading speed, change the recognition language or adjust the pause before sending. A UK English female voice is preferred when the browser provides one. Available voices vary between browsers and devices.

The current frontend uses browser speech recognition and speech synthesis. Booking commands are handled by local, state-aware rules. It does not need an OpenAI key and does not use a generative AI model for the active booking conversation.

Use a recent desktop version of Chrome for the voice walkthrough. Allow microphone access when prompted and use localhost or an HTTPS address. The browser’s recognition service may need an internet connection.

## Accessibility and user control

The interface provides text alternatives to voice, visible listening feedback, labelled controls and keyboard navigation. The seat row list offers an alternative to the visual map. Spoken replies remain available as text, and users can pause or mute the guide.

These features aim to support different interaction needs, including people who find using a keyboard or mouse difficult. They do not replace testing with users who have a range of accessibility needs.

## Built with

| Part | Technology |
| --- | --- |
| Interface | React 18 and TypeScript |
| Development and build | Vite |
| Styling | CSS and Tailwind CSS |
| Icons | Lucide React |
| Authentication and database | Supabase Auth and PostgreSQL |
| Speech input and output | Browser Web Speech APIs |
| Ticket QR codes | qrcode.react |
| Hosting | Vercel |

## Run locally

You need Node.js 22.12 or newer, npm and access to a configured Supabase project.

### 1. Clone the repository

```bash
git clone https://github.com/Khushi-Patel-code/Cinevea.git
cd Cinevea
npm ci
```

### 2. Add the environment variables

Create a file called `.env.local` in the project root, next to `package.json`:

```dotenv
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_publishable_or_anon_key
```

Use the URL and public client key for the Supabase project you are connecting to. For the existing team database, ask the project owner for these values. A new Supabase project also needs the database schema and catalogue data; adding the two variables alone will not recreate that setup.

Never put a Supabase service-role key or a private API key in a frontend environment variable. Environment files are ignored by Git.

### 3. Start the website

```bash
npm run dev
```

Open the local address printed in the terminal. Restart the development server after changing environment variables.

## Supabase setup

Supabase handles authentication, catalogue records, seat holds and saved bookings. Database migrations are in [supabase/migrations](supabase/migrations).

For a new database, review the migrations and apply them in filename order using your normal Supabase migration process. Some historical migrations contain data changes, so do not rerun the full history manually against an existing team database. You will also need suitable location, movie and showtime records.

The migration [20261124000000_release_own_hold.sql](supabase/migrations/20261124000000_release_own_hold.sql) adds the function used to release a user’s temporary seat hold when revising a booking. Check that it is applied before testing changes from the review step.

The existing catalogue import source is in [supabase/functions/sync-omdb](supabase/functions/sync-omdb). It uses a curated title list and generates local showtimes. These are not official cinema schedules.

The `chat` and `transcribe` Edge Function sources are retained in the repository, but the current frontend does not call them. They are not required for browser-based voice booking.

## Useful commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run typecheck` | Check TypeScript types |
| `npm run lint` | Run ESLint |
| `npm test` | Run the automated test suite |
| `npm run build` | Build the website into `dist` |
| `npm run preview` | Preview the production build locally |

The automated tests use mocked browser and backend behaviour. Microphone playback, recognition and live database operations should also be checked on the device used for the demonstration.

## Main files

| File or folder | Purpose |
| --- | --- |
| `src/App.tsx` | Booking state, catalogue loading, assistant actions and saving |
| `src/components/booking/BookingViews.tsx` | Main booking screens |
| `src/components/booking/MovieTicket.tsx` | Seat-specific tickets and QR codes |
| `src/components/VoiceInput.tsx` | Message composer and dictation |
| `src/components/HandsFreeVoice.tsx` | Hands-free interaction controls |
| `src/components/GuideSettingsDialog.tsx` | Voice settings dialog |
| `src/lib/conversation.ts` | Booking command interpretation |
| `src/lib/movieConversation.ts` | Catalogue-based movie suggestions |
| `src/lib/speech.ts` | Browser speech recognition and playback |
| `src/lib/voiceConversation.ts` | Hands-free session and turn-taking logic |
| `src/hooks/useAuth.tsx` | Authentication state |
| `src/lib/supabase.ts` | Supabase client configuration |
| `src/cinema.css` | Cinema styling, tickets and print rules |
| `src/polish.css` and `src/light.css` | Layout refinements and light component styling |
| `supabase/migrations` | Database schema and booking functions |
| `tests` | Automated checks and backend mocks |

Styles are loaded in the order shown in `src/main.tsx`. Later stylesheets can override earlier rules.

## Deployment

Cinevea is hosted on [Vercel](https://cinevea.vercel.app).

For another deployment, import this repository as a Vite project. Set the build command to `npm run build`, the output directory to `dist`, and add the two Supabase environment variables in the hosting settings. Deploy again after changing build-time environment variables.

If you use email confirmation or redirect-based authentication, the Supabase project owner should also check the site URL and allowed redirect URLs for the deployment.

## Current scope and next steps

Cinevea is a university booking prototype. Payment is a method selection; no money is charged. The QR codes identify prototype booking records and are not valid for cinema admission.

Speech recognition depends on the browser, microphone and environment. The assistant supports booking commands rather than unrestricted conversation or web searches.

Our next priorities are clearer seat suggestions, a better seat preview and an official cinema data source. A context-aware AI assistant could support more natural requests in a future version.

## Project context

Developed for SOFE4850 User Experience Design at Ontario Tech University. The project focuses on clear guidance, feedback, error recovery and flexible interaction throughout a complete movie booking task.
