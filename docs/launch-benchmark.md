# RecallCode launch review

The first screen should answer one question for someone who has already solved dozens of problems. Can I still solve one without help? The fastest demonstration is a short challenge that exposes a real error, explains it, and opens the relevant guide.

## Ten products reviewed

This is a comparison of public product and practice pages selected for relevance to coding interviews. It is not a ranking by traffic or an assessment of paid features. The observations below are design inputs. They do not establish a conversion rate for RecallCode.

| Product and source | What a visitor can see | Decision for RecallCode |
| --- | --- | --- |
| [LeetCode](https://leetcode.com/studyplan/top-interview-150/) | A finite study plan with recognizable topics, problem titles and difficulty. | Let people inspect real problems on the homepage, then open that topic in the full library. |
| [HackerRank](https://www.hackerrank.com/interview/interview-preparation-kit) | A warm-up section before topic drills. | Offer a short code prediction exercise that leaves study history untouched. |
| [Design Gurus](https://www.designgurus.io/) | Separate invitations to explore the catalog and preview interview preparation. | Give visitors a planning action and an immediate timed attempt, with neither requiring sign-in. |
| [GreatFrontEnd](https://www.greatfrontend.com/) | A specific audience, a clear guest entry point and examples of testing code. | Put supported languages and guest availability beside the first two actions. Explain the external code runner. |
| [Hello Interview](https://www.hellointerview.com/) | A named starting area and free, self-paced study material. | Provide a working walkthrough directly from the preview, with a concrete exercise instead of a feature description. |
| [Aced, formerly Exponent](https://www.aced.io/) | Role-specific interview preparation and different formats for mock practice. | Preserve target roles, company tracks, behavioral practice and design exercises in navigation. |
| [Interview Query](https://www.interviewquery.com/) | A question bank, structured paths and mock interviews are distinct activities. | Keep the daily agenda separate from the browsable library and timed rounds. |
| [Interview Cake](https://www.interviewcake.com/) | Explains the reasoning behind solutions alongside interactive programming practice. | Show the exact line behind each quiz answer, explain the result and link to the underlying concept. |
| [interviewing.io](https://interviewing.io/) | Describes the interview format and feedback the candidate receives. | Explain the distinction between running samples, asking for a hint and rating the result. |
| [BigFrontend](https://bigfrontend.dev/) | Counts and practice categories show the size and kind of its library. | Compute counts from the catalog and exercise data, including only walkthroughs actually connected to problems. |

## What changed

The old first visit showed a single exercise and a list of features. The new path lets a visitor move from a prediction to an interactive explanation, a filtered topic or a timed round. The sample review schedule explains why a missed problem returns tomorrow while a successful independent solve earns a longer interval. It is labeled as an example.

The mobile header gives the space back to the exercise. The dashboard puts today's practice first, displays scheduled minutes and introduces performance metrics after the first result. The first screen uses a locally served font, and guest progress stays in the existing storage model. No tracking scripts, invented testimonials, hiring guarantees or logo endorsements were added.

## Before inviting paying customers

1. **Smoke-test the release preview.** Use a designated test account for both OAuth providers, verify cross-device sync and sign-out isolation, and run a harmless sample in each supported language. Automated tests use controlled responses for external providers.
2. **Publish a reviewed privacy notice and a support route.** Explain guest storage, account data, resume excerpts, data deletion and when code leaves the browser. The in-app FAQ is a short explanation, not a full privacy notice.
3. **Watch five first-time users.** Ask them to try a problem, explain why a solution failed, set a plan, and find their next review. Note how many succeed without help. Check a real phone with the keyboard open.
4. **Measure the return visit.** With appropriate consent, count plan starts, completed first rounds and later independent retests. Separate hint-assisted attempts, timeouts and self-rated independent solves. Do not collect code, resumes or story text for these metrics.
