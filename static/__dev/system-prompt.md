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