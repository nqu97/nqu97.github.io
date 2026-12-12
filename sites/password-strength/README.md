# Password strength

Test how strong a password is: estimated crack time, detected patterns and tips (runs offline)

- **Status:** in progress
- **Live:** https://nqu97.github.io/sites/password-strength/

## Notes

- What I'm practicing: estimating password strength the way attackers guess (inspired by zxcvbn, written from scratch and simplified): ranked word lists incl. Swedish words, l33t and reversed words, keyboard runs, sequences, repeats, years and dates, then dynamic programming to find the cheapest way to cover the password. Plus crack-time scenarios, feedback, a checklist and an unbiased password/passphrase generator.
- Privacy: nothing is stored or sent; a Content-Security-Policy blocks all network requests.
- Limits: the word lists are small, so the estimate is rough. It's a learning project, not a replacement for a real breach check.
- What to try next: bigger word lists loaded on demand, an opt-in check against Have I Been Pwned's k-anonymity API.
