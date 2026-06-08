import {
  Activity,
  ArrowUpRight,
  Bot,
  BrainCircuit,
  CheckCircle2,
  DatabaseZap,
  FileSearch,
  LockKeyhole,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
  TriangleAlert,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import './App.css'

type CaseIntent = 'Billing' | 'Access' | 'Order Status' | 'Product Defect'
type Urgency = 'Low' | 'Medium' | 'High' | 'Critical'
type TrustStatus = 'Passed' | 'Needs Review'

type TriageCase = {
  id: string
  subject: string
  customer: string
  channel: 'Email' | 'Chat' | 'Portal' | 'Phone'
  intent: CaseIntent
  urgency: Urgency
  confidence: number
  sentiment: 'Calm' | 'Concerned' | 'Frustrated'
  protectedSignals: string[]
  dataCloudContext: string[]
  recommendation: string
  owner: string
  trustStatus: TrustStatus
}

const cases: TriageCase[] = [
  {
    id: 'AI-1042',
    subject: 'Customer cannot access purchased analytics workspace',
    customer: 'Luma Manufacturing',
    channel: 'Portal',
    intent: 'Access',
    urgency: 'High',
    confidence: 91,
    sentiment: 'Frustrated',
    protectedSignals: ['Account tier', 'Active entitlement', 'Recent login failure'],
    dataCloudContext: ['Platinum support plan', 'Workspace license active', '3 failed SSO attempts in 30 minutes'],
    recommendation:
      'Route to Identity Support, attach SSO troubleshooting macro, and ask the agent to verify permission set group assignment before resetting access.',
    owner: 'Identity Support',
    trustStatus: 'Passed',
  },
  {
    id: 'AI-1048',
    subject: 'Invoice total does not match contract renewal quote',
    customer: 'Northstar Logistics',
    channel: 'Email',
    intent: 'Billing',
    urgency: 'Medium',
    confidence: 84,
    sentiment: 'Concerned',
    protectedSignals: ['Contract renewal', 'Invoice delta', 'Open billing case'],
    dataCloudContext: ['Renewal closed 9 days ago', 'Invoice variance: 4.8%', 'Related case closed last quarter'],
    recommendation:
      'Route to Revenue Operations and suggest the invoice reconciliation playbook. Do not expose contract margin fields in the agent response.',
    owner: 'Revenue Operations',
    trustStatus: 'Passed',
  },
  {
    id: 'AI-1051',
    subject: 'Replacement shipment has no tracking update after escalation',
    customer: 'Avion Health',
    channel: 'Phone',
    intent: 'Order Status',
    urgency: 'Critical',
    confidence: 95,
    sentiment: 'Frustrated',
    protectedSignals: ['Healthcare account', 'Escalated replacement', 'SLA breach risk'],
    dataCloudContext: ['Replacement approved', 'Carrier handoff pending', 'SLA breach in 48 minutes'],
    recommendation:
      'Escalate to Service Operations, publish shipment-status event, and show the agent a concise customer-safe status update.',
    owner: 'Service Operations',
    trustStatus: 'Needs Review',
  },
  {
    id: 'AI-1057',
    subject: 'Device fails calibration after firmware update',
    customer: 'BrightPath Energy',
    channel: 'Chat',
    intent: 'Product Defect',
    urgency: 'High',
    confidence: 88,
    sentiment: 'Concerned',
    protectedSignals: ['Known issue candidate', 'Firmware version', 'Warranty active'],
    dataCloudContext: ['Firmware 5.2.1 installed', 'Warranty expires in 18 months', 'Similar cases increased 13% this week'],
    recommendation:
      'Route to Product Support, attach calibration knowledge article, and create defect review task if two more matching cases arrive.',
    owner: 'Product Support',
    trustStatus: 'Passed',
  },
]

const trustChecks = [
  {
    label: 'PII minimization',
    detail: 'Customer identifiers are summarized before recommendation generation.',
    status: 'Passed',
  },
  {
    label: 'Grounded response',
    detail: 'Recommendation uses entitlement, case history, and safe knowledge context.',
    status: 'Passed',
  },
  {
    label: 'Human handoff',
    detail: 'Critical or regulated scenarios require agent review before customer response.',
    status: 'Needs Review',
  },
]

const pipeline = [
  'Classify intent and urgency from case subject, channel, SLA risk, and entitlement.',
  'Retrieve account, entitlement, case history, and knowledge snippets from governed context.',
  'Apply Einstein Trust Layer style checks for sensitive data and unsupported claims.',
  'Generate an agent-facing recommendation with routing, macro, and next-best action.',
  'Record triage outcome and expose the decision in a Lightning Web Component.',
]

function App() {
  const [selectedId, setSelectedId] = useState(cases[0].id)
  const [activeStep, setActiveStep] = useState(1)
  const selectedCase = cases.find((item) => item.id === selectedId) ?? cases[0]

  const metrics = useMemo(() => {
    const avgConfidence = Math.round(cases.reduce((sum, item) => sum + item.confidence, 0) / cases.length)
    const reviewed = cases.filter((item) => item.trustStatus === 'Needs Review').length
    return [
      { label: 'Auto-resolution target', value: '63.9%', detail: 'Modeled from resume project outcome' },
      { label: 'Handling time reduction', value: '24.6%', detail: 'Guided triage and safe recommendations' },
      { label: 'Avg. confidence', value: `${avgConfidence}%`, detail: 'Deterministic demo scoring' },
      { label: 'Human reviews', value: reviewed.toString(), detail: 'Critical or regulated cases' },
    ]
  }, [])

  return (
    <main className="app-shell">
      <header className="hero-band">
        <nav className="topbar" aria-label="Project">
          <div className="brand-mark">
            <Bot size={22} aria-hidden="true" />
            <span>Agentforce Triage Studio</span>
          </div>
          <a className="repo-link" href="https://github.com/ParvezSK3" target="_blank" rel="noreferrer">
            GitHub profile <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </nav>

        <section className="hero-grid" aria-labelledby="page-title">
          <div>
            <p className="eyebrow">Salesforce AI project</p>
            <h1 id="page-title">AI-Driven Case Triage & Resolution System</h1>
            <p className="hero-text">
              A practical Agentforce-style support workflow for classifying case intent, retrieving governed CRM
              context, applying trust checks, and giving agents resolution-ready recommendations.
            </p>
            <div className="hero-actions">
              <a href="#demo" className="primary-action">
                View demo
              </a>
              <a href="#architecture" className="secondary-action">
                Architecture
              </a>
            </div>
          </div>

          <aside className="agent-card" aria-label="AI governance summary">
            <Sparkles size={28} aria-hidden="true" />
            <p className="card-label">Governed AI workflow</p>
            <strong>Agent assist, not autopilot</strong>
            <p>
              Recommendations are grounded in CRM context and routed through human review for critical cases.
            </p>
          </aside>
        </section>
      </header>

      <section className="metrics-row" aria-label="Project metrics">
        {metrics.map((metric) => (
          <article className="metric-tile" key={metric.label}>
            <span>{metric.label}</span>
            <strong>{metric.value}</strong>
            <p>{metric.detail}</p>
          </article>
        ))}
      </section>

      <section className="workspace" id="demo" aria-label="Triage demo workspace">
        <div className="section-heading">
          <p className="eyebrow">Working demo</p>
          <h2>Classify, ground, protect, recommend</h2>
        </div>

        <div className="console-grid">
          <aside className="case-list" aria-label="AI triage queue">
            <div className="panel-heading">
              <h3>AI triage queue</h3>
              <span>{cases.length} cases</span>
            </div>
            {cases.map((item) => (
              <button
                className={item.id === selectedId ? 'case-row selected' : 'case-row'}
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
              >
                <span className={`urgency ${item.urgency.toLowerCase()}`}>{item.urgency}</span>
                <strong>{item.subject}</strong>
                <small>
                  {item.customer} | {item.channel}
                </small>
              </button>
            ))}
          </aside>

          <section className="triage-panel" aria-label="Selected case recommendation">
            <div className="detail-header">
              <div>
                <p className="case-id">{selectedCase.id}</p>
                <h3>{selectedCase.subject}</h3>
              </div>
              <span className={`trust-pill ${selectedCase.trustStatus.toLowerCase().replaceAll(' ', '-')}`}>
                {selectedCase.trustStatus}
              </span>
            </div>

            <div className="classification-grid">
              <Info label="Intent" value={selectedCase.intent} />
              <Info label="Urgency" value={selectedCase.urgency} />
              <Info label="Sentiment" value={selectedCase.sentiment} />
              <Info label="Owner" value={selectedCase.owner} />
            </div>

            <article className="recommendation-card">
              <div className="panel-heading">
                <div>
                  <p className="card-label">Agent recommendation</p>
                  <h4>{selectedCase.recommendation}</h4>
                </div>
                <strong>{selectedCase.confidence}%</strong>
              </div>
              <div className="confidence-meter" aria-label={`Confidence ${selectedCase.confidence}%`}>
                <span style={{ width: `${selectedCase.confidence}%` }} />
              </div>
            </article>
          </section>

          <aside className="context-panel" aria-label="Governed context">
            <article>
              <div className="panel-heading">
                <h3>Data Cloud context</h3>
                <DatabaseZap size={18} aria-hidden="true" />
              </div>
              <ul>
                {selectedCase.dataCloudContext.map((signal) => (
                  <li key={signal}>{signal}</li>
                ))}
              </ul>
            </article>

            <article>
              <div className="panel-heading">
                <h3>Protected signals</h3>
                <LockKeyhole size={18} aria-hidden="true" />
              </div>
              <ul>
                {selectedCase.protectedSignals.map((signal) => (
                  <li key={signal}>{signal}</li>
                ))}
              </ul>
            </article>
          </aside>
        </div>
      </section>

      <section className="pipeline-band" aria-label="AI pipeline simulation">
        <div>
          <p className="eyebrow">Simulation</p>
          <h2>Trace the triage pipeline</h2>
        </div>
        <div className="stepper" role="group" aria-label="Pipeline step">
          {[1, 2, 3, 4, 5].map((step) => (
            <button
              key={step}
              className={activeStep === step ? 'active-step' : ''}
              type="button"
              onClick={() => setActiveStep(step)}
            >
              {step}
            </button>
          ))}
        </div>
        <article className="pipeline-card">
          <BrainCircuit size={24} aria-hidden="true" />
          <div>
            <strong>{pipeline[activeStep - 1]}</strong>
            <p>
              The public demo is deterministic and transparent so reviewers can understand the decision path without
              access to customer data or a live model provider.
            </p>
          </div>
        </article>
      </section>

      <section className="architecture" id="architecture" aria-label="Architecture and trust controls">
        <div className="section-heading">
          <p className="eyebrow">Architecture</p>
          <h2>Salesforce-ready design for governed AI support</h2>
        </div>

        <div className="architecture-grid">
          <article>
            <MessageSquareText size={24} aria-hidden="true" />
            <h3>Agentforce pattern</h3>
            <p>
              Apex prepares case context and a Lightning Web Component presents agent-safe recommendations inside the
              service workflow.
            </p>
          </article>
          <article>
            <FileSearch size={24} aria-hidden="true" />
            <h3>Grounded retrieval</h3>
            <p>
              Data Cloud context, entitlements, case history, and knowledge snippets are separated from generated
              output for reviewability.
            </p>
          </article>
          <article>
            <ShieldCheck size={24} aria-hidden="true" />
            <h3>Trust controls</h3>
            <p>
              Sensitive signals, unsupported claims, and critical-case handling are checked before an agent sends a
              customer-facing response.
            </p>
          </article>
        </div>

        <div className="trust-grid">
          {trustChecks.map((check) => (
            <article className={`trust-check ${check.status.toLowerCase().replaceAll(' ', '-')}`} key={check.label}>
              {check.status === 'Passed' ? (
                <CheckCircle2 size={20} aria-hidden="true" />
              ) : (
                <TriangleAlert size={20} aria-hidden="true" />
              )}
              <div>
                <strong>{check.label}</strong>
                <p>{check.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="footer-note">
        <Activity size={18} aria-hidden="true" />
        <span>Portfolio demo with realistic fixtures. No real customer data or model provider is used.</span>
      </footer>
    </main>
  )
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="info-box">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  )
}

export default App
