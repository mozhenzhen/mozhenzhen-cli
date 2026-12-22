function findSpecialty(summary, code) {
  const list = Array.isArray(summary?.specialty_results) ? summary.specialty_results : [];
  return list.find((item) => String(item?.code || '') === code) || null;
}

export function summarizeReport(item, siteBase = 'https://mozhenzhen.com') {
  const summary = item?.summary_json && typeof item.summary_json === 'object' ? item.summary_json : {};
  const standardized = item?.standardized_result || summary.standardized_result || {};
  const comparison = standardized.identity_comparison || {};
  const verdict = String(comparison.verdict || summary.identity_verdict || '');
  const promptIntegrity = summary.prompt_integrity || {};
  const hiddenInput = promptIntegrity.hidden_input || {};
  const outputPurity = promptIntegrity.output_purity || {};
  const sysInst = promptIntegrity.system_instruction || {};
  const cacheSpec = findSpecialty(summary, 'usage_cache');
  const contextSpec = findSpecialty(summary, 'context_truth');
  const thinkingSpec = findSpecialty(summary, 'thinking_verify');
  const multimodalSpec = findSpecialty(summary, 'multimodal_input');
  const compatResults = Array.isArray(summary.client_compatibility?.results) ? summary.client_compatibility.results : [];
  const reportId = String(item?.report_id || '');

  return {
    reportId,
    url: reportId ? `${siteBase}/reports/${encodeURIComponent(reportId)}` : '',
    provider: String(item?.provider_name || summary.endpoint_host_redacted || 'Unknown'),
    group: String(summary.group_name || ''),
    model: String(item?.model_name || item?.model_code || summary.model_code || ''),
    plan: String(summary.verification_plan || 'standard') === 'full' ? 'Full Checkup' : 'Standard',
    verdict,
    verdictLabel: String(item?.result_level || summary.result_level || verdict || 'unknown'),
    modelConsistency: comparison.model_consistency ?? null,
    brandConsistency: comparison.brand_consistency ?? null,
    protocol: String(summary.api_protocol?.resolved || ''),
    hiddenInputStatus: String(hiddenInput.status || ''),
    hiddenExtraTokens: Number(hiddenInput.extra_tokens || 0),
    hiddenCachedTokens: Number(hiddenInput.cached_tokens || 0),
    outputPurityStatus: String(outputPurity.status || ''),
    invisibleChars: Number(outputPurity.invisible_char_count || 0),
    systemInstructionStatus: String(sysInst.status || ''),
    cacheStatus: cacheSpec ? String(cacheSpec.status || '') : '',
    cacheHitRate: cacheSpec && cacheSpec.cache_hit_rate != null ? Number(cacheSpec.cache_hit_rate) : null,
    contextLabel: contextSpec ? String(contextSpec.label || contextSpec.verified_level || '') : '',
    thinkingLabel: thinkingSpec ? String(thinkingSpec.label || '') : '',
    visionStatus: multimodalSpec ? String(multimodalSpec.vision_status || '') : '',
    pdfStatus: multimodalSpec ? String(multimodalSpec.pdf_status || '') : '',
    compat: compatResults.map((entry) => ({
      protocol: String(entry.protocol || ''),
      label: Array.isArray(entry.software) && entry.software.length ? entry.software[0] : String(entry.label || entry.protocol || ''),
      state: String(entry.state || 'not_tested'),
    })),
  };
}

export function formatSingleReportText(info) {
  const lines = [];
  lines.push(`=== MoZhenZhen Verification Report: ${info.reportId || '(pending)'} ===`);
  lines.push(`Provider : ${info.provider}${info.group ? ` (${info.group})` : ''}`);
  lines.push(`Model    : ${info.model}  [${info.plan}]`);
  const scorePart = info.modelConsistency != null ? ` (model ${info.modelConsistency}/100, brand ${info.brandConsistency ?? '-'}/100)` : '';
  lines.push(`Verdict  : ${info.verdictLabel}${scorePart}`);
  if (info.protocol) lines.push(`Protocol : ${info.protocol}`);
  if (info.hiddenInputStatus === 'detected') {
    const cached = info.hiddenCachedTokens > 0 ? `, ${info.hiddenCachedTokens} cached read` : '';
    lines.push(`HiddenIn : +~${info.hiddenExtraTokens} extra tokens${cached}`);
  } else if (info.hiddenInputStatus === 'normal') {
    lines.push(`HiddenIn : Clean (no notable hidden prompt overhead)`);
  }
  if (info.outputPurityStatus) {
    const purity = info.outputPurityStatus === 'clean'
      ? 'Clean'
      : (info.invisibleChars > 0 ? `Watermark detected (${info.invisibleChars} invisible chars)` : info.outputPurityStatus);
    lines.push(`Purity   : ${purity}`);
  }
  if (info.systemInstructionStatus) {
    lines.push(`SysPrompt: ${info.systemInstructionStatus === 'passed' ? 'Followed' : info.systemInstructionStatus}`);
  }
  if (info.cacheStatus) {
    const pct = info.cacheHitRate != null ? ` (${Math.round(info.cacheHitRate * 100)}%)` : '';
    lines.push(`Cache    : ${info.cacheStatus}${pct}`);
  }
  if (info.contextLabel) {
    lines.push(`Context  : ${info.contextLabel}`);
  }
  if (info.thinkingLabel) {
    lines.push(`Thinking : ${info.thinkingLabel}`);
  }
  if (info.visionStatus && info.visionStatus !== 'not_applicable') {
    lines.push(`Vision   : ${info.visionStatus}`);
  }
  if (info.pdfStatus && info.pdfStatus !== 'not_applicable') {
    lines.push(`PDF      : ${info.pdfStatus}`);
  }
  if (info.compat.length) {
    const compatText = info.compat
      .map((entry) => `${entry.label}: ${entry.state === 'passed' ? 'OK' : entry.state === 'failed' ? 'FAIL' : entry.state}`)
      .join(' | ');
    lines.push(`Clients  : ${compatText}`);
  }
  if (info.url) lines.push(`Report   : ${info.url}`);
  return lines.join('\n');
}

function visualWidth(text) {
  let width = 0;
  for (const ch of String(text || '')) {
    const code = ch.codePointAt(0) || 0;
    width += (code >= 0x2e80 && code <= 0x9fff) || (code >= 0xf900 && code <= 0xfaff) || (code >= 0xff00 && code <= 0xffef) ? 2 : 1;
  }
  return width;
}

function padVisual(text, targetWidth) {
  const s = String(text || '');
  const diff = Math.max(0, targetWidth - visualWidth(s));
  return s + ' '.repeat(diff);
}

export function formatCompareTable(reports, siteBase = 'https://mozhenzhen.com') {
  const rows = [
    ['Report ID', ...reports.map((r) => r.reportId || '-')],
    ['Provider', ...reports.map((r) => r.provider + (r.group ? ` (${r.group})` : ''))],
    ['Model', ...reports.map((r) => r.model)],
    ['Verdict', ...reports.map((r) => `${r.verdictLabel}${r.modelConsistency != null ? ` (${r.modelConsistency})` : ''}`)],
    ['Protocol', ...reports.map((r) => r.protocol || '-')],
    ['Hidden Input', ...reports.map((r) => (r.hiddenInputStatus === 'detected' ? `+~${r.hiddenExtraTokens}t` : r.hiddenInputStatus === 'normal' ? 'Clean' : '-'))],
    ['Output Purity', ...reports.map((r) => (r.outputPurityStatus === 'clean' ? 'Clean' : r.invisibleChars ? `Watermark(${r.invisibleChars})` : r.outputPurityStatus || '-'))],
    ['System Prompt', ...reports.map((r) => (r.systemInstructionStatus === 'passed' ? 'Followed' : r.systemInstructionStatus || '-'))],
    ['Prompt Cache', ...reports.map((r) => (r.cacheHitRate != null ? `${Math.round(r.cacheHitRate * 100)}% (${r.cacheStatus})` : r.cacheStatus || 'Not run'))],
    ['Context Window', ...reports.map((r) => r.contextLabel || 'Not run')],
    ['Thinking/Sig', ...reports.map((r) => r.thinkingLabel || 'Not run')],
    ['Vision / PDF', ...reports.map((r) => {
      const parts = [];
      if (r.visionStatus && r.visionStatus !== 'not_applicable') parts.push(`IMG:${r.visionStatus === 'passed' ? 'OK' : 'FAIL'}`);
      if (r.pdfStatus && r.pdfStatus !== 'not_applicable') parts.push(`PDF:${r.pdfStatus === 'passed' ? 'OK' : 'FAIL'}`);
      return parts.length ? parts.join(' ') : '-';
    })],
  ];
  const widths = rows[0].map((_, col) => Math.max(...rows.map((row) => visualWidth(row[col]))) + 2);
  const renderRow = (row) => row.map((cell, i) => padVisual(cell, widths[i])).join(' | ');
  const sep = widths.map((w) => '-'.repeat(w)).join('-+-');
  const ids = reports.map((r) => r.reportId).filter(Boolean).map(encodeURIComponent).join(',');
  const lines = [renderRow(rows[0]), sep, ...rows.slice(1).map(renderRow)];
  if (ids) {
    lines.push('');
    lines.push(`Side-by-side web view: ${siteBase}/reports/compare?ids=${ids}`);
  }
  return lines.join('\n');
}
