'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  Activity, ArrowDownLeft, ArrowUpRight, ArrowUpRightFromSquare, Bell, Check, ChevronDown,
  CircleHelp, Clock3, FileCheck2, Fingerprint, Landmark, LayoutDashboard, Menu, MoreHorizontal,
  Search, Shield, ShieldAlert, Sparkles, Wallet, X,
} from 'lucide-react'

import { BrandMark } from '@/components/brand-mark'
import { initialRequests, records } from '@/lib/data'

type Section = 'Overview' | 'Asset lookup' | 'Signing inbox' | 'My records'

const navItems: { label: Section; icon: typeof LayoutDashboard }[] = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'Asset lookup', icon: Search },
  { label: 'Signing inbox', icon: FileCheck2 },
  { label: 'My records', icon: Landmark },
]

const initialRequests = [
  { id: 'REQ-2841', title: 'Lien registration', asset: '2022 Toyota Hilux · ···8K42', party: 'Harborline Capital', time: 'Received 18 min ago', state: 'Needs your signature', kind: 'lien' },
  { id: 'REQ-2837', title: 'Refinance · step 2 of 3', asset: 'Caterpillar 320 GC · ···M119', party: 'Northstar Equipment Finance', time: 'Received yesterday', state: 'Waiting on you', kind: 'refinance' },
]

const records = [
  { title: 'Disbursement hold', asset: '2021 Isuzu D-Max · ···4P83', status: 'Active hold', detail: 'Expires in 11h 42m', tone: 'hold' },
  { title: 'Lien registration', asset: 'Yamaha EF7200E · ···Q021', status: 'Active lien', detail: 'Expires 14 Sep 2027', tone: 'active' },
  { title: 'Refinance', asset: 'Komatsu PC210 · ···881D', status: 'Complete', detail: 'Recorded 21 Jun 2027', tone: 'clear' },
]
function BrandMark() {
  return <div className="brand-mark" aria-hidden="true"><span /><span /><span /></div>
}

export function LienmarkDashboard() {
  const [section, setSection] = useState<Section>('Overview')
  const [asset, setAsset] = useState('')
  const [lookup, setLookup] = useState<'idle' | 'clear' | 'held'>('idle')
  const [signed, setSigned] = useState<string[]>([])
  const [menuOpen, setMenuOpen] = useState(false)
  const [notice, setNotice] = useState('')
  const pendingCount = useMemo(() => initialRequests.length - signed.length, [signed])

  function updateAsset(value: string) {
    setAsset(value)
    if (lookup !== 'idle') setLookup('idle')
  }
  useEffect(() => {
    if (!menuOpen) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  function runLookup(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!asset.trim()) return
    setLookup(asset.toLowerCase().includes('hold') ? 'held' : 'clear')
  }

  function signRequest(id: string) {
    setSigned((current) => current.includes(id) ? current : [...current, id])
    setNotice('Signature request prepared. Connect a wallet to authorize on testnet.')
  }

  const pageTitle = section === 'Overview' ? 'Good morning, Alex' : section
  const pageSubtitle = section === 'Overview'
    ? 'Here’s what’s happening across your asset records.'
    : section === 'Asset lookup'
      ? 'Check the Lienmark registry before you disburse.'
      : section === 'Signing inbox'
        ? 'Review requests waiting for your authorization.'
        : 'Your holds, liens, and refinance activity.'

  return (
    <main className="app-shell">
      <a className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:shadow" href="#main-content">Skip to main content</a>
      <aside id="app-sidebar" className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <a className="brand" href="#overview" onClick={() => setSection('Overview')} aria-label="Lienmark home">
          <BrandMark /><span>lienmark</span><span className="brand-beta">TESTNET</span>
        </a>
        <div className="workspace-label">WORKSPACE</div>
        <button className="org-switcher" onClick={() => setNotice('Workspace switching is available when your organization is connected.') }>
          <span className="org-symbol"><Landmark size={16} /></span>
          <span className="org-copy"><strong>Harborline Capital</strong><small>Lender workspace</small></span>
          <ChevronDown size={15} />
        </button>
        <nav className="main-nav" aria-label="Main navigation">
          <div className="nav-label">WORKSPACE</div>
          {navItems.map(({ label, icon: Icon }) => (
            <button key={label} onClick={() => { setSection(label); setMenuOpen(false) }} className={`nav-item ${section === label ? 'nav-active' : ''}`} aria-current={section === label ? 'page' : undefined}>
              <Icon size={17} strokeWidth={1.8} /><span>{label}</span>
              {label === 'Signing inbox' && pendingCount > 0 && <span className="nav-count">{pendingCount}</span>}
            </button>
          ))}
          <div className="nav-label nav-label-spaced">MANAGE</div>
          <button className="nav-item" onClick={() => setNotice('Lender verification is in design stage.')}><Shield size={17} strokeWidth={1.8} /><span>Lender profile</span></button>
          <button className="nav-item" onClick={() => setNotice('Help center is coming soon.')}><CircleHelp size={17} strokeWidth={1.8} /><span>Help & support</span></button>
        </nav>
        <div className="sidebar-bottom">
          <div className="network-card"><span className="network-dot" aria-hidden="true" /><div><strong>Stellar Testnet</strong><small>Connected network</small></div><ArrowUpRightFromSquare size={14} /></div>
          <button className="profile-button" onClick={() => setNotice('Wallet connection is not configured in this design-stage preview.')}>
            <span className="avatar">AM</span><span className="profile-copy"><strong>Alex Morgan</strong><small>0x8F…2A91</small></span><MoreHorizontal size={18} />
          </button>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen} aria-controls="app-sidebar"><Menu size={20} /></button>
          <div className="breadcrumb"><span>Workspace</span><span className="crumb-slash">/</span><strong>{section}</strong></div>
          <div className="topbar-actions"><span className="network-pill"><span className="network-dot" aria-hidden="true" /> Testnet</span><button className="icon-button" aria-label="Notifications" onClick={() => setNotice('You’re all caught up.')}><Bell size={18} /><i aria-hidden="true" /></button><button className="help-button" aria-label="Help" onClick={() => setNotice('Help center is coming soon.')}><CircleHelp size={17} /></button></div>
        </header>
        <div id="main-content" className="content-wrap">
          <div className="eyebrow"><span className="eyebrow-line" /> LIENMARK REGISTRY <span className="eyebrow-dot">·</span> TESTNET</div>
          <div className="page-heading"><div><h1>{pageTitle}</h1><p>{pageSubtitle}</p></div><button className="wallet-button" onClick={() => setNotice('Wallet connection is not configured in this design-stage preview.')}><Wallet size={16} /> Connect wallet</button></div>

          {section === 'Asset lookup' ? (
            <LookupPanel asset={asset} setAsset={updateAsset} lookup={lookup} runLookup={runLookup} />
          ) : section === 'Signing inbox' ? (
            <section className="inbox-page"><div className="section-heading"><div><h2>Needs your signature</h2><p>{pendingCount} requests are waiting for review</p></div><span className="subtle-tag">{pendingCount} pending</span></div><RequestList signed={signed} signRequest={signRequest} /></section>
          ) : section === 'My records' ? (
            <RecordsPanel />
          ) : (
            <>
              <LookupPanel asset={asset} setAsset={updateAsset} lookup={lookup} runLookup={runLookup} compact />
              <section className="metrics-grid" aria-label="Registry summary">
                <Metric label="Active liens" value="12" change="2 added this month" icon={Landmark} accent="green" />
                <Metric label="Active holds" value="03" change="1 expiring soon" icon={Clock3} accent="orange" />
                <Metric label="Awaiting signature" value={String(pendingCount).padStart(2, '0')} change="Across 2 transactions" icon={Fingerprint} accent="blue" />
                <Metric label="Registry activity" value="98.4%" change="Network availability" icon={Activity} accent="neutral" />
              </section>
              <div className="dashboard-grid">
                <section className="panel activity-panel">
                  <div className="section-heading"><div><h2>Recent activity</h2><p>Latest updates across your workspace</p></div><button className="text-action" onClick={() => setSection('My records')}>View records <ArrowUpRight size={15} /></button></div>
                  <div className="activity-list">
                    <ActivityRow icon={Check} tone="green" title="Lien registered" desc="2021 Isuzu D-Max · Mutual authorization complete" time="12 min ago" status="Recorded" />
                    <ActivityRow icon={Clock3} tone="orange" title="Hold nearing expiry" desc="2021 Isuzu D-Max · 11 hours remaining" time="1h ago" status="Review" />
                    <ActivityRow icon={ArrowDownLeft} tone="blue" title="Refinance request signed" desc="Komatsu PC210 · Waiting for old lender" time="Yesterday" status="In progress" />
                  </div>
                </section>
                <section className="panel signing-panel">
                  <div className="section-heading"><div><h2>Signing inbox</h2><p>Transactions that need you</p></div><button className="circle-link" onClick={() => setSection('Signing inbox')} aria-label="Open signing inbox"><ArrowUpRight size={16} /></button></div>
                  <RequestList signed={signed} signRequest={signRequest} compact />
                </section>
              </div>
              <div className="disclaimer"><ShieldAlert size={17} /><p><strong>Know what “clear” means.</strong> A clear lookup means no active claim is recorded in Lienmark. It is not a legal search, title verification, or guarantee of ownership.</p><button onClick={() => setNotice('Lienmark is a shared registry among participating lenders and does not replace a legal filing.')}>Learn more <ArrowUpRight size={13} /></button></div>
            </>
          )}
          <footer className="page-footer"><span>© 2027 Lienmark</span><span><i /> Soroban RPC synced <b>·</b> PostgreSQL index current</span><span>Design stage · Testnet only</span></footer>
        </div>
      </section>
      {notice && <div className="toast" role="status" aria-live="polite" aria-atomic="true"><Sparkles size={16} /><span>{notice}</span><button onClick={() => setNotice('')} aria-label="Dismiss notification"><X size={16} /></button></div>}
    </main>
  )
}

function LookupPanel({ asset, setAsset, lookup, runLookup, compact = false }: { asset: string; setAsset: (value: string) => void; lookup: 'idle' | 'clear' | 'held'; runLookup: (event: React.FormEvent<HTMLFormElement>) => void; compact?: boolean }) {
  return <section className={`lookup-panel ${compact ? 'lookup-compact' : ''}`}>
    <div className="lookup-copy"><div className="lookup-icon"><Search size={18} /></div><div><h2>Check an asset</h2><p>Search the registry before you make a move.</p></div></div>
    <form className="lookup-form" role="search" onSubmit={runLookup}><label className="sr-only" htmlFor="asset-query">VIN, chassis, or serial number</label><div className="search-input-wrap"><Search size={17} /><input id="asset-query" value={asset} onChange={(event) => setAsset(event.target.value)} placeholder="Enter VIN, chassis, or serial number" /><span className="input-hint">VIN · CHASSIS · SERIAL</span></div><button type="submit" className="search-button">Search registry <ArrowUpRight size={15} /></button></form>
    {lookup !== 'idle' && <div className={`lookup-result ${lookup}`} role="status"><span className="result-icon">{lookup === 'clear' ? <Check size={17} /> : <Clock3 size={17} />}</span><div><strong>{lookup === 'clear' ? 'No active claim recorded' : 'Active hold on record'}</strong><span>{lookup === 'clear' ? 'No active lien or hold found for this asset.' : 'This asset has an active disbursement hold. Review before proceeding.'}</span></div><span className="result-status">{lookup === 'clear' ? 'CLEAR' : 'HELD'}</span></div>}
    {!compact && <div className="lookup-footnote"><Shield size={13} /> Asset identifiers are normalized and hashed before lookup. No serial numbers are stored on-chain.</div>}
  </section>
}

function Metric({ label, value, change, icon: Icon, accent }: { label: string; value: string; change: string; icon: typeof Activity; accent: string }) {
  return <article className="metric-card"><div className="metric-top"><span>{label}</span><span className={`metric-icon ${accent}`}><Icon size={16} /></span></div><div className="metric-value">{value}</div><div className="metric-foot"><span className={`metric-indicator ${accent}`} />{change}</div></article>
}

function RequestList({ signed, signRequest, compact = false }: { signed: string[]; signRequest: (id: string) => void; compact?: boolean }) {
  const shown = compact ? initialRequests.slice(0, 1) : initialRequests
  return <div className="request-list">{shown.map((request) => <article key={request.id} className={`request-card ${signed.includes(request.id) ? 'request-done' : ''}`}><div className="request-top"><span className={`request-type ${request.kind}`}>{request.kind === 'refinance' ? '3-PARTY REFINANCE' : 'TWO-KEY LIEN'}</span><span className="request-time">{request.id}</span></div><h3>{request.title}</h3><p className="request-asset">{request.asset}</p><div className="request-party"><span className="party-avatar">{request.party.slice(0, 1)}</span><span><small>Counterparty</small><strong>{request.party}</strong></span><span className="party-status"><i />{request.kind === 'refinance' ? '2 of 3 signed' : 'Lender signed'}</span></div><div className="request-bottom"><span>{request.time}</span>{signed.includes(request.id) ? <span className="signed-label"><Check size={14} /> Signature prepared</span> : <button onClick={() => signRequest(request.id)}>Review & sign <ArrowUpRight size={14} /></button>}</div></article>)}</div>
}

function ActivityRow({ icon: Icon, tone, title, desc, time, status }: { icon: typeof Check; tone: string; title: string; desc: string; time: string; status: string }) {
  return <div className="activity-row"><span className={`activity-icon ${tone}`}><Icon size={16} /></span><div className="activity-copy"><strong>{title}</strong><span>{desc}</span></div><span className={`activity-status ${tone}`}>{status}</span><time>{time}</time></div>
}

function RecordsPanel() {
  const [filter, setFilter] = useState<'all' | 'hold' | 'active'>('all')
  const visible = filter === 'all' ? records : records.filter((record) => record.tone === filter)
  const filterLabel = filter === 'all' ? 'All records' : filter === 'hold' ? 'Holds' : 'Liens'

  function cycleFilter() {
    setFilter((current) => (current === 'all' ? 'hold' : current === 'hold' ? 'active' : 'all'))
  }

  return <section className="panel records-panel"><div className="section-heading"><div><h2>Your asset records</h2><p>Holds, liens, and refinance activity tied to your wallet.</p></div><button className="filter-button" onClick={cycleFilter} aria-label={`Filter records: ${filterLabel}`}>{filterLabel} <ChevronDown size={14} /></button></div><div className="records-table"><div className="record-table-head"><span>RECORD</span><span>ASSET</span><span>STATUS</span><span>DETAIL</span><span /></div>{visible.map((record) => <div className="record-row" key={record.asset}><span className="record-name"><span className={`record-symbol ${record.tone}`}><Landmark size={16} /></span><strong>{record.title}</strong></span><span>{record.asset}</span><span className={`record-state ${record.tone}`}><i />{record.status}</span><span>{record.detail}</span><button aria-label={`Open ${record.title} record`}><ArrowUpRight size={16} /></button></div>)}</div><div className="record-disclaimer"><ShieldAlert size={16} /> Registry records are not legal filings and only reflect participating lenders.</div></section>
}
