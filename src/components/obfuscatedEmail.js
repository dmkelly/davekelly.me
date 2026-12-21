import React, { useEffect, useState } from "react"

// The address is kept in pieces and only assembled in the browser after the
// page hydrates, so it never appears in the static HTML that crawlers fetch.
// Without JavaScript, visitors still see a human-readable "name at domain".
const user = "dmk3534"
const domain = ["gmail", "com"]

export default function ObfuscatedEmail({ Icon }) {
  const [address, setAddress] = useState(null)

  useEffect(() => {
    setAddress(`${user}@${domain.join(".")}`)
  }, [])

  if (!address) {
    const readable = `${user} [at] ${domain.join(" [dot] ")}`
    return Icon ? (
      <>
        <span title={readable}>
          <Icon />
        </span>
        <noscript>{readable}</noscript>
      </>
    ) : (
      <span>{readable}</span>
    )
  }

  if (!Icon) {
    return <a href={`mailto:${address}`}>{address}</a>
  }

  // Icon on screen; the readable address when printed (see PrintStyles)
  return (
    <a href={`mailto:${address}`} title={address}>
      <span className="screen-only">
        <Icon />
      </span>
      <span className="print-only">{address}</span>
    </a>
  )
}
