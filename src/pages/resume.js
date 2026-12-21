import React from "react"
import { graphql, Link } from "gatsby"
import Layout from "../components/layouts/center"
import SEO from "../components/seo"
import ExternalLink from "../components/externalLink"
import ObfuscatedEmail from "../components/obfuscatedEmail"
import { createGlobalStyle } from "styled-components"
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa"
import { rhythm } from "../utils/typography"

// Print-friendly styles. Also used to render the downloadable PDF
// (see scripts/generate-resume-pdf.js).
const PrintStyles = createGlobalStyle`
  @page {
    margin: 0.6in;
  }

  .print-only {
    display: none;
  }

  @media print {
    html,
    body {
      height: auto;
      font-size: 12px;
      background: #fff !important;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }

    /* Drop the site background (including gatsby-background-image layers) */
    #___gatsby *,
    #___gatsby *::before,
    #___gatsby *::after {
      background-image: none !important;
      background-color: transparent !important;
      min-height: 0 !important;
    }

    /* Let the content use the full printable width */
    #___gatsby main {
      max-width: none;
    }

    header,
    footer,
    .no-print,
    .screen-only {
      display: none !important;
    }

    .print-only {
      display: inline;
    }

    /* Contact row reads as text: Boston, MA | email | linkedin | github */
    .contact {
      display: inline !important;
      font-size: 1em !important;
      margin-left: 0 !important;
    }

    .contact::before {
      content: " | ";
      white-space: pre;
    }

    .contact > span {
      display: inline !important;
      margin-right: 0 !important;
    }

    .contact > span + span::before {
      content: " | ";
      white-space: pre;
    }

    a {
      color: inherit;
      box-shadow: none;
      text-decoration: none;
    }

    h1,
    h2,
    h3 {
      break-after: avoid;
      page-break-after: avoid;
    }

    section,
    li {
      break-inside: avoid;
      page-break-inside: avoid;
    }
  }
`

const jobs = [
  {
    company: "Agenda Hero, Inc.",
    location: "Boston, MA",
    role: "Founding Engineer",
    dates: "2023 – 2026",
    summary:
      "Seed-stage ($5.6M) AI-powered platform that reduces the cognitive load of managing busy schedules, used by 40,000+ people across families, schools, teams, clubs, and other organizations",
    bullets: [
      "One of three engineers, reporting directly to the CEO. Defined the full-stack architecture behind the platform’s customizable planner design and interactivity features: a composable system of UI building blocks that can be assembled into beautiful, interactive planners",
      "Built an AI feature that lets an LLM generate bespoke planner designs compatible with the planner architecture and UI framework, which authors can then customize by hand or refine with follow-up chat messages",
      "Owned product roadmap, engineering, and alignment with the go-to-market team while the CEO focused on fundraising. Advised CEO on strategy and product direction",
      "Reported product metrics to the CEO, explaining why they changed since the previous report and how they compared to expectations, so the company could gauge its progress and growth",
      "Found product-market fit by interviewing users and prospects, incorporating their feedback into the roadmap, and rapidly iterating on experimental features. Reached 200+ paying customers without a focus on monetization",
    ],
  },
  {
    company: "Kelly Labs LLC",
    location: "Boston, MA",
    role: "Fractional Engineer",
    dates: "2020 – 2023",
    summary: "Fractional engineering to help clients build v1 of new products",
    bullets: [
      "Brightcove Beacon: sole frontend engineer (React, JavaScript) for the Pages Module of a new platform that lets Brightcove’s media customers manage TV app experiences for their audiences. Took it from design to general availability in about 9 months, on schedule and using about 60% of the budget Brightcove’s finance department allocated. Launched with paying customers, and continued building features after launch",
      "Agenda Hero: fractional full-stack engineer building features to help find product-market fit, then joined the team full time",
    ],
  },
  {
    company: "Blogist LLC",
    location: "Boston, MA",
    role: "Cofounder, President of Operations",
    dates: "2019 – 2022",
    summary:
      "Bootstrapped talent management company, with an in-house platform used by its talent managers and its roster of social media influencers",
    bullets: [
      "Pivoted from a brand-facing product to an influencer-facing one after finding less friction in adoption and stronger founder-market fit. Repurposed the platform in a few weeks and found traction",
      "Grew to $3M in gross billings in the final year without outside funding",
      "Solo engineer responsible for the product roadmap and platform development",
      "Responsible for platform, finance, legal, and admin functions, including a finance team of in-house and external contributors who reported to me",
    ],
  },
  {
    company: "Brightcove, Inc.",
    location: "Boston, MA",
    role: "Senior → Staff Software Engineer",
    dates: "2015 – 2019",
    bullets: [
      "Audience: one of two engineers who built the Audience module from scratch, going from small experiments to general availability in about 3 months for its debut at Brightcove’s Play conference. Audience ties video viewing data to contacts in customers’ marketing automation platforms, enabling more holistic engagement strategies. Joined sales and marketing at Oracle’s Modern Marketing Experience to show customers and prospects how it fit their use cases and integrated with their systems. (AWS, Node.JS, MongoDB, Postgres, Redis, Angular)",
      "In-Page Experiences: Product Owner. Defined the architecture and worked closely with design and product management to deliver an exceptional user experience. Led a small team (a junior engineer and fractional QA) that shipped on time over a few quarters despite an aggressive scope. Promoted from Senior to Staff Engineer after launch. (AWS, Node.JS, MongoDB, React, Redux)",
      "Live: joined the Live UI team to help it reach general availability on a full rebuild of the product, with new architecture and new capabilities. Coordinated across backend, product management, and design, and became Product Owner when the previous one left the company. (React, Redux, TypeScript)",
      "Ooyala acquisition: tapped by management to join the acquisition committee, responsible for defining the plan to consolidate Ooyala’s content management platform into Brightcove’s, to be executed as soon as the acquisition closed. The plan covered placing Ooyala engineers into Brightcove teams and consolidating features",
      "Frontend guild: founding member of a roughly 30-person guild of frontend engineers, designers, and product managers that defined shared best practices, tools, and libraries, speeding up feature development and making it easier to move engineers between teams. Owned “studio components”, the guild’s flagship React component library that let teams rapidly build UIs consistent with Brightcove’s product design. Mentored junior engineers and was the go-to engineer for thinking through implementations",
    ],
  },
  {
    company: "AppliedQ",
    location: "Boston, MA",
    role: "Cofounder, Engineer",
    dates: "2013 – 2015",
    summary:
      "Startup converging broadcast TV and IP networks to deliver and synchronize content and advertising across both",
    bullets: [
      "Built a platform that accepted playback beacons from OTT video ads, mapped the associated IP address to an advertising pixel, and retargeted that household-level profile with the same campaign across the web. Partnered with DataXu for the pixel mapping",
      "Secured an exclusive two-way partnership with Arris, a broadcast hardware and infrastructure provider that was upgrading to IP-based delivery of broadcast media",
      "Ran a six-figure pilot with Sapient for a single brand’s campaign, which outperformed the agency’s control campaigns for the same brand on other networks",
      "Wound down in 2015 after an unsuccessful seed raise",
    ],
  },
  {
    company: "RocketInsights",
    location: "Boston, MA",
    role: "Contractor Engineer",
    dates: "2013 – 2015",
    summary:
      "Agency that builds the first GA version of new products. Worked concurrently with AppliedQ",
    bullets: [
      "Full-stack engineer on a two-person team that built v1 of Brightcove Gallery over 9 months. Helped define parts of the architecture and built the entire WYSIWYG authoring environment that lets customers create hosted video portal sites without technical skills. (AWS, Node.JS, MongoDB, Backbone)",
      "Gallery became Brightcove’s flagship product for its digital marketing business unit. Its success contributed to the decision to build In-Page Experiences, which I was later selected to lead",
    ],
  },
]

const degrees = [
  {
    school: "Rochester Institute of Technology",
    year: "2013",
    degree: "Master of Science: Information Technology",
    details: [
      "Focus on web and database technologies, including database performance and tuning. Project: web-based knowledge discovery tool to explore academic performance datasets",
      "Graduate assistant for three graduate-level courses: database performance and tuning, database administration, and cyber security. Wrote course material, built the machine images the courses ran on in classroom labs, and graded assignments and tests",
    ],
  },
  {
    school: "Rochester Institute of Technology",
    year: "2010",
    degree: "Bachelor of Science: Information Technology",
    details: [
      "Concentration in web and database technologies. Minor in Business",
    ],
  },
]

const row = {
  display: "flex",
  justifyContent: "space-between",
  flexWrap: "wrap",
  alignItems: "baseline",
}

const IconLink = ({ children }) => (
  <span style={{ marginRight: rhythm(1 / 2), display: "flex" }}>
    {children}
  </span>
)

class Resume extends React.Component {
  render() {
    const { data, location } = this.props
    const { social } = data.site.siteMetadata

    return (
      <Layout location={location} title="Back to Home">
        <PrintStyles />
        <SEO title="Resume" />
        <h1>David Kelly</h1>
        <div style={{ marginBottom: rhythm(1) }}>
          <span>Boston, MA</span>
          <span
            className="contact"
            style={{
              display: "inline-flex",
              alignItems: "center",
              verticalAlign: "middle",
              fontSize: rhythm(1),
              marginLeft: rhythm(1 / 2),
            }}
          >
            <IconLink>
              <ObfuscatedEmail Icon={FaEnvelope} />
            </IconLink>
            <IconLink>
              <ExternalLink
                to={`https://linkedin.com/in/${social.linkedin}`}
                title="LinkedIn"
              >
                <span className="screen-only">
                  <FaLinkedin />
                </span>
                <span className="print-only">
                  linkedin.com/in/{social.linkedin}
                </span>
              </ExternalLink>
            </IconLink>
            <IconLink>
              <ExternalLink
                to={`https://github.com/${social.github}`}
                title="GitHub"
              >
                <span className="screen-only">
                  <FaGithub />
                </span>
                <span className="print-only">github.com/{social.github}</span>
              </ExternalLink>
            </IconLink>
          </span>
          <span className="no-print">
            {" "}
            | <a href="/kelly-resume.pdf">Download PDF</a>
          </span>
        </div>

        <p>
          <strong>
            Founding engineer and product leader helping seed-stage startups go
            from idea to product-market fit.
          </strong>{" "}
          I work across product strategy, technical architecture, and hands-on
          engineering to validate opportunities, define roadmaps, and build and
          launch v1 products. Most recently, I was Agenda Hero’s founding
          engineer (200+ paying customers, 40,000+ users). Before that, I
          cofounded a bootstrapped company that reached $3M in gross billings.
        </p>

        <h2>Experience</h2>
        {jobs.map(job => (
          <section key={job.company + job.dates}>
            <div style={row}>
              <h3 style={{ marginBottom: 0 }}>
                {job.company}{" "}
                <em style={{ fontWeight: "normal" }}>{job.location}</em>
              </h3>
              <span>
                {job.role} / {job.dates}
              </span>
            </div>
            {job.summary && (
              <p style={{ marginBottom: 0 }}>
                <em>{job.summary}</em>
              </p>
            )}
            <ul>
              {job.bullets.map(b => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            {job.note && (
              <p>
                <em>{job.note}</em>
              </p>
            )}
          </section>
        ))}

        <h2>Education</h2>
        {degrees.map(d => (
          <section key={d.year}>
            <div style={row}>
              <h3 style={{ marginBottom: 0 }}>{d.school}</h3>
              <em>{d.year}</em>
            </div>
            <em>{d.degree}</em>
            {d.details.map(line => (
              <p key={line} style={{ marginBottom: 0 }}>
                {line}
              </p>
            ))}
          </section>
        ))}

        <p className="no-print" style={{ marginTop: "2rem" }}>
          <Link to="/">Go Back</Link>
        </p>
      </Layout>
    )
  }
}

export default Resume

export const pageQuery = graphql`
  query {
    site {
      siteMetadata {
        social {
          github
          linkedin
        }
      }
    }
  }
`
