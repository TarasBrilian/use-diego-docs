import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  // By default, Docusaurus generates a sidebar from the docs folder structure
  tutorialSidebar: [
    'introduction',
    {
      type: 'category',
      label: 'Architecture',
      items: [
        'architecture/system-overview',
        'architecture/smart-contracts',
        'architecture/cre-workflow',
        'architecture/automation',
        'architecture/ccip-flow',
        'architecture/trust-model',
      ],
    },
    {
      type: 'category',
      label: 'Flows',
      items: [
        'flows/deposit-flow',
        'flows/rebalance-flow',
        'flows/withdrawal-flow',
      ],
    },
    {
      type: 'category',
      label: 'Contracts',
      items: [
        'contracts/vault-manager',
        'contracts/ccip-receiver',
        'contracts/addresses',
      ],
    },
    {
      type: 'category',
      label: 'Security',
      items: [
        'security/emergency-mechanism',
      ],
    },
  ],
};

export default sidebars;
