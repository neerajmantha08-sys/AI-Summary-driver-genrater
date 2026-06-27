import React, { useState } from 'react';
import { AlertCircle, FileText } from 'lucide-react';
import InputForm from '../components/InputForm';
import OutputCard from '../components/OutputCard';
import RatingPanel from '../components/RatingPanel';
import TemplatePanel from '../components/TemplatePanel';
import LoadingSpinner from '../components/LoadingSpinner';
import { API_URL } from '../App';

function DebriefGenerator() {
  const [formData, setFormData] = useState({
    driverName: '',
    supervisorName: '',
    tripDate: new Date().toISOString().split('T')[0],
    vehicleNumber: '',
    route: '',
    deliveryStatus: 'Completed',
    tripIssues: '',
    delays: '',
    deliveryNotes: '',
    additionalComments: ''
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.driverName.trim()) newErrors.driverName = 'Driver Name is required.';
    if (!formData.supervisorName.trim()) newErrors.supervisorName = 'Supervisor Name is required.';
    if (!formData.tripDate) {
      newErrors.tripDate = 'Trip Date is required.';
    } else if (!/^\d{4}-\d{2}-\d{2}$/.test(formData.tripDate)) {
      newErrors.tripDate = 'Date must be in YYYY-MM-DD format.';
    }
    if (!formData.vehicleNumber.trim()) newErrors.vehicleNumber = 'Vehicle Number is required.';
    if (!formData.route.trim()) newErrors.route = 'Route details are required.';

    if (formData.tripIssues.length > 1000) newErrors.tripIssues = 'Trip Issues cannot exceed 1000 characters.';
    if (formData.delays.length > 1000) newErrors.delays = 'Delay details cannot exceed 1000 characters.';
    if (formData.deliveryNotes.length > 2000) newErrors.deliveryNotes = 'Delivery Notes cannot exceed 2000 characters.';
    if (formData.additionalComments && formData.additionalComments.length > 1000) newErrors.additionalComments = 'Additional comments cannot exceed 1000 characters.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSelectTemplate = (templateContent) => {
    setFormData({
      ...templateContent,
      tripDate: new Date().toISOString().split('T')[0]
    });
    setErrors({});
    setServerError('');
    setResult(null);
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setServerError('');
    if (!validateForm()) return;

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch(`${API_URL}/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.details ? data.details.join(', ') : data.message || data.error || 'Server responded with an error');
      }
      setResult(data);
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="generator-container">
      <div className="page-header">
        <h2>Debrief Summary Generator</h2>
        <p>Log driver schedules, anomalies, delay parameters, and generate structured operational summaries.</p>
      </div>

      {serverError && (
        <div className="glass-card" style={{ borderLeft: '4px solid var(--danger)', marginBottom: '24px', display: 'flex', gap: '16px', alignItems: 'center', backgroundColor: 'rgba(239, 68, 68, 0.08)' }}>
          <AlertCircle style={{ color: 'var(--danger)', flexShrink: 0 }} />
          <div>
            <h4 style={{ color: 'var(--text-main)', fontWeight: '600' }}>Generation Failed</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>{serverError}</p>
          </div>
        </div>
      )}

      <TemplatePanel onSelectTemplate={handleSelectTemplate} apiUrl={API_URL} />

      <div className="generator-workspace">
        <InputForm formData={formData} errors={errors} onChange={handleInputChange} onSubmit={handleSubmit} loading={loading} />
        <div className="glass-card" style={{ minHeight: '400px', display: 'flex', flexDirection: 'column' }}>
          {loading && <LoadingSpinner />}
          {!loading && !result && (
            <div className="empty-state" style={{ flexGrow: 1, border: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <FileText className="empty-state-icon" style={{ width: '64px', height: '64px', color: 'var(--text-dark)' }} />
              <h3>Debrief Awaiting Generation</h3>
              <p style={{ maxWidth: '300px', textAlign: 'center', color: 'var(--text-muted)' }}>Fill out the form on the left with the driver trip parameters and click 'Generate Summary Report'.</p>
            </div>
          )}
          {!loading && result && (
            <>
              <OutputCard result={result} onRegenerate={handleSubmit} />
              <RatingPanel generationId={result.id} apiUrl={API_URL} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default DebriefGenerator;
