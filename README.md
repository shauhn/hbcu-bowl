# HBCU Bowl
        
# HBCU Bowl
A mobile-only, Retro Bowl-style HBCU football game (portrait and landscape, phone only; desktop is blocked).
Players call plays from formation playbooks, run a season, design their own plays (MY PLAYS), and switch Classic or Overhead camera.

Structure: one page (pages/_index.tsx) mounts the game. helpers/hbcuGame.tsx is the canvas game engine,
helpers/hbcuMarkup.tsx is its screen markup, base.css is its stylesheet. All three are GENERATED from the
master file hbcu_bowl.html by convert.py outside Floot: change the master and regenerate, never hand-edit them here.

Standing rules from the owner: add plays to the playbook, never remove plays. No commercials or halftime show.
Every published version gets a new app icon: the Drum Major in a different HBCU's colors.
Planned on Floot: sign-in and cloud saves so seasons and MY PLAYS follow the player to any device.
Move notes: see static/__dev/notes/move.md

Made with Floot.

# Instructions

For security reasons, the `env.json` file is not pre-populated — you will need to generate or retrieve the values yourself.  

For **JWT secrets**, generate a value with:  

```
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Then paste the generated value into the appropriate field.  

For the **Floot Database**, download your database content as a gzipped pg_dump (.sql.gz) from the cog icon in the database view (right pane -> data -> floot data base -> cog icon on the left of the name), restore it into your own PostgreSQL database (gunzip -c database-dump.sql.gz | psql <connection string>), and then fill in the connection string value.  

**Note:** Floot OAuth will not work in self-hosted environments.  

For other external services, retrieve your API keys and fill in the corresponding values.  

Once everything is configured, you can build and start the service with:  

```
npm install -g pnpm
pnpm install
pnpm vite build
pnpm tsx server.ts
```
