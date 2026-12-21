import React from "react"
import styled from "styled-components"
import { StaticImage } from "gatsby-plugin-image"

const Container = styled.div`
  position: relative;
  height: 100%;
  width: 100%;
  background-color: #040e18;
`

// Fixed full-viewport image behind the page content
const imageStyle = {
  position: `fixed`,
  top: 0,
  left: 0,
  width: `100%`,
  height: `100%`,
  zIndex: 0,
}

const Content = styled.div`
  position: relative;
  z-index: 1;
  height: 100%;
`

const BackgroundSection = ({ className, children }) => (
  <Container className={className}>
    <StaticImage
      className="site-background"
      src="../../../content/assets/background-alt.jpg"
      alt=""
      aria-hidden="true"
      layout="fullWidth"
      quality={90}
      placeholder="blurred"
      style={imageStyle}
      imgStyle={{ objectFit: `cover`, objectPosition: `center center` }}
    />
    <Content>{children}</Content>
  </Container>
)

export default BackgroundSection
