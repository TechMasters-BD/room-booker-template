# Deploy: the Operation phase

In Build 6, each team deploys Room Booker on its mob laptop with Docker
Compose. AI-DLC's Operation stages 4.1 to 4.3 plan and run these steps. Read
each command before you approve it.

1. Make sure Docker is running: `docker compose version`.
2. Check out the commit that passed CI: `git pull` on `main`.
3. Change the database password in `docker-compose.yml`, or better, move it
   to an `.env` file that is not committed.
4. Start it:
   ```bash
   docker compose up -d --build && docker compose ps
   ```
5. Smoke test: open http://localhost:8080, create a room and book it. Then
   open `http://<mob-laptop-address>:8080` from another laptop on the same
   network. The API is behind it at `/api`.
6. Roll back by checking out the previous commit and running step 4 again.
7. Stop it at the end of the day: `docker compose down`.

## Optional: a real server

The same steps work on any Linux server with Docker and a public address,
such as a small cloud virtual machine. Clone your team's repository there
instead of using the mob laptop.

Before anything real: put the app behind HTTPS, add sign-in in place of the
`X-User` header and back up the database volume. All three are out of
scope for the workshop.
