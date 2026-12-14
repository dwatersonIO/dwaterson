import { english, tech } from "@dw/shared/urls";
export function GET() {
  return new Response(`/english ${english}/ 301
/englishblog ${english}/ 301
/englishblog/tag/:tag ${english}/?tag=:tag 301
/englishblog/* ${english}/:splat 301
/techblog ${tech}/ 301
/techblog/tag/:tag ${tech}/?tag=:tag 301
/techblog/* ${tech}/:splat 301
/assets/* ${tech}/assets/:splat 301
/about / 301
/portfolio ${tech}/projects/ 301
`);
}
