import React from "react"
import { graphql, Link } from "gatsby"
import Layout from "../components/layouts/center"
import Seo from "../components/seo"

class NotFoundPage extends React.Component {
  render() {
    const { data, location } = this.props
    const siteTitle = data.site.siteMetadata.title

    return (
      <Layout location={location} title={siteTitle}>
        <Seo title="Page Not Found" />
        <h1>Not Found</h1>
        <p>This page doesn&#39;t exist...</p>
        <p>
          <Link to="/">Go Back</Link>
        </p>
      </Layout>
    )
  }
}

export default NotFoundPage

export const pageQuery = graphql`
  query {
    site {
      siteMetadata {
        title
      }
    }
  }
`
