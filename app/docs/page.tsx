import Link from "next/link";

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Header */}
        <div>
          <Link href="/get-key" className="text-sm font-medium text-green-600 hover:text-green-700 mb-4 inline-block">
            &larr; Back to API Keys
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Proofmarks API Reference</h1>
          <p className="mt-2 text-lg text-gray-600">
            Programmatically verify and anchor document hashes on the Hedera public ledger.
          </p>
        </div>

        {/* Auth Section */}
        <section className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Authentication</h2>
          <p className="text-gray-600 mb-4">
            All API requests must include your API key in the <code className="bg-gray-100 px-1.5 py-0.5 rounded text-sm">x-api-key</code> header.
          </p>
          <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
            <code>x-api-key: pm_your_api_key_here</code>
          </pre>
        </section>

        {/* Verify Endpoint */}
        <section className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2.5 py-0.5 rounded">POST</span>
            <h2 className="text-xl font-semibold text-gray-900">/api/agent/verify</h2>
          </div>
          <p className="text-gray-600 mb-4">
            Checks if a SHA-256 hash exists on the ledger. This endpoint is free and does not count against your anchor quota.
          </p>
          
          <h3 className="font-medium text-gray-900 mb-2">Request Body</h3>
          <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm mb-4">
            <code>{`{
  "hash": "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
}`}</code>
          </pre>

          <h3 className="font-medium text-gray-900 mb-2">Response (200 OK)</h3>
          <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
            <code>{`{
  "valid": true,
  "timestamp": "1779885312.309060143",
  "sequenceNumber": 1,
  "certificateId": "0.0.10496228@1"
}`}</code>
          </pre>
        </section>

        {/* Anchor Endpoint */}
        <section className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-green-100 text-green-800 text-xs font-bold px-2.5 py-0.5 rounded">POST</span>
            <h2 className="text-xl font-semibold text-gray-900">/api/agent/anchor</h2>
          </div>
          <p className="text-gray-600 mb-4">
            Anchors a new hash to the ledger. By default, if the hash already exists, it returns the existing certificate without creating a duplicate. This endpoint counts against your anchor quota.
          </p>
          
          <h3 className="font-medium text-gray-900 mb-2">Request Body</h3>
          <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm mb-4">
            <code>{`{
  "hash": "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
  "force": false
}`}</code>
          </pre>
          <p className="text-sm text-gray-500 mb-4">
            Set <code className="bg-gray-100 px-1.5 py-0.5 rounded">force: true</code> to anchor the hash again even if it already exists (creates a new sequence number).
          </p>

          <h3 className="font-medium text-gray-900 mb-2">Response (201 Created)</h3>
          <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
            <code>{`{
  "success": true,
  "duplicate": false,
  "sequenceNumber": 46,
  "consensusTimestamp": "1791991284.346305104",
  "certificateId": "0.0.10496228@46"
}`}</code>
          </pre>
        </section>

        {/* Rate Limits */}
        <section className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Rate Limits</h2>
          <ul className="list-disc pl-5 space-y-2 text-gray-600">
            <li><strong>Verify:</strong> 100 requests per minute per API key.</li>
            <li><strong>Anchor:</strong> 10 requests per minute per API key.</li>
            <li><strong>Free Tier Quota:</strong> 1,000 verifies and 5 anchors per month.</li>
          </ul>
        </section>

      </div>
    </div>
  );
}
