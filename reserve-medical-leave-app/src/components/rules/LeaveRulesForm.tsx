import { useEffect, useState } from 'react';

import { getLeaveRule, saveLeaveRule } from '../../services/ruleService';

export default function LeaveRulesForm() {
  const [annualAllowanceDays, setAnnualAllowanceDays] = useState(21);
  const [carryForwardDays, setCarryForwardDays] = useState(0);
  const [requireCertificateAfterDays, setRequireCertificateAfterDays] = useState(2);
  const [status, setStatus] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getLeaveRule().then((r) => {
      setAnnualAllowanceDays(r.annualAllowanceDays);
      setCarryForwardDays(r.carryForwardDays);
      setRequireCertificateAfterDays(r.requireCertificateAfterDays);
    });
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);
    setSaving(true);
    try {
      await saveLeaveRule({
        annualAllowanceDays,
        carryForwardDays,
        requireCertificateAfterDays,
      });
      setStatus('Saved.');
      window.dispatchEvent(new Event('app-data-updated'));
    } catch (err) {
      setStatus(err instanceof Error ? err.message : 'Failed to save.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="card">
      <div className="inputRow">
        <div className="field">
          <label htmlFor="annual">Annual Allowance (days)</label>
          <input
            id="annual"
            type="number"
            min={0}
            value={annualAllowanceDays}
            onChange={(e) => setAnnualAllowanceDays(Number(e.target.value))}
          />
        </div>
        <div className="field">
          <label htmlFor="carry">Carry Forward (days)</label>
          <input
            id="carry"
            type="number"
            min={0}
            value={carryForwardDays}
            onChange={(e) => setCarryForwardDays(Number(e.target.value))}
          />
        </div>
        <div className="field">
          <label htmlFor="cert">Certificate required after (days)</label>
          <input
            id="cert"
            type="number"
            min={0}
            value={requireCertificateAfterDays}
            onChange={(e) => setRequireCertificateAfterDays(Number(e.target.value))}
          />
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <button className="button" type="submit" disabled={saving}>
          {saving ? 'Saving…' : 'Save Rules'}
        </button>
        {status ? <small>{status}</small> : null}
      </div>
    </form>
  );
}
