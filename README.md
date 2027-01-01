<h1 align="center">
  <img src="docs/images/banner.svg" width="100%" alt="Waguri LMS">
</h1>

<p align="center">
  <strong>Run training for several organizations, each with its own courses, people and brand.</strong>
</p>

<p align="center">
  <a href="#getting-started">Get started</a> ·
  <a href="#interface-tour">Interface tour</a> ·
  <a href="#how-it-fits-together">Architecture</a> ·
  <a href="#docs">Guides</a> ·
  <a href="#references">References</a>
</p>

A learner can pause a lesson on a laptop and pick it up on a phone. Their instructor can see
where the class stopped, and a manager can check who still needs to finish before a deadline.

[![Learner dashboard in dark mode showing the current lesson, progress across four courses and a completed course](docs/images/dashboard.webp)](docs/images/dashboard.webp)

<details>
<summary>Resume a lesson</summary>

A learner rewinds a video to review a section. The saved position should stay ahead of the replay.

[Progress rules](packages/core/src/courses/progress-update.ts) · [Position tests](apps/backend/src/courses/progress-position.test.ts)

</details>

## Getting started

| What you want to try | Where to start |
| --- | --- |
| Explore the interface with sample data | [Run the local demo](#local-demo) with Node.js 22 or newer. |
| Sign in as a learner, instructor, manager or administrator | [Set up the Docker stack](docs/operator-guide.md#local-installation) and [create demo accounts](docs/operator-guide.md#demo-accounts). |
| Host training for your organization | [Deploy the platform](docs/DEPLOY.md) and [configure your domain and branding](WHITELABEL.md). |

### Local demo

```bash
git clone https://github.com/mariathdev/WaguriLMS.git
cd WaguriLMS
npm ci
npm run preview
npm run serve
```

Open [the learner dashboard](http://localhost:4173/dashboard.html), choose **Continuar aula** and
expand a module to see its lessons. Open [the instructor editor](http://localhost:4173/editor.html)
to see how the same course is organized. Stop the server with Ctrl+C.

The demo renders 21 pages from sample data and the application's styles. It runs without a database.
Use the Docker installation to try sign-in, uploads, grading and certificate verification.

## Interface tour

The Portuguese screenshots follow a sample web development course. Select an image to open it at full size.

| Find a course | Resume a module |
| :--- | :--- |
| [![Course catalog with search, filters and completion percentages](docs/images/catalog.webp)](docs/images/catalog.webp) | [![Course modules and completed JavaScript lessons](docs/images/course.webp)](docs/images/course.webp) |
| **Prepare a course** | **Review team progress** |
| [![Instructor editing the course summary, modules and lesson order](docs/images/editor.webp)](docs/images/editor.webp) | [![Manager reviewing enrollments and completion for one unit](docs/images/team.webp)](docs/images/team.webp) |

### On a phone

| Continue learning | Follow a path | See earned badges |
| :--- | :--- | :--- |
| [![Current lesson and learning progress](docs/images/dashboard-mobile.webp)](docs/images/dashboard-mobile.webp) | [![Learning path with course prerequisites](docs/images/tracks-mobile.webp)](docs/images/tracks-mobile.webp) | [![Achievements and progress toward the next level](docs/images/rewards-mobile.webp)](docs/images/rewards-mobile.webp) |

## How training works

- **Learners** save courses, follow learning paths and resume the last lesson they watched. Completing the lessons unlocks the course exam.
- **Instructors** publish lessons, review written answers and decide whether to grant another attempt.
- **Managers** see the people and course results in their assigned unit. [Administrators](docs/images/admin.webp) manage roles, training plans and reports across the organization.

When someone checks a certificate at `/validar`, the platform checks enrollment, completion and the passing grade again.
[How completion and verification work](docs/operator-guide.md#how-progress-is-measured)

## Configuration

A single installation can serve several organizations. The request domain determines which organization
appears on the sign-in screen. Set each client's light and dark logos, primary color and email sender
in [the branding guide](WHITELABEL.md).

For existing training material, see [content imports and identity providers](docs/operator-guide.md#interoperability).
Supported formats include SCORM, H5P and xAPI.

## How it fits together

Next.js serves the React interface and HTTP routes. The backend handles sessions, storage and integrations.
The core package decides how progress, grades and access work. PostgreSQL stores records and an
S3-compatible service holds uploaded material.

[Explore the layers](docs/operator-guide.md#architecture) · [See the tenant model](docs/operator-guide.md#multi-tenant-from-the-schema-up) · [Review deployment](docs/operator-guide.md#deploying)

## Tests

```bash
npm test             # Core, backend and frontend
npm run test:a11y    # Contrast in both themes and static accessibility checks
npm run typecheck    # All three workspaces
npm run build        # Production application
```

See [quality checks](docs/operator-guide.md#quality) for preview validation, browser tests and database checks.

## Docs

| Topic | Guides |
| --- | --- |
| Setup | [Local installation](docs/operator-guide.md#local-installation) · [Demo accounts](docs/operator-guide.md#demo-accounts) · [Command reference](docs/operator-guide.md#command-reference) |
| Training | [Roles](docs/operator-guide.md#roles) · [Progress and certificates](docs/operator-guide.md#how-progress-is-measured) · [Integrations](docs/operator-guide.md#interoperability) |
| Operations | [Branding](WHITELABEL.md) · [Deployment](docs/DEPLOY.md) · [Security policy](SECURITY.md) |
| Development | [Architecture](docs/operator-guide.md#architecture) · [Contributing](CONTRIBUTING.md) |

## References

- [License](LICENSE.md) covers internal use, commercial services and the change to Apache 2.0.
- [Inter](apps/frontend/public/fonts/OFL.txt) is bundled under the SIL Open Font License.

<p align="center"><a href="https://waguri.dev/"><img src="docs/brand/waguri-mark.svg" alt="" width="17" height="19"></a> &nbsp;<sub>Desenvolvido por <a href="https://waguri.dev/">Waguri.dev</a></sub></p>
