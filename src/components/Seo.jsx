import { Helmet } from 'react-helmet-async'

export default function Seo({ title, description, path = '' }) {
  const url = `https://nexgenbeveragesolutions.com${path}`

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
    </Helmet>
  )
}
