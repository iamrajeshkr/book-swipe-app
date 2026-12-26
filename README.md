# Book Swipe

A small web app for swiping through book covers and marking the ones that interest you.

## What it does

- Shows 43 book covers one at a time. Swipe right for interested, left for not interested.
- Works with mouse, touch or the arrow keys. Escape undoes the last swipe.
- Shows a summary at the end, and a history where you can change any answer.

You enter a name to start. It is only a label, not a login: there is no password.

## Run it

You need Python 3. There is nothing to install.

```bash
python3 server.py
```

Then open http://localhost:8000. Your swipes are saved in the browser and in `user_data/<name>.json`. The server accepts connections from other devices on your network, so stop it when you are done.

## How it is built

Plain HTML, CSS and JavaScript, with no framework. There are two versions:

| Version | Files | Saves to |
|---|---|---|
| Local | `index.html`, `js/app.js`, `server.py` | The browser and a JSON file |
| Supabase | `index-supabase.html`, `js/supabase-app.js` | A Supabase database |

For the Supabase version, run `supabase-schema.sql` in your own project, upload the covers to the `book-covers` bucket, and put your project URL and anon key in `js/supabase-config.js`.

**Do not put private data in the Supabase version.** Its database rules let anyone with the public key read and change every user's swipes.

## Status and limits

- A small project from September 2025, not actively developed.
- The book list is written into the code. To change it, edit `loadBooks()` in the version you use.
- Each time you enter your name you start again from the first book, and your new swipes replace the saved ones in the local version.
- Going back with Previous and swiping again counts that book twice. Use Undo instead.
- Book covers belong to their publishers.
