import React from "react"
import { graphql, Link } from "gatsby"
import Layout from "../components/layouts/center"
import SEO from "../components/seo"
import ExternalLink from "../components/externalLink"

const jobs = [
  {
    company: "Blogist LLC",
    location: "Boston, MA",
    role: "Cofounder",
    dates: "2017 – Present",
    bullets: [
      "Work with influencer marketing expert to identify and productize industry needs",
      "Regularly meet with customers and prospects to obtain feedback and drive product roadmap",
      "Solo engineer behind platform to enable brands to discover and build relationships with social media influencers (Node.JS, Elasticsearch, Postgres, React, Redux)",
    ],
  },
  {
    company: "Brightcove, Inc.",
    location: "Boston, MA",
    role: "Staff Software Engineer",
    dates: "2015 – 2019",
    bullets: [
      "Developed Audience product as part of a two-person team, from idea to beyond launch. Audience allows customers to gain insight into video viewing behavior at viewer level and leverage view data in marketing automation workflows. (AWS, Node.JS, MongoDB, Postgres, Redis, Angular)",
      "Technical lead of Gallery In-Page Experiences product from initial prototype through general availability. In-Page Experiences enables customers to publish in-page interactive content alongside videos on an existing web property. (AWS, Node.JS, MongoDB, React, Redux)",
      "Instrumental part of the Live team’s success in achieving general availability milestone. Seamlessly transitioned to Product Owner role (React, Redux, TypeScript)",
    ],
    note:
      "Promoted from Senior to Staff Engineer following general availability release of In-Page Experiences",
  },
  {
    company: "RocketInsights",
    location: "Boston, MA",
    role: "Contractor Engineer",
    dates: "2013 – 2015",
    bullets: [
      "Member of two person team responsible for delivering the initial V1 implementation of Brightcove Gallery product. Gallery enables customers to create hosted video portal sites via a non-technical, web-based WYSIWYG authoring environment. (AWS, Node.JS, MongoDB, Backbone)",
    ],
  },
  {
    company: "AppliedQ",
    location: "Boston, MA",
    role: "Cofounder Engineer",
    dates: "2013 – 2015",
    bullets: [
      "Built a system that enables cross-device ad retargeting for IP-based video content",
    ],
  },
]

const degrees = [
  {
    school: "Rochester Institute of Technology",
    year: "2013",
    degree: "Master of Science: Information Technology",
    stats: "GPA: 3.7",
    details: [
      "Focus on application of web and database technologies, database performance/tuning",
      "Project: Web-based knowledge discovery tool to explore academic performance datasets",
    ],
  },
  {
    school: "Rochester Institute of Technology",
    year: "2010",
    degree: "Bachelor of Science: Information Technology",
    stats: "GPA: 3.9 | PFOS: 4.0",
    details: [],
  },
]

const row = {
  display: "flex",
  justifyContent: "space-between",
  flexWrap: "wrap",
  alignItems: "baseline",
}

class Resume extends React.Component {
  render() {
    const { data, location } = this.props
    const siteTitle = data.site.siteMetadata.title

    return (
      <Layout location={location} title={siteTitle}>
        <SEO title="Resume" />
        <h1>David Kelly</h1>
        <p>
          Boston, MA |{" "}
          <ExternalLink to="https://github.com/dmkelly">
            github:dmkelly
          </ExternalLink>{" "}
          | <a href="/kelly-resume.pdf">Download PDF</a>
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
            <div style={row}>
              <em>{d.degree}</em>
              <span>{d.stats}</span>
            </div>
            {d.details.map(line => (
              <p key={line} style={{ marginBottom: 0 }}>
                {line}
              </p>
            ))}
          </section>
        ))}

        <p style={{ marginTop: "2rem" }}>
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
        title
      }
    }
  }
`
