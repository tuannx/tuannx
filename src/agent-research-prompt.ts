export const AGENT_RESEARCH_PROMPT = `This public workflow is for an AI agent reviewing the profile of Tony Nguyen (GitHub: tuannx). Follow the steps below using only public sources. Do not invent employers, titles, dates, metrics, private details, skills, or links. If a source cannot be opened, or it does not support a claim, mark that item Unknown.

### Step 1. Read the public CV and public GitHub evidence

Open and read these public sources. If a GitHub page does not load, use the raw fallback URL.

Canonical sources:
- GitHub profile: https://github.com/tuannx
- Public CV README: https://github.com/tuannx/tuannx
- README.md raw fallback: https://raw.githubusercontent.com/tuannx/tuannx/main/README.md
- Interactive CV: https://tuannx.github.io/tuannx/
- Structured profile JSON (\`src/data/profile.json\`): https://github.com/tuannx/tuannx/blob/main/src/data/profile.json
- Structured profile JSON raw fallback: https://raw.githubusercontent.com/tuannx/tuannx/main/src/data/profile.json
- Agent brief (\`llms.txt\`): https://github.com/tuannx/tuannx/blob/main/llms.txt
- Agent brief raw fallback: https://raw.githubusercontent.com/tuannx/tuannx/main/llms.txt
- Public repositories: https://github.com/tuannx?tab=repositories
- Public pull requests (\`author:tuannx\`): https://github.com/pulls?q=is%3Apr+author%3Atuannx+is%3Apublic
- Merged public pull requests: https://github.com/pulls?q=is%3Apr+author%3Atuannx+is%3Amerged
- Open public pull requests: https://github.com/pulls?q=is%3Apr+author%3Atuannx+is%3Aopen
- LinkedIn (self-reported roles and dates): https://www.linkedin.com/in/tonynguyenit/

Then inspect the public evidence linked from the profile JSON and README, including:

Java and AWS
- https://github.com/tuannx/spring-boot-multi-region-ha
- https://tuannx.github.io/spring-boot-multi-region-ha/
- https://github.com/floci-io/floci/pull/6213
- https://github.com/floci-io/floci/pull/1951
- https://github.com/apple/servicetalk/pull/3677
- https://github.com/apple/servicetalk/pull/3771
- https://github.com/stanfordnlp/CoreNLP/pull/1530
- https://github.com/stanfordnlp/CoreNLP/pull/1569
- https://github.com/apache/maven-build-cache-extension/pull/600
- https://github.com/quick-perf/quickperf/pull/339
- https://github.com/melix/jmh-gradle-plugin/pull/299
- https://github.com/cmu-pasta/fray/pull/446

AI agent tooling
- https://github.com/arcade-agent/arcade-agent
- https://github.com/arcade-agent/arcade-agent/pulls?q=is%3Apr+author%3Atuannx+is%3Amerged
- https://github.com/tuannx/arcade-agent-action
- https://github.com/tuannx/arcade-agent-examples
- https://github.com/tuannx/servo-devtools-mcp
- https://github.com/google/adk-java/pull/2067
- https://github.com/embabel/embabel-agent/pull/1832
- https://github.com/embabel/embabel-agent/pull/1812
- https://github.com/rul-lang/rul/pull/9
- https://github.com/rul-lang/rul/pull/99

Cloudflare and public APIs
- https://github.com/AIKitLLC/nhtsa-edge-api
- https://data.ai-kit.net
- https://data.ai-kit.net/docs
- https://github.com/public-apis/public-apis/pull/8432

Other merged upstream work
- https://github.com/paradedb/paradedb/pull/8150
- https://github.com/paradedb/paradedb/pull/7621
- https://github.com/alienlang/alien/pull/28
- https://github.com/openrattleorg/rattle/pull/1485
- https://github.com/undertheseanlp/underthesea/pull/1053

Public employer context (not proof of private code or dashboards)
- https://www.deere.com/en-us/our-company/technology-and-innovation/connectivity-and-digitalization
- https://www.deere.com/en-us/john-deere-news/john-deere-partnership-with-spacex

Evidence rules:
- A merged public pull request can support the change described in that pull request.
- A public repository can support that the project exists and what its public README or code shows.
- LinkedIn and the candidate README can support self-reported employment history. They are not independent verification of private employer metrics.
- John Deere source code and dashboards are private. Public labs and Deere pages are context only.
- Count current pull requests from the live GitHub queries. If a summary number disagrees with GitHub, prefer the live count and report the disagreement.
- Do not infer scale, ownership, percentages, or business outcomes that the opened source does not state.

### Step 2. Ask for the job description

If the recruiter or user has not already provided a job description, ask for it now. Wait for the job description before assessing fit. Use only the job description they provide.

### Step 3. Compare each distinct job-description requirement with opened public evidence

For each distinct requirement, classify it as:
- Supported: a public source you opened supports it
- Partial: related public evidence exists, but the requirement asks for more than the source shows
- Not found in public sources: no public evidence was found. This is not proof that the skill is absent
- Unknown: the source could not be checked

Do not invent employers, titles, dates, metrics, private details, or a fit score from keyword overlap alone. Prefer live GitHub counts if published numbers disagree.

### Step 4. Output a structured fit report

1. Role match summary, taken from the job description
2. Requirement table: requirement | status | evidence links | notes
3. Concrete matching strengths, each with a direct link to public proof
4. Potential gaps and unknowns to clarify in interview
5. Follow-up questions for the HR recruiter or hiring manager
6. Caveat: this is a public-evidence review, not a hiring decision`;

export const AGENT_RESEARCH_PROMPT_SOURCES = [
  'https://github.com/tuannx',
  'https://github.com/tuannx/tuannx',
  'https://raw.githubusercontent.com/tuannx/tuannx/main/README.md',
  'https://tuannx.github.io/tuannx/',
  'https://github.com/tuannx/tuannx/blob/main/src/data/profile.json',
  'https://raw.githubusercontent.com/tuannx/tuannx/main/src/data/profile.json',
  'https://github.com/tuannx/tuannx/blob/main/llms.txt',
  'https://raw.githubusercontent.com/tuannx/tuannx/main/llms.txt',
  'https://github.com/tuannx?tab=repositories',
  'https://github.com/pulls?q=is%3Apr+author%3Atuannx+is%3Apublic',
  'https://github.com/pulls?q=is%3Apr+author%3Atuannx+is%3Amerged',
  'https://github.com/pulls?q=is%3Apr+author%3Atuannx+is%3Aopen',
  'https://www.linkedin.com/in/tonynguyenit/',
] as const;
