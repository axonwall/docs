import type { MDXComponents } from 'mdx/types';
import { Callout } from './src/components/Callout';
import { CodeBlock } from './src/components/CodeBlock';
import {
  TierComparisonCharts,
  HomelabPacketFlowSvg,
  MidrangeArchitectureSvg,
  DatacenterHaArchitectureSvg,
} from './src/components/DeploymentCharts';

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    Callout,
    CodeBlock,
    TierComparisonCharts,
    HomelabPacketFlowSvg,
    MidrangeArchitectureSvg,
    DatacenterHaArchitectureSvg,
    ...components,
  };
}
