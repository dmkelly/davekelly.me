import React from "react"
import { graphql, Link } from "gatsby"
import Layout from "../components/layouts/center"
import Seo from "../components/seo"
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
    .site-background,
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
      font-weight: normal;
    }

    /* Tighten the space between the name and the contact line */
    h1 {
      margin-top: 0;
      margin-bottom: 0.25rem;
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
    location: "Remote",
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
    location: "Remote",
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
    location: "Remote",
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
    summary:
      "Enterprise video platform for publishing, managing, and monetizing video content across digital channels.",
    bullets: [
      {
        label: "Audience:",
        text:
          "One of two engineers who built the Audience module from initial experiments to general availability in approximately three months, in time for its debut at Brightcove’s Play conference. Connected video viewing data with contacts in customers’ marketing automation platforms, enabling more holistic audience engagement. Represented the product alongside sales and marketing at Oracle’s Modern Marketing Experience, demonstrating customer use cases and integrations.",
      },
      {
        label: "In-Page Experiences:",
        text:
          "Product Owner responsible for architecture and delivery of a new product experience. Partnered with design and product management to define the user experience and led a small team of a junior engineer and fractional QA to deliver an ambitious scope on schedule over several quarters. Promoted from Senior to Staff Software Engineer following launch.",
      },
      {
        label: "Live:",
        text:
          "Joined the Live UI team during a full product rebuild, helping bring the redesigned platform and its new capabilities to general availability. Coordinated across engineering, product management, and design, and assumed Product Owner responsibilities when the previous owner left.",
      },
      {
        label: "Ooyala acquisition:",
        text:
          "Selected by management to join the acquisition planning committee, defining the strategy for consolidating Ooyala’s content management platform into Brightcove’s following the acquisition. Developed plans for engineering team integration and feature consolidation.",
      },
      {
        label: "Frontend guild:",
        text:
          "Founding member of a 30-person cross-functional guild that established shared frontend practices, tools, and libraries to accelerate development and facilitate movement between teams. Owned Studio Components, the guild’s flagship React component library, enabling rapid development of UIs consistent with Brightcove’s product design. Mentored junior engineers and advised teams on implementation approaches.",
      },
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
      "Designed and built a platform that connected OTT ad-viewing events to household-level advertising profiles, enabling campaigns to retarget viewers across the web. Integrated with a data management platform (DMP) for IP-to-household matching.",
      "Secured an exclusive technology integration partnership with a broadcast infrastructure provider, extending the platform’s capabilities into existing broadcast delivery systems.",
      "Played a key role in delivering a six-figure pilot with an ad agency for a major brand. The campaign outperformed the brand’s control campaigns on other networks.",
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
      "Full-stack engineer on a two-person team that built the first version of Brightcove Gallery over nine months. Helped define the application architecture and independently built the WYSIWYG authoring environment, enabling customers to create and manage hosted video portals without technical expertise.",
      "Gallery became the flagship product of Brightcove’s digital marketing business unit. Its success helped drive the decision to develop In-Page Experiences, which I was later selected to lead.",
    ],
  },
]

const degrees = [
  {
    school: "Rochester Institute of Technology",
    year: "2013",
    degree: "Master of Science: Information Technology",
    details: [
      {
        label: "Focus:",
        text:
          "Web and database technologies, with an emphasis on database performance and tuning.",
      },
      {
        label: "Project:",
        text:
          "Web-based knowledge discovery tool for exploring academic performance datasets.",
      },
      {
        label: "Graduate Assistant:",
        text:
          "Supported three graduate-level courses: Database Performance and Tuning, Database Administration, and Cyber Security. Developed course materials and classroom lab environments, and graded assignments and exams.",
      },
    ],
  },
  {
    school: "Rochester Institute of Technology",
    year: "2010",
    degree: "Bachelor of Science: Information Technology",
    details: [
      { label: "Minor:", text: "Business" },
      { label: "Concentration:", text: "Web and database technologies" },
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
        <Seo title="Resume" />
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
          engineering to validate opportunities, define roadmaps, and
          build/launch v1 products. I was the founding engineer at Agenda Hero
          (200+ paying customers, 40,000+ users). Previously, I cofounded a
          bootstrapped company that reached $3M in gross billings.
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
            {d.details.map(line =>
              typeof line === "string" ? (
                <p key={line} style={{ marginBottom: 0 }}>
                  {line}
                </p>
              ) : (
                <p key={line.label} style={{ marginBottom: 0 }}>
                  <strong>{line.label}</strong> {line.text}
                </p>
              )
            )}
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
