# Helping with NPHopper

You do not need to write code to help. Open the **Issues** tab at the top of this repository and press **New issue**.

## The most useful report: a real check-in

Check-in has been tested on a computer, not in the parks, so what happened to you there matters more than anything else. Please say:

- the park, and roughly where you were, such as "Zion Canyon Visitor Center"
- what the app said, word for word if you can
- your phone and browser, such as "iPhone 15, Safari"
- whether you had a signal

**Issues are public.** Name a well-known place, not your exact location, and please do not attach your saved copy: it lists every park you have been to and when.

## A place that should count, or should not

Check-in uses park outlines from the National Park Service, plus a few visitor areas just outside them. If a real part of a park is refused, or somewhere outside is let in, tell us the name of the place and, if you can, a link to a National Park Service page about it. The lists are at the top of [`tools/locations/build_boundaries.py`](tools/locations/build_boundaries.py).

## Mistakes about a park, a place or a culture

Please tell us, even if you are not sure. Eight badges are still waiting for cultural review, and corrections from people with a connection to a place are especially welcome.

## Changing the code

1. Fork the repository and make your change. [Part 7 of the guide](docs/guide.md#7-changing-it) shows where things are.
2. Run `npm install`, `npx playwright install chromium` and `npm test`.
3. Open a pull request saying what you changed and why.

A few things stay as they are:

- Nothing may reveal a locked park's portrait, or let a check-in through without a location that is certain.
- Visits stay on the person's own device. No accounts, tracking or ads.
- No frameworks or build step. It should still run from a plain folder.
- No logos or lookalikes of the National Park Service.

By contributing code, you agree to share it under the [MIT License](LICENSE).
