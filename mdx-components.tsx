import type { MDXComponents } from 'mdx/types';
import { Callout } from './src/components/Callout';
import { CodeBlock } from './src/components/CodeBlock';

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    Callout,
    CodeBlock,
    ...components,
  };
}
