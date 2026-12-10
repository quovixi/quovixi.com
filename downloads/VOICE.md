# Voice

How this product's words are written, whether by a person or an AI coding agent. Applies to buttons, labels, help text, confirmations, errors, emails, help articles and release notes.

Read this before writing or changing any text a user reads. To point an agent at it, add a line to your `CLAUDE.md` or `AGENTS.md`: "Read VOICE.md before writing any user-visible text."

When you make a new rule, add the string that prompted it as its example.

Rules marked **Translation** matter most in a product that is translated, or will be.

## Lead with the answer

1. **The first sentence answers the question.** No preamble and no restating the title.
   - Title: "Refund an order"
   - Before: "Sometimes plans change, and an attendee needs their money back."
   - After: "You can refund all or part of an order from the order's page."

2. **Say the main point first, in positive terms.** Don't open on a condition ("Unless…", "If you haven't…"). Give an exception its own sentence or leave it to the help article.
   - Before: "Unless you've turned off reminders, attendees get an email the day before."
   - After: "Attendees get an email the day before. You can turn this off in Reminders."

3. **Don't answer a question no one asked.** A fact is worth stating only if somebody is likely to be confused otherwise.
   - Before: "Enter your email to sign in. No password, ever."
   - After: "Enter your email to sign in."

4. **Explain why only if it changes what someone does.** Avoid justifying decisions with "by design", "deliberately" and "on purpose". If a "because" doesn't really explain what comes before it, cut it.
   - Before: "Links must start with https://. This is deliberate, to keep your attendees safe."
   - After: "Links must start with https://."

5. **Use straightforward language.** Use the verb the reader would use and don't reassure unless there's a genuine likelihood the user will be concerned.
   - Before: "No money moves."
   - After: "The buyer's card won't be charged."

## Say what it does

6. **Describe what the software does.** Not what to think about it, what most or other users do, or guessing what the reader wants.
   - Before: "Events are ordered by what you're most likely to want."
   - After: "Events are ordered with the soonest first."

7. **Say what things do, not what they aren't.** Drop the contrast unless the reader has two things in front of them and might pick the wrong one. Keep a negative only where there's no positive way to say it ("Archiving doesn't delete it"). Don't write "x, never y".
   - Before: "It goes straight to the company you chose, never to our server."
   - After: "It goes straight to the company you chose."

8. **Write what happens to the person, not what the system counts.** Present the fact from the reader's side.
   - Before: "Somebody holding three tickets counts once."
   - After: "If someone has three tickets, they're only sent one email."

9. **Give the fact, not a vague adjective.** If the hint text isn't specific enough to be helpful, it should be cut.
   - Before: "Upload a suitable image."
   - After: "Upload a PNG or JPEG, up to 10 MB."

10. **A label must make sense without its hint text.** Assume users won't read the hint text. The label needs to be clear enough on its own.
    - Before: "Hold tickets for: 15"
    - After: "Hold a buyer's tickets for: 15 minutes"

## Write like a person

11. **Keep the subject, articles and contractions.** Cutting these stops a sentence from sounding human. Use *doesn't*, *you'll*, *it's*.
    - Before: "Can cancel their own RSVP"
    - After: "Invitees can cancel their own RSVP"

12. **One idea per sentence, and the person goes first.** No em dashes and no semicolons. Two plain sentences beat one long one.
    - Before: "A message goes to one copy per person holding a ticket."
    - After: "Everyone holding a ticket gets one copy."

13. **Plain verbs.** A page shows, a box holds, an email is sent. Avoid: lands, sits, travels, remembers, or does things "by itself".
    - Before: "Your changes travel to the live page, and the email lands within a minute."
    - After: "Your changes show on the live page, and the email is sent within a minute."

14. **No punchy prose.** Product text isn't an advert. No triplets for rhythm, no verbless fragments as headlines, no closing one-liners, no reversals for effect.
    - Before: "Name it, price it, cap it."
    - After: "Give the ticket type a name, a price and a limit."

15. **Never "simply", "just" or "easy".** It talks down to somebody who is stuck.
    - Before: "Simply drag your file onto the page."
    - After: "Drag your file onto the page."

16. **Present tense for what's always true, "will" for what hasn't happened yet.** When something only happens after the reader does something, start with "if" or "when" and use "will" or "won't". One "will" in a sentence is usually enough.
    - Before: "Hide the date and the link goes too."
    - After: "If you hide the date, the link will be hidden too."

## Use the reader's words

17. **Leave out the words you build with.** Avoid: rail, canvas, modal, component, instance, payload. Say what the reader sees. Developer docs are the exception, since those are their words too.
    - Before: "A rail of every screen, a live preview canvas, and an inspector."
    - After: "A list of every screen, a live preview, and a panel to edit each part."

18. **One idea gets one set of words, everywhere.** Check what the product already calls something before inventing a new word.
    **Translation:** One English word for one idea gives translators one word to match. Two near-synonyms get translated two different ways.
    - Before: "Remove attendee" on one screen, "Delete guest" on another
    - After: "Remove attendee" on both

19. **Headings are signposts.** Name what's in the section, not the mood of it.
    - Before: "Changing their mind"
    - After: "Cancelling and refunds"

20. **Never assign a gender to a person.** Rewrite so the gender never comes up. Use the impersonal, the present tense, or a plain noun. A bracketed "(a)" or a slash reads as form-filling. Give a person a role rather than making them it.
    **Translation:** English hides this, because "you paid" has no gender. Many languages have to choose, and translations quietly choose male.
    - Before: "You're an owner."
    - After: "You have the owner role."

21. **Don't build a sentence around a name the user typed.** A name someone gave their own thing (a plan, a ticket type, a list) can be anything, so a sentence has to guess its grammar. Refer to the kind of thing, and show the name on its own, as a label or a heading. A proper name, like an event's, can sit in a sentence.
    **Translation:** It already reads wrong in English, and most languages also need the name's gender or case.
    - Before: "Register for a VIP"
    - After: "Ticket type: VIP" as a label, then "Register for this ticket type"

## The last check

**Read it aloud.** If it sounds odd said out loud, rewrite it, even if it follows every other rule.

## Keep it short

All copy should be as short as possible without losing its meaning. Buttons are a verb plus its object ("Save settings"). Tabs, column headings and options in a list should be one or two words, because the screen around them supplies the sentence. A screen should say a thing once.