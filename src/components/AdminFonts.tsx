import { Helmet } from 'react-helmet'

/** Fonts and page title for the staff pages and the coming-soon gate. */
export default function AdminFonts() {
  return (
    <Helmet>
      <title>American Cheez | Staff</title>
      <meta name="robots" content="noindex, nofollow" />
      <link
        href="https://fonts.googleapis.com/css2?family=Righteous&family=Fredoka+One&family=Fredoka:wght@400;500;700&family=Space+Mono:wght@400;700&display=swap"
        rel="stylesheet"
      />
    </Helmet>
  )
}
