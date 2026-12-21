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
      "Seed-stage ($5.6M) AI-powered platform that reduces the cognitive load of managing busy schedules, serving 40,000+ people across families, schools, teams, clubs, and other organizations.",
    bullets: [
      "One of three engineers, reporting directly to the CEO. Defined the platform’s full-stack architecture, including a composable system of UI building blocks powering customizable, interactive planner experiences.",
      "Built an AI-powered design feature that uses LLMs to generate bespoke planner experiences within the platform’s existing architecture, allowing authors to customize designs manually or refine them through follow-up conversations.",
      "Collaborated with the CEO on product strategy, translating customer feedback and business priorities into the product roadmap. Worked closely with the go-to-market team to align product development with messaging.",
      "Stepped into broader product and engineering leadership responsibilities during the CEO’s focus on fundraising, temporarily owning product strategy, roadmap, and engineering execution.",
    ],
  },
  {
    company: "Kelly Labs LLC",
    location: "Boston, MA",
    role: "Fractional Engineer",
    dates: "2020 – 2023",
    summary:
      "Fractional product engineering for companies building and launching new products.",
    bullets: [
      {
        label: "Brightcove Beacon:",
        text:
          "Sole frontend engineer for the Pages Module of a new platform enabling media companies to manage TV app experiences. Owned frontend architecture and technical decisions, collaborating directly with product and design to translate concepts into implementation and coordinating with backend engineers. Took the module from design through general availability in approximately nine months, delivering on schedule within approximately 60% of the allocated budget. Launched with paying customers and continued developing features post-launch.",
      },
      {
        label: "Agenda Hero:",
        text:
          "Joined as a fractional full-stack engineer, working directly with the CEO to build and iterate on product features. Provided feedback on business and product direction before joining the company full time as founding engineer.",
      },
    ],
  },
  {
    company: "Blogist LLC",
    location: "Boston, MA",
    role: "Cofounder, President of Operations",
    dates: "2019 – 2022",
    summary:
      "Bootstrapped influencer management company with an internally developed platform supporting talent managers and their roster of creators.",
    bullets: [
      "Pivoted the business from a brand-facing product to an influencer management company, repurposing the existing platform in a matter of weeks to become the internal operating system for the business. The new model demonstrated stronger adoption potential and founder-market fit.",
      "Grew the business to $3M in annual gross billings in its final year, without outside funding.",
      "Sole engineer, independently building and maintaining the platform while owning its product roadmap and technical direction.",
      "Led business operations across finance, legal, administration, and technology, including management of an internal and external finance team.",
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
              {job.bullets.map(b =>
                typeof b === "string" ? (
                  <li key={b}>{b}</li>
                ) : (
                  <li key={b.label}>
                    <strong>{b.label}</strong> {b.text}
                  </li>
                )
              )}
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
