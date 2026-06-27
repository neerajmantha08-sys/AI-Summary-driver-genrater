import { useMemo, useState } from 'react';
import {
  BarChart3,
  Bot,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Clock3,
  Database,
  FileText,
  Gauge,
  LayoutDashboard,
  Loader2,
  MessageSquareText,
  Printer,
  Route,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
  UserCheck,
  X,
} from 'lucide-react';
import './App.css';

const initialReports = [
  {
    report_id: 'RPT-001',
    driver_name: 'John Doe',
    supervisor_name: 'Sarah Jenkins',
    trip_details:
      'Left yard at 0800. Heavy traffic on highway 4. Had a slight engine overheating issue near milestone 45. Delay of 45 mins. Delivered cargo successfully.',
    ai_summary:
      '• Departure: 0800 hrs.\n• Transit Issue: 45-minute delay due to engine overheating near Milestone 45.\n• Status: Delivery successfully completed.\n• Recommendation: Schedule immediate vehicle maintenance check.',
    date: '2026-06-27',
  },
];

const initialFeedback = [
  {
    feedback_id: 'FB-101',
    report_id: 'RPT-001',
    comments:
      'The AI captured the milestone delay perfectly and structured the timestamp accurately.',
    rating: 5,
  },
];

const supervisors = ['Sarah Jenkins', 'Amit Rao', 'Priya Menon', 'David Wilson'];

const navItems = [
  { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
  { id: 'submission', label: 'Driver Submission Form', icon: ClipboardList },
  { id: 'portal', label: 'Supervisor Portal', icon: FileText },
  { id: 'feedback', label: 'Feedback Management', icon: MessageSquareText },
];

function today() {
  return new Date().toISOString().slice(0, 10);
}

function createAiSummary(details) {
  const cleanDetails = details.trim();
  const lower = cleanDetails.toLowerCase();
  const issue = lower.includes('overheat')
    ? 'Vehicle overheating flag detected during route execution.'
    : lower.includes('delay')
      ? 'Delay risk identified from driver notes.'
      : 'No critical disruption explicitly reported.';
  const status = lower.includes('delivered') || lower.includes('success')
    ? 'Delivery successfully completed.'
    : 'Trip status requires supervisor confirmation.';

  return [
    `• Driver Notes Captured: ${cleanDetails}`,
    `• Operational Issue: ${issue}`,
    `• Status: ${status}`,
    '• Recommendation: Review route timing, validate fuel/vehicle observations, and schedule maintenance if anomalies are repeated.',
  ].join('\n');
}

function App() {
  const [activePage, setActivePage] = useState('overview');
  const [reports, setReports] = useState(initialReports);
  const [feedback, setFeedback] = useState(initialFeedback);
  const [selectedReport, setSelectedReport] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [formData, setFormData] = useState({
    driver_name: '',
    supervisor_name: supervisors[0],
    date: today(),
    trip_details: '',
  });
  const [feedbackForm, setFeedbackForm] = useState({
    report_id: initialReports[0].report_id,
    rating: 5,
    comments: '',
  });

  const metrics = useMemo(() => {
    const averageRating =
      feedback.length === 0
        ? 0
        : feedback.reduce((sum, item) => sum + item.rating, 0) / feedback.length;
    const pendingFlags = reports.filter((report) =>
      /delay|overheat|issue|anomaly|maintenance/i.test(report.trip_details),
    ).length;

    return [
      {
        label: 'Total Reports Automated',
        value: reports.length.toString().padStart(2, '0'),
        icon: Bot,
        detail: 'AI-generated shift records',
      },
      {
        label: 'Manual Hours Saved',
        value: `${reports.length * 2.5}`,
        icon: Clock3,
        detail: 'Estimated admin effort reduced',
      },
      {
        label: 'Average Accuracy Rating',
        value: `${averageRating.toFixed(1)}/5`,
        icon: Gauge,
        detail: 'Supervisor quality feedback',
      },
      {
        label: 'Pending Issue Flags',
        value: pendingFlags.toString().padStart(2, '0'),
        icon: ShieldCheck,
        detail: 'Needs supervisor review',
      },
    ];
  }, [feedback, reports]);

  function updateForm(field, value) {
    setFormData((current) => ({ ...current, [field]: value }));
  }

  function handleGenerate(event) {
    event.preventDefault();
    if (!formData.driver_name.trim() || !formData.trip_details.trim()) return;

    setIsGenerating(true);
    window.setTimeout(() => {
      const report = {
        report_id: `RPT-${String(reports.length + 1).padStart(3, '0')}`,
        driver_name: formData.driver_name.trim(),
        supervisor_name: formData.supervisor_name,
        trip_details: formData.trip_details.trim(),
        ai_summary: createAiSummary(formData.trip_details),
        date: formData.date,
      };

      setReports((current) => [report, ...current]);
      setFeedbackForm((current) => ({ ...current, report_id: report.report_id }));
      setFormData({
        driver_name: '',
        supervisor_name: supervisors[0],
        date: today(),
        trip_details: '',
      });
      setIsGenerating(false);
      setActivePage('portal');
      setSelectedReport(report);
    }, 1500);
  }

  function handleFeedbackSubmit(event) {
    event.preventDefault();
    const entry = {
      feedback_id: `FB-${String(101 + feedback.length).padStart(3, '0')}`,
      report_id: feedbackForm.report_id,
      comments: feedbackForm.comments.trim(),
      rating: Number(feedbackForm.rating),
    };
    setFeedback((current) => [entry, ...current]);
    setFeedbackForm((current) => ({ ...current, rating: 5, comments: '' }));
  }

  return (
    <div className="app-shell">
      <aside className="sidebar" aria-label="Primary navigation">
        <div className="brand">
          <div className="brand-mark">
            <Truck aria-hidden="true" />
          </div>
          <div>
            <p>HK SHIPPING</p>
            <span>PRIVATE LIMITED</span>
          </div>
        </div>

        <nav className="nav-list">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                className={activePage === item.id ? 'nav-item active' : 'nav-item'}
                key={item.id}
                onClick={() => setActivePage(item.id)}
                type="button"
              >
                <Icon aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-status">
          <span className="pulse" aria-hidden="true" />
          Gemini Mock Online
        </div>
      </aside>

      <main className="main-panel">
        <header className="topbar">
          <div>
            <p className="eyebrow">AI Driver Daily Debrief Summary Generator</p>
            <h1>{navItems.find((item) => item.id === activePage)?.label}</h1>
          </div>
          <div className="date-pill">
            <CalendarDays aria-hidden="true" />
            {today()}
          </div>
        </header>

        {activePage === 'overview' && <Overview metrics={metrics} />}
        {activePage === 'submission' && (
          <SubmissionForm
            formData={formData}
            isGenerating={isGenerating}
            onGenerate={handleGenerate}
            onUpdate={updateForm}
          />
        )}
        {activePage === 'portal' && (
          <SupervisorPortal reports={reports} onOpenReport={setSelectedReport} />
        )}
        {activePage === 'feedback' && (
          <FeedbackManagement
            feedback={feedback}
            feedbackForm={feedbackForm}
            reports={reports}
            setFeedbackForm={setFeedbackForm}
            onSubmit={handleFeedbackSubmit}
          />
        )}
      </main>

      {selectedReport && (
        <ReportModal report={selectedReport} onClose={() => setSelectedReport(null)} />
      )}
    </div>
  );
}

function Overview({ metrics }) {
  return (
    <section className="page-stack">
      <div className="hero-banner">
        <div className="hero-copy">
          <p className="eyebrow">Enterprise logistics intelligence</p>
          <h2>HK SHIPPING PRIVATE LIMITED</h2>
          <p>
            AI Logistics Operations converts unstructured driver debrief notes into
            supervisor-ready daily reports with faster tracking and clearer action items.
          </p>
        </div>
        <div className="ops-graphic" aria-label="AI Logistics Operations graphic">
          <div className="route-card">
            <Route aria-hidden="true" />
            <span>AI route debrief</span>
          </div>
          <div className="node-grid" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="truck-line">
            <Truck aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="metrics-grid">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <article className="metric-card" key={metric.label}>
              <Icon aria-hidden="true" />
              <p>{metric.label}</p>
              <strong>{metric.value}</strong>
              <span>{metric.detail}</span>
            </article>
          );
        })}
      </div>

      <div className="feature-grid">
        <article className="feature-block">
          <Sparkles aria-hidden="true" />
          <h3>Automated Debriefs</h3>
          <p>
            Automated end-of-day report generation replacing messy WhatsApp texts/calls.
          </p>
        </article>
        <article className="feature-block">
          <Database aria-hidden="true" />
          <h3>Secure Report Store</h3>
          <p>Centralized, secure storage for easy supervisor tracking.</p>
        </article>
      </div>
    </section>
  );
}

function SubmissionForm({ formData, isGenerating, onGenerate, onUpdate }) {
  return (
    <section className="workspace-grid">
      <form className="panel form-panel" onSubmit={onGenerate}>
        <div className="section-heading">
          <div>
            <p className="eyebrow">Driver input interface</p>
            <h2>Generate Daily Debrief</h2>
          </div>
          <Bot aria-hidden="true" />
        </div>

        <div className="form-grid">
          <label>
            Driver Name
            <input
              onChange={(event) => onUpdate('driver_name', event.target.value)}
              placeholder="Enter driver name"
              required
              type="text"
              value={formData.driver_name}
            />
          </label>
          <label>
            Supervisor Name
            <select
              onChange={(event) => onUpdate('supervisor_name', event.target.value)}
              value={formData.supervisor_name}
            >
              {supervisors.map((supervisor) => (
                <option key={supervisor}>{supervisor}</option>
              ))}
            </select>
          </label>
          <label>
            Date Selection
            <input
              onChange={(event) => onUpdate('date', event.target.value)}
              type="date"
              value={formData.date}
            />
          </label>
          <label className="wide-field">
            Raw Trip Details
            <textarea
              onChange={(event) => onUpdate('trip_details', event.target.value)}
              placeholder="Enter raw notes on routes taken, fuel consumption, delayed delivery times, vehicle anomalies, or road challenges"
              required
              rows="8"
              value={formData.trip_details}
            />
          </label>
        </div>

        <button className="primary-action" disabled={isGenerating} type="submit">
          {isGenerating ? <Loader2 className="spin" aria-hidden="true" /> : <Sparkles aria-hidden="true" />}
          {isGenerating ? 'Generating AI Summary...' : 'Generate AI Summary Report'}
        </button>
      </form>

      <aside className="panel process-panel">
        <h2>Gemini AI Integration Mock</h2>
        <p>
          On submission, the handler ingests raw trip details, waits 1.5 seconds,
          generates a structured bulleted report, and inserts it into local report state.
        </p>
        <div className={isGenerating ? 'callout active' : 'callout'}>
          <CheckCircle2 aria-hidden="true" />
          <span>{isGenerating ? 'Processing live driver notes...' : 'Ready for next debrief'}</span>
        </div>
      </aside>
    </section>
  );
}

function SupervisorPortal({ reports, onOpenReport }) {
  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Report history and summary view</p>
          <h2>Generated Reports</h2>
        </div>
        <span className="count-badge">{reports.length} records</span>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Report ID</th>
              <th>Date</th>
              <th>Driver Name</th>
              <th>Supervisor Name</th>
              <th>Raw Inputs</th>
              <th>AI-Generated Summary</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((report) => (
              <tr key={report.report_id} onClick={() => onOpenReport(report)} tabIndex="0">
                <td>{report.report_id}</td>
                <td>{report.date}</td>
                <td>{report.driver_name}</td>
                <td>{report.supervisor_name}</td>
                <td>{truncate(report.trip_details, 88)}</td>
                <td>
                  {truncate(report.ai_summary, 110)}
                  <button
                    className="text-button"
                    onClick={(event) => {
                      event.stopPropagation();
                      onOpenReport(report);
                    }}
                    type="button"
                  >
                    View Full
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function FeedbackManagement({
  feedback,
  feedbackForm,
  reports,
  setFeedbackForm,
  onSubmit,
}) {
  const selectedReport = reports.find((report) => report.report_id === feedbackForm.report_id);

  return (
    <section className="workspace-grid">
      <form className="panel form-panel" onSubmit={onSubmit}>
        <div className="section-heading">
          <div>
            <p className="eyebrow">Supervisor evaluation</p>
            <h2>Rate System Output</h2>
          </div>
          <UserCheck aria-hidden="true" />
        </div>

        <label>
          Associated Report ID / Driver Name
          <select
            onChange={(event) =>
              setFeedbackForm((current) => ({ ...current, report_id: event.target.value }))
            }
            value={feedbackForm.report_id}
          >
            {reports.map((report) => (
              <option key={report.report_id} value={report.report_id}>
                {report.report_id} / {report.driver_name}
              </option>
            ))}
          </select>
        </label>

        <fieldset className="star-field">
          <legend>Output Quality Rating</legend>
          <div className="stars" role="radiogroup" aria-label="Output quality rating">
            {[1, 2, 3, 4, 5].map((rating) => (
              <button
                aria-label={`${rating} star rating`}
                className={Number(feedbackForm.rating) >= rating ? 'star active' : 'star'}
                key={rating}
                onClick={() => setFeedbackForm((current) => ({ ...current, rating }))}
                type="button"
              >
                <Star aria-hidden="true" />
              </button>
            ))}
          </div>
        </fieldset>

        <label>
          Comments / Adjustments
          <textarea
            onChange={(event) =>
              setFeedbackForm((current) => ({ ...current, comments: event.target.value }))
            }
            placeholder="Add supervisor comments or corrections"
            rows="6"
            value={feedbackForm.comments}
          />
        </label>

        <button className="primary-action" type="submit">
          <CheckCircle2 aria-hidden="true" />
          Submit System Evaluation
        </button>
      </form>

      <aside className="panel">
        <h2>Feedback History</h2>
        {selectedReport && (
          <p className="selected-reference">
            Active reference: {selectedReport.report_id} / {selectedReport.driver_name}
          </p>
        )}
        <div className="feedback-list">
          {feedback.map((entry) => (
            <article className="feedback-card" key={entry.feedback_id}>
              <div>
                <strong>{entry.feedback_id}</strong>
                <span>{entry.report_id}</span>
              </div>
              <p>{entry.comments || 'No written comments submitted.'}</p>
              <div className="mini-stars" aria-label={`${entry.rating} out of 5 stars`}>
                {'★'.repeat(entry.rating)}
              </div>
            </article>
          ))}
        </div>
      </aside>
    </section>
  );
}

function ReportModal({ report, onClose }) {
  return (
    <div className="modal-backdrop" role="presentation">
      <section className="modal" aria-modal="true" role="dialog" aria-labelledby="modal-title">
        <div className="modal-header">
          <div>
            <p className="eyebrow">{report.report_id}</p>
            <h2 id="modal-title">Gemini AI Generated Structured Report</h2>
          </div>
          <button className="icon-button" onClick={onClose} type="button" aria-label="Close report modal">
            <X aria-hidden="true" />
          </button>
        </div>
        <div className="comparison-grid">
          <article>
            <h3>Driver Original Raw Notes</h3>
            <p>{report.trip_details}</p>
          </article>
          <article>
            <h3>Polished AI Summary</h3>
            <pre>{report.ai_summary}</pre>
          </article>
        </div>
        <button className="secondary-action" type="button">
          <Printer aria-hidden="true" />
          Print / Export to PDF
        </button>
      </section>
    </div>
  );
}

function truncate(value, limit) {
  return value.length > limit ? `${value.slice(0, limit)}... ` : value;
}

export default App;
