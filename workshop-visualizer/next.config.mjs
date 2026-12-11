/** @type {import('next').NextConfig} */
// NEXT_DIST_DIR lets a preview dev server build into its own folder without
// touching the production build in .next.
const nextConfig = {
  async redirects() {
    return [
      { source: '/part0/agents', destination: '/foundations/agents', permanent: false },
      { source: '/part3/:lesson(multi-tool|study-buddy-pro|rag-code|testing-agents)', destination: '/?topic=agents', permanent: false },
      { source: '/part4/:lesson(why-teams|team-shapes|assembly-line|writer-critic|boss-agent|parallel-agents|shared-memory)', destination: '/?topic=agents', permanent: false },
    ];
  },
  distDir: process.env.NEXT_DIST_DIR || '.next',
};

export default nextConfig;
