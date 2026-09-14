import type { MDXComponents } from 'mdx/types'

// Blog posts are styled by the `prose` classes on the article (see app/globals.css),
// so no element overrides are needed here. Add custom components for MDX posts below.
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
  }
}
