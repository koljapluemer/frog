This should be a MINIMALIST!! to-do app, showing only one to-do a day.
What you see here is a scaffold from another productivity app, use the infra, but don't leave legacy garbage lying around.

We should have the following pages:

List: A list of todos where we can do CRUD operations (NOT marking them as done, just read, edit, delete, add, all via inline forms and little icon buttons). Each to-do should have a text, and that's it.

Main: Every user-calendar day (starts at 4am!!), we pick one random to-do from the list that isn't yesterdays todo. Show the text, and not much else. Do not add waffling microcopy and marketing speech, this is PERSONAL SOFTWARE. Screen should look nice, though. 
Offer the following buttons:
- Done
- Done & Delete
- Just Delete
- Impossible Today (this is functionally the same as `Done`)

When the to-do was done/deleted/... today, show "Nothing more to do for the day".

Log: Similar to the existing log, a simple log of what was done done today, and which action was taken.
ONLY today's action can also be deleted via a icon-only button that has to be pressed for 2s (for accidental inputs on main).

Stick to @/home/brokkoli/GITHUB/frog/agents.md