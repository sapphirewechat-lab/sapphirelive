/**
 * 🛡️ LIVE STREAM MODERATION DASHBOARD
 * Real-time monitoring and control panel
 */

import React, { useState } from 'react';
import { 
  useStreamModeration,
  ModerationLog,
  StreamHealthMetrics,
  ViolationType 
} from '../../hooks/useContentModeration';
import { useColors } from '../../hooks/useColors';
import { ResponsiveHeading, ResponsiveBodyText, ResponsiveCaption } from '../typography/ResponsiveText';

interface ModerationDashboardProps {
  streamId: string;
  userId: string;
  onAction?: (action: string) => void;
}

export function ModerationDashboard({ streamId, userId, onAction }: ModerationDashboardProps) {
  const {
    config,
    violations,
    isMonitoring,
    healthMetrics,
    startMonitoring,
    stopMonitoring
  } = useStreamModeration(streamId, userId);

  const colors = useColors();
  const [selectedViolation, setSelectedViolation] = useState<ModerationLog | null>(null);

  return (
    <div className="w-full h-full flex flex-col gap-4 p-4 bg-[#0f0a1e]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <ResponsiveHeading level={3} gradient>
            🛡️ Content Moderation
          </ResponsiveHeading>
          <ResponsiveCaption muted>
            AI-powered protection system
          </ResponsiveCaption>
        </div>

        {/* Monitoring Toggle */}
        <button
          onClick={isMonitoring ? stopMonitoring : startMonitoring}
          className={`px-6 py-3 rounded-xl font-semibold transition-all ${
            isMonitoring
              ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white'
              : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
          }`}
        >
          {isMonitoring ? '🟢 Monitoring Active' : '🔴 Start Monitoring'}
        </button>
      </div>

      {/* Health Metrics */}
      <HealthMetricsPanel metrics={healthMetrics} />

      {/* Violation Types Chart */}
      <ViolationTypesChart violations={violations} />

      {/* Recent Violations */}
      <RecentViolationsList 
        violations={violations} 
        onSelectViolation={setSelectedViolation}
      />

      {/* Violation Details Modal */}
      {selectedViolation && (
        <ViolationDetailsModal
          violation={selectedViolation}
          onClose={() => setSelectedViolation(null)}
          onAction={onAction}
        />
      )}

      {/* Moderation Controls */}
      <ModerationControls config={config} />
    </div>
  );
}

/**
 * Health Metrics Panel
 */
function HealthMetricsPanel({ metrics }: { metrics: StreamHealthMetrics }) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy': return 'from-green-500 to-emerald-500';
      case 'warning': return 'from-yellow-500 to-orange-500';
      case 'critical': return 'from-orange-500 to-red-500';
      case 'banned': return 'from-red-600 to-red-800';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy': return '✅';
      case 'warning': return '⚠️';
      case 'critical': return '🚨';
      case 'banned': return '🚫';
      default: return '❓';
    }
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {/* Stream Score */}
      <div className="bg-[#1a1331] border border-purple-500/30 rounded-2xl p-4">
        <ResponsiveCaption muted>Stream Health Score</ResponsiveCaption>
        <ResponsiveHeading level={2} gradient={false} color="text-white" className="mt-2">
          {metrics.streamScore}
        </ResponsiveHeading>
        <div className="mt-2 h-2 bg-gray-800 rounded-full overflow-hidden">
          <div 
            className={`h-full bg-gradient-to-r ${getStatusColor(metrics.status)} transition-all duration-500`}
            style={{ width: `${metrics.streamScore}%` }}
          />
        </div>
      </div>

      {/* Status */}
      <div className="bg-[#1a1331] border border-purple-500/30 rounded-2xl p-4">
        <ResponsiveCaption muted>Current Status</ResponsiveCaption>
        <div className={`mt-2 px-4 py-2 rounded-lg bg-gradient-to-r ${getStatusColor(metrics.status)} inline-flex items-center gap-2`}>
          <span className="text-2xl">{getStatusIcon(metrics.status)}</span>
          <span className="font-bold text-white capitalize">{metrics.status}</span>
        </div>
      </div>

      {/* Total Violations */}
      <div className="bg-[#1a1331] border border-purple-500/30 rounded-2xl p-4">
        <ResponsiveCaption muted>Total Violations</ResponsiveCaption>
        <ResponsiveHeading level={2} gradient={false} color="text-red-400" className="mt-2">
          {metrics.totalViolations}
        </ResponsiveHeading>
        <ResponsiveCaption muted className="mt-1">
          {metrics.warningsIssued} warnings issued
        </ResponsiveCaption>
      </div>

      {/* Actions Taken */}
      <div className="bg-[#1a1331] border border-purple-500/30 rounded-2xl p-4">
        <ResponsiveCaption muted>Actions Taken</ResponsiveCaption>
        <ResponsiveHeading level={2} gradient={false} color="text-yellow-400" className="mt-2">
          {metrics.actionsPerformed}
        </ResponsiveHeading>
        <ResponsiveCaption muted className="mt-1">
          {metrics.lastViolation 
            ? `Last: ${formatTimeAgo(metrics.lastViolation)}`
            : 'No violations'}
        </ResponsiveCaption>
      </div>
    </div>
  );
}

/**
 * Violation Types Chart
 */
function ViolationTypesChart({ violations }: { violations: ModerationLog[] }) {
  const violationCounts: Record<string, number> = {};
  violations.forEach(log => {
    const type = log.violation.violationType || 'other';
    violationCounts[type] = (violationCounts[type] || 0) + 1;
  });

  const total = Object.values(violationCounts).reduce((a, b) => a + b, 0);

  const getViolationColor = (type: string) => {
    const colors: Record<string, string> = {
      nudity: 'from-red-600 to-red-800',
      sexual_content: 'from-pink-600 to-pink-800',
      violence: 'from-orange-600 to-orange-800',
      hate_speech: 'from-red-500 to-orange-500',
      profanity: 'from-yellow-600 to-yellow-800',
      harassment: 'from-purple-600 to-purple-800',
      spam: 'from-gray-600 to-gray-800',
      drugs: 'from-green-700 to-green-900',
      weapons: 'from-red-700 to-red-900',
      self_harm: 'from-red-800 to-red-950',
      minors_safety: 'from-red-900 to-red-950',
      terrorism: 'from-red-950 to-black'
    };
    return colors[type] || 'from-gray-600 to-gray-800';
  };

  const getViolationIcon = (type: string) => {
    const icons: Record<string, string> = {
      nudity: '🔞',
      sexual_content: '🚫',
      violence: '⚔️',
      hate_speech: '💬',
      profanity: '🤬',
      harassment: '👎',
      spam: '📧',
      drugs: '💊',
      weapons: '🔫',
      self_harm: '⚠️',
      minors_safety: '👶',
      terrorism: '🚨'
    };
    return icons[type] || '❓';
  };

  if (total === 0) {
    return (
      <div className="bg-[#1a1331] border border-purple-500/30 rounded-2xl p-6">
        <ResponsiveHeading level={4} gradient={false} color="text-white">
          📊 Violation Types
        </ResponsiveHeading>
        <div className="mt-8 text-center">
          <span className="text-6xl">✅</span>
          <ResponsiveBodyText muted className="mt-4">
            No violations detected yet. Stream is clean!
          </ResponsiveBodyText>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#1a1331] border border-purple-500/30 rounded-2xl p-6">
      <ResponsiveHeading level={4} gradient={false} color="text-white">
        📊 Violation Types
      </ResponsiveHeading>
      
      <div className="mt-6 space-y-4">
        {Object.entries(violationCounts)
          .sort(([, a], [, b]) => b - a)
          .map(([type, count]) => (
            <div key={type}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{getViolationIcon(type)}</span>
                  <ResponsiveBodyText className="capitalize">
                    {type.replace(/_/g, ' ')}
                  </ResponsiveBodyText>
                </div>
                <ResponsiveBodyText className="font-bold">
                  {count} ({Math.round((count / total) * 100)}%)
                </ResponsiveBodyText>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div 
                  className={`h-full bg-gradient-to-r ${getViolationColor(type)} transition-all duration-500`}
                  style={{ width: `${(count / total) * 100}%` }}
                />
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

/**
 * Recent Violations List
 */
function RecentViolationsList({ 
  violations, 
  onSelectViolation 
}: { 
  violations: ModerationLog[];
  onSelectViolation: (log: ModerationLog) => void;
}) {
  const recentViolations = violations.slice(-10).reverse();

  if (recentViolations.length === 0) {
    return null;
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'text-yellow-400 bg-yellow-500/20';
      case 'medium': return 'text-orange-400 bg-orange-500/20';
      case 'high': return 'text-red-400 bg-red-500/20';
      case 'critical': return 'text-red-600 bg-red-600/20 border border-red-500';
      default: return 'text-gray-400 bg-gray-500/20';
    }
  };

  return (
    <div className="bg-[#1a1331] border border-purple-500/30 rounded-2xl p-6">
      <ResponsiveHeading level={4} gradient={false} color="text-white">
        📋 Recent Violations
      </ResponsiveHeading>

      <div className="mt-6 space-y-3">
        {recentViolations.map(log => (
          <button
            key={log.id}
            onClick={() => onSelectViolation(log)}
            className="w-full flex items-center justify-between p-4 bg-[#2d1f47] hover:bg-[#3d2d5f] border border-purple-500/20 rounded-xl transition-all"
          >
            <div className="flex items-start gap-3">
              <span className={`px-3 py-1 rounded-lg text-xs font-bold uppercase ${getSeverityColor(log.violation.severity)}`}>
                {log.violation.severity}
              </span>
              <div className="text-left">
                <ResponsiveBodyText className="capitalize">
                  {log.violation.violationType?.replace(/_/g, ' ')}
                </ResponsiveBodyText>
                <ResponsiveCaption muted>
                  {formatTimeAgo(log.timestamp)} • {Math.round(log.violation.confidence * 100)}% confidence
                </ResponsiveCaption>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className={`px-3 py-1 rounded-lg text-xs font-semibold bg-purple-500/20 text-purple-300`}>
                {log.actionTaken.replace(/_/g, ' ')}
              </span>
              <span className="text-gray-500">→</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * Violation Details Modal
 */
function ViolationDetailsModal({ 
  violation, 
  onClose, 
  onAction 
}: { 
  violation: ModerationLog;
  onClose: () => void;
  onAction?: (action: string) => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="w-full max-w-2xl bg-[#1a1331] border border-purple-500/50 rounded-3xl p-6 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <ResponsiveHeading level={3} gradient>
              Violation Details
            </ResponsiveHeading>
            <ResponsiveCaption muted>
              ID: {violation.id}
            </ResponsiveCaption>
          </div>
          <button 
            onClick={onClose}
            className="text-3xl text-gray-400 hover:text-white transition-colors"
          >
            ×
          </button>
        </div>

        {/* Content */}
        <div className="space-y-6">
          {/* Type & Severity */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <ResponsiveCaption muted>Violation Type</ResponsiveCaption>
              <ResponsiveBodyText className="mt-2 capitalize">
                {violation.violation.violationType?.replace(/_/g, ' ')}
              </ResponsiveBodyText>
            </div>
            <div>
              <ResponsiveCaption muted>Severity</ResponsiveCaption>
              <ResponsiveBodyText className="mt-2 capitalize">
                {violation.violation.severity}
              </ResponsiveBodyText>
            </div>
          </div>

          {/* Details */}
          <div>
            <ResponsiveCaption muted>Details</ResponsiveCaption>
            <ResponsiveBodyText className="mt-2">
              {violation.violation.details}
            </ResponsiveBodyText>
          </div>

          {/* Confidence */}
          <div>
            <ResponsiveCaption muted>AI Confidence</ResponsiveCaption>
            <div className="mt-2 flex items-center gap-4">
              <div className="flex-1 h-3 bg-gray-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                  style={{ width: `${violation.violation.confidence * 100}%` }}
                />
              </div>
              <ResponsiveBodyText className="font-bold">
                {Math.round(violation.violation.confidence * 100)}%
              </ResponsiveBodyText>
            </div>
          </div>

          {/* Action Taken */}
          <div>
            <ResponsiveCaption muted>Action Taken</ResponsiveCaption>
            <div className="mt-2 px-4 py-3 bg-purple-500/20 border border-purple-500/30 rounded-xl">
              <ResponsiveBodyText className="capitalize">
                {violation.actionTaken.replace(/_/g, ' ')}
              </ResponsiveBodyText>
            </div>
          </div>

          {/* Timestamp */}
          <div>
            <ResponsiveCaption muted>Detected At</ResponsiveCaption>
            <ResponsiveBodyText className="mt-2">
              {violation.timestamp.toLocaleString()}
            </ResponsiveBodyText>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t border-purple-500/30">
            <button
              onClick={() => {
                onAction?.('appeal');
                onClose();
              }}
              className="flex-1 px-6 py-3 bg-[#2d1f47] hover:bg-[#3d2d5f] text-white rounded-xl font-semibold transition-all"
            >
              Appeal Decision
            </button>
            <button
              onClick={() => {
                onAction?.('dismiss');
                onClose();
              }}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold transition-all"
            >
              Dismiss
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Moderation Controls
 */
function ModerationControls({ config }: { config: any }) {
  return (
    <div className="bg-[#1a1331] border border-purple-500/30 rounded-2xl p-6">
      <ResponsiveHeading level={4} gradient={false} color="text-white">
        ⚙️ Moderation Settings
      </ResponsiveHeading>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-[#2d1f47] rounded-xl">
          <div className="flex items-center justify-between">
            <ResponsiveBodyText>Video Analysis</ResponsiveBodyText>
            <span className={config.videoAnalysis.enabled ? '🟢' : '🔴'}>
              {config.videoAnalysis.enabled ? 'ON' : 'OFF'}
            </span>
          </div>
        </div>
        
        <div className="p-4 bg-[#2d1f47] rounded-xl">
          <div className="flex items-center justify-between">
            <ResponsiveBodyText>Audio Analysis</ResponsiveBodyText>
            <span className={config.audioAnalysis.enabled ? '🟢' : '🔴'}>
              {config.audioAnalysis.enabled ? 'ON' : 'OFF'}
            </span>
          </div>
        </div>
        
        <div className="p-4 bg-[#2d1f47] rounded-xl">
          <div className="flex items-center justify-between">
            <ResponsiveBodyText>Text Analysis</ResponsiveBodyText>
            <span className={config.textAnalysis.enabled ? '🟢' : '🔴'}>
              {config.textAnalysis.enabled ? 'ON' : 'OFF'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper functions
function formatTimeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  
  if (seconds < 60) return `${seconds}s ago`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
}
