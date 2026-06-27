import React, { useState } from 'react';
import { Search, Eye, Copy, X } from 'lucide-react';
import OutputCard from './OutputCard';
import RatingPanel from './RatingPanel';

function HistoryList({ reports, onReload, apiUrl }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedReport, setSelectedReport] = useState(null);

  const filteredReports = reports.filter(r => {
    const driverMatch = r.driverName?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                        r.route?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        r.vehicleNumber?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const status = r.inputData?.deliveryStatus || 'Completed';
    const statusMatch = statusFilter === 'ALL' || status.toUpperCase() === statusFilter.toUpperCase();
    return driverMatch && statusMatch;
  });

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Completed': return 'badge-success';
      case 'Partially Completed': return 'badge-warning';
      case 'Pending':
      case 'Pending / Delayed': return 'badge-danger';
      case 'Rescheduled': return 'badge-warning';
      default: return 'badge-success';
    }
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    alert('Report copied to clipboard!');
  };

  return (
    <div>
      <div className="search-bar-row">
        <div className="search-input-wrapper">
          <Search className="search-icon" />
          <input 
            type="text" 
            placeholder="Search by driver, route, or vehicle..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <select className="filter-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="ALL">All Statuses</option>
          <option value="Completed">Completed</option>
          <option value="Partially Completed">Partially Completed</option>
          <option value="Pending">Pending / Delayed</option>
          <option value="Rescheduled">Rescheduled</option>
        </select>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Driver</th>
              <th>Vehicle</th>
              <th>Route</th>
              <th>Status</th>
              <th>Response Time</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredReports.length === 0 ? (
              <tr><td colSpan="7" style={{ textAlign: 'center', padding: '30px' }}>No reports found.</td></tr>
            ) : (
              filteredReports.map((report) => (
                <tr key={report.id}>
                  <td>{report.tripDate}</td>
                  <td>{report.driverName}</td>
                  <td>{report.vehicleNumber}</td>
                  <td>{report.route}</td>
                  <td><span className={`badge ${getStatusBadgeClass(report.inputData?.deliveryStatus || 'Completed')}`}>{report.inputData?.deliveryStatus || 'Completed'}</span></td>
                  <td>{report.responseTime ? `${(report.responseTime / 1000).toFixed(2)}s` : 'N/A'}</td>
                  <td>
                    <button className="icon-btn" onClick={() => setSelectedReport(report)}><Eye size={16} /></button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {selectedReport && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0, 0, 0, 0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: '20px' }}>
          <div className="glass-card" style={{ width: '100%', maxWidth: '850px', maxHeight: '90vh', overflowY: 'auto', position: 'relative', backgroundColor: 'var(--bg-sidebar)', border: '1px solid var(--primary)' }}>
            <button onClick={() => setSelectedReport(null)} style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', color: 'var(--text-muted)' }}><X size={20} /></button>
            <h3 style={{ marginBottom: '16px' }}>Transit Archive Details</h3>
            <OutputCard result={selectedReport} onRegenerate={null} />
            <RatingPanel generationId={selectedReport.id} apiUrl={apiUrl} />
          </div>
        </div>
      )}
    </div>
  );
}

export default HistoryList;
