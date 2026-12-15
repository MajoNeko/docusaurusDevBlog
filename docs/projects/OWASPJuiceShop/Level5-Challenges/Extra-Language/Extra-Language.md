# Extra Language

:::tip

> This is for educational purposes only.

:::

[Loom video](https://www.loom.com/share/74a9b33e16504a2c91d6dcd67435d78d)

## Broken Anti Automation

This challenge requires you to retrieve the language file that never made it into production.

## Table of Contents

0. [**Introduction**](#extra-language)

1. [**Process**](#process)

2. [**Impact and consequences**](#impact-and-consequences)

3. [**Suggested fix**](#suggested-fix)

## Process

The application serves its translation catalogues from the static directory /assets/i18n/. The client only ever requests the locale codes offered in the language selector, but the static handler resolves any existing filename that matches the requested path, regardless of whether that locale is offered in the interface or referenced anywhere in the application bundle. A translation file for the Klingon locale tlh_AA is present in the deployed build although it is not part of the shipped locale list and has no user-facing entry point.
Because filenames are predictable and the naming scheme is public (`<ISO 639-1>_<ISO 3166-1 alpha-2>.json`), the file is discoverable by systematic guessing. No authorisation check, allow-list or routing rule restricts the path to known locales, the only control that could impede discovery is request throttling, which is absent (see F-02).

### Steps

**Proof of concept:**

1. Confirm the baseline naming scheme with a shipped locale

![successful language filter](docs/enLang.png)

    ```bash

    curl -s -D - http://localhost:3000/assets/i18n/en.json -o /dev/null

    ```
2. Confirm the difference between "missing" and "present"

![Content type html on missing language](docs/missingLang.png)

    ```bash

    curl -s -D - http://localhost:3000/assets/i18n/zz_ZZ.json -o /dev/null

    ```

3. Use Burpsuite to check multiple languages

![Burpsuite intruder attack with payload of all languages and fictional language with ISO codes](docs/burpsuite.png)

4. Request the unreleased locale

![Klingon!](docs/kilngonLang.png)

    ```bash

    curl -s http://localhost:3000/assets/i18n/tlh_AA.json

    ```

The request returned HTTP 200 with Content-Type: application/json and a valid JSON document containing Klingon-language translation strings for the application's UI keys. Requests for locale codes that do not exist on disk return HTTP 200 with the single-page application HTML shell, so the two outcomes are trivially distinguishable by Content-Type and by body length.

## Impact and consequences

As no authentication is needed and no tools beyond a browser or curl, or  application specific knowledge is required beyond the naming convention, the likelyhood of reproducing this issue is high. Wordlists of ISO 639-1 codes crossed with ISO 3166-1 alpha-2 regions are widely available and small enough to run exhaustively; an attacker with a modest script and a one-second delay reaches the file within minutes to a few hours at worst. The behaviour is also visible to any user who inspects the network tab and edits the locale segment of an existing request, which lowers the skill barrier further.

The overall impact and consequences as low to moderate. There is disclosure of content the business chose to withhold: unreleased, draft or novelty translation material, together with any internal metadata the file carries. On its own this is reputational rather than operational. It becomes material in a real product deployment because the same static route is the natural home for future draft copy, unreleased marketing strings and staging leftovers, and because an enumerable static namespace allows an attacker to map build contents and identify other candidate files (source maps, backup artefacts, internal documentation) worth requesting. No user data, credential or session material was exposed.

## Suggested fix

1. Remove tlh_AA.json (and any other locale file not listed in the shipped locale manifest) from the production build; enforce this in the packaging step rather than by hand.
2. Restrict the /assets/i18n/ route to an explicit allow-list of released locale codes, implemented at the reverse proxy or as an Express middleware that validates req.params against a server-side manifest before serve-static is reached.
3. Serve translation catalogues under content-hashed or otherwise non-guessable filenames, and reference them only from the locale manifest returned to the client.
4. Verification: re-request /assets/i18n/tlh_AA.json and confirm a 404; confirm that each of the shipped locale codes still returns application/json with HTTP 200; run a 1,000-name enumeration against /assets/i18n/ and confirm zero JSON hits beyond the released set.

A more in depth report can found here: [Extra Language](Extra-Language-Pentest.md).
