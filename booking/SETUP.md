# Turn on coffee chat booking

This takes about 10 minutes, once. It runs free in your own Google account, so your calendar is never shared with another service.

1. Sign in as ayotaiwo41@gmail.com, open https://script.google.com and choose **New project**. Name it "Coffee chats".
2. Delete what's in `Code.gs` and paste in this folder's `Code.gs`.
3. Open **Project Settings** (the gear) and turn on **Show "appsscript.json" manifest file in editor**.
4. Go back to the editor, open `appsscript.json`, and replace its contents with this folder's `appsscript.json`.
5. Save, choose `setup` in the function menu, and press **Run**. Google asks for permission to see and edit your calendar and send email as you. You'll see an "unverified app" warning because you wrote the script yourself: choose **Advanced**, then **Go to Coffee chats**. The log should list your open times.
6. Choose **Deploy**, **New deployment**, type **Web app**. Set **Execute as** to **Me** and **Who has access** to **Anyone**. Deploy, then copy the link ending in `/exec`.
7. Paste that link into `bookingUrl` at the top of `data.js`, then commit and push.
8. Test it: request a time from your site, open the email, and approve it. Then delete the test event.

If you edit `Code.gs` later, choose **Deploy**, **Manage deployments**, the pencil, then **New version**. The link stays the same.

## What you can change

At the top of `Code.gs`:

- `HOURS` holds the start times. Weekdays are 3, 4 and 5 PM, and weekends are 1, 2, 3 and 4 PM.
- `NOTICE_HOURS` is how far ahead people must book. It's 24.
- `DAYS_AHEAD` is how many days are open for booking. It's 21.
