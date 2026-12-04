import { useState } from 'react'
import { Activity, ArrowRight, BookOpen, Brain, Check, ChevronDown, CircleHelp, Clock3, FileText, Image, Lightbulb, Menu, MessageCircle, Minus, Network, Paperclip, Plus, Send, Settings2, Sparkles, Target, Upload, X } from 'lucide-react'
import './App.css'
import './Home.css'

const concepts = [
  { id: 'water', label: 'Water cycle', x: 50, y: 43, kind: 'main', score: 'Strong' },
  { id: 'evap', label: 'Evaporation', x: 20, y: 22, kind: '', score: 'Strong' },
  { id: 'cond', label: 'Condensation', x: 80, y: 22, kind: '', score: 'Needs work' },
  { id: 'precip', label: 'Precipitation', x: 80, y: 70, kind: 'weak', score: 'Review' },
  { id: 'collection', label: 'Collection', x: 20, y: 70, kind: '', score: 'Strong' },
  { id: 'heat', label: 'Solar energy', x: 50, y: 9, kind: 'support', score: 'Strong' },
]

function App() {
  const [started, setStarted] = useState(false)
  const [activeConcept, setActiveConcept] = useState('water')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)
  const [lastMessage, setLastMessage] = useState('')
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showUpload, setShowUpload] = useState(false)
  const [theme, setTheme] = useState('sage')
  const [chatOpen, setChatOpen] = useState(true)
  const [panels, setPanels] = useState({ graph: true, practice: true, visual: true })
  const [collapsed, setCollapsed] = useState({ graph: false, practice: false, visual: false })
  const [chatWidth, setChatWidth] = useState(42)
  const [graphHeight, setGraphHeight] = useState(48)
  const [practiceHeight, setPracticeHeight] = useState(32)
  const [visualHeight, setVisualHeight] = useState(20)
  const [course, setCourse] = useState('Earth science')
  const [courseMenu, setCourseMenu] = useState(false)
  const [graphExpanded, setGraphExpanded] = useState(false)
  const [toast, setToast] = useState('')

  const sendMessage = () => {
    if (!message.trim()) return
    setSent(true)
    setLastMessage(message.trim())
    setStarted(true)
    setMessage('')
  }

  const togglePanel = (name: 'graph' | 'practice' | 'visual') => setPanels(current => ({ ...current, [name]: !current[name] }))
  const toggleCollapse = (name: 'graph' | 'practice' | 'visual') => setCollapsed(current => ({ ...current, [name]: !current[name] }))
  const announce = (text: string) => { setToast(text); window.setTimeout(() => setToast(''), 2400) }
  const resizeStart = (event: React.PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId)
    const startX = event.clientX
    const startingWidth = chatWidth
    const move = (moveEvent: PointerEvent) => {
      const available = window.innerWidth - 100
      setChatWidth(Math.max(30, Math.min(65, startingWidth + ((moveEvent.clientX - startX) / available) * 100)))
    }
    const end = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', end) }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', end)
  }
  const resizeStudyPanels = (event: React.PointerEvent<HTMLDivElement>, boundary: 'graph-practice' | 'practice-visual') => {
    const startY = event.clientY
    const startGraph = graphHeight
    const startPractice = practiceHeight
    const area = event.currentTarget.parentElement?.getBoundingClientRect().height || window.innerHeight
    const move = (moveEvent: PointerEvent) => {
      const delta = ((moveEvent.clientY - startY) / area) * 100
      if (boundary === 'graph-practice') {
        const nextGraph = Math.max(28, Math.min(60, startGraph + delta))
        const nextPractice = Math.max(24, Math.min(45, startPractice - delta))
        setGraphHeight(nextGraph); setPracticeHeight(nextPractice); setVisualHeight(Math.max(14, 100 - nextGraph - nextPractice))
      } else {
        const nextPractice = Math.max(24, Math.min(45, startPractice + delta))
        setPracticeHeight(nextPractice); setVisualHeight(Math.max(14, 100 - startGraph - nextPractice))
      }
    }
    const end = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', end) }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', end)
  }

  if (!started) return <main className={`home-page theme-${theme}`}>
    <header className="home-header"><div className="brand-title"><div className="brand-icon"><Brain size={17} /></div><span>morrow</span></div><div className="home-header-actions"><label className="theme-picker"><span>Theme</span><select value={theme} onChange={e => setTheme(e.target.value)} aria-label="Choose theme"><option value="sage">Sage</option><option value="lavender">Lavender</option><option value="ocean">Ocean</option><option value="dark">Midnight</option></select><span className="theme-swatch" /></label><button className="home-avatar" onClick={() => announce('Profile menu is a demo control')}>A</button></div></header>
    <section className="home-center"><div className="home-greeting"><div className="greeting-icon"><Sparkles size={19} /></div><div className="eyebrow">YOUR PERSONAL STUDY SPACE</div><h1>What are we learning<br />today, Alex?</h1><p>Ask a question or add your materials. We’ll figure it out together.</p></div><div className="home-composer"><textarea value={message} onChange={e => setMessage(e.target.value)} onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage() } }} placeholder="Ask anything, or tell me what you’re studying..." rows={2} autoFocus /><div className="home-composer-footer"><button className="home-tool" onClick={() => setShowUpload(true)}><Paperclip size={16} /> Add materials</button><button className="home-send" onClick={sendMessage} aria-label="Start study chat"><ArrowRight size={17} /></button></div></div><div className="home-suggestions"><span>TRY ASKING</span><button onClick={() => setMessage('Help me understand the water cycle')}>Explain a tricky concept</button><button onClick={() => setMessage('Quiz me on my study materials')}>Quiz me on my notes</button><button onClick={() => setShowUpload(true)}>Upload a study guide</button></div></section>
    <div className="home-footer"><span><Sparkles size={12} /> Grounded in your study materials</span><span>Built to help you learn, not just get answers</span></div>
    {showUpload && <UploadModal onClose={() => { setShowUpload(false); announce('Material added to this demo study space') }} />}
    {toast && <div className="toast-note"><Check size={14} />{toast}</div>}
  </main>

  return (
    <main className={`app-shell theme-${theme} ${chatOpen ? '' : 'chat-closed'}`} style={{ gridTemplateColumns: chatOpen ? `56px minmax(300px,${chatWidth}fr) 7px minmax(350px,${100 - chatWidth}fr)` : '56px 40px minmax(0,1fr)' }}>
      <aside className="rail">
        <div className="brand-mark"><Sparkles size={19} strokeWidth={2.5} /></div>
        <button className={`rail-action ${!graphExpanded ? 'active' : ''}`} aria-label="Study chat" onClick={() => { setStarted(false); setMessage('') }}><MessageCircle size={19} /></button>
        <button className={`rail-action ${graphExpanded ? 'active' : ''}`} aria-label="Knowledge graph" onClick={() => setGraphExpanded(true)}><Network size={19} /></button>
        <button className="rail-action" aria-label="Study library" onClick={() => setShowUpload(true)}><BookOpen size={19} /></button>
        <div className="rail-spacer" />
        <button className="rail-action" aria-label="Change theme" onClick={() => setTheme(current => current === 'sage' ? 'lavender' : current === 'lavender' ? 'ocean' : current === 'ocean' ? 'dark' : 'sage')}><Settings2 size={19} /></button>
        <div className="avatar">A</div>
      </aside>

      {chatOpen ? <section className="chat-panel">
        <header className="chat-header">
          <div className="brand-title"><div className="brand-icon"><Brain size={17} /></div><span>morrow</span><span className="beta">STUDY SPACE</span></div>
          <button className="icon-button mobile-menu" aria-label="Menu"><Menu size={18} /></button>
          <div className="header-controls"><label className="theme-picker compact"><select value={theme} onChange={e => setTheme(e.target.value)} aria-label="Choose theme"><option value="sage">Sage</option><option value="lavender">Lavender</option><option value="ocean">Ocean</option><option value="dark">Midnight</option></select><span className="theme-swatch" /></label><button className="icon-button" aria-label="Close chat panel" onClick={() => setChatOpen(false)}><X size={16} /></button></div>
        </header>
        <div className="course-strip"><div className="course-icon"><DropletIcon /></div><div><div className="eyebrow">CURRENTLY LEARNING</div><button className="course-select" onClick={() => setCourseMenu(open => !open)}>{course} <ChevronDown size={14} /></button>{courseMenu && <div className="course-menu">{['Earth science','Biology','Physics'].map(subject => <button key={subject} onClick={() => { setCourse(subject); setCourseMenu(false); announce(`${subject} study space selected`) }}>{subject}</button>)}</div>}</div><span className="course-progress">3 of 8 topics</span></div>
        <div className="conversation">
          <div className="date-separator"><span>YOUR STUDY SESSION</span><i /></div>
          <div className="message-row assistant-row"><div className="assistant-avatar"><Sparkles size={14} /></div><div className="message-content"><div className="message-meta">Morrow <span>·</span> just now</div><div className="bubble assistant-bubble">Hey Alex! I’ve been looking through your notes on the water cycle. You’ve got the big picture down. Want to dig into how clouds form? ☁️</div></div></div>
          <div className="message-row user-row"><div className="message-content"><div className="message-meta">You <span>·</span> just now</div><div className="bubble user-bubble">I understand evaporation, but I’m a bit fuzzy on what happens after water vapor rises.</div></div></div>
          <div className="message-row assistant-row"><div className="assistant-avatar"><Sparkles size={14} /></div><div className="message-content"><div className="message-meta">Morrow <span>·</span> just now</div><div className="bubble assistant-bubble">That’s a great question. As water vapor rises, it cools in the atmosphere. When it gets cool enough, it changes back into tiny liquid droplets. That process is called <button className="inline-concept" onClick={() => setActiveConcept('cond')}>condensation</button>—and millions of those droplets gather to form clouds.<br /><br />Think of a cold glass on a humid day: the water on the outside is condensation in action.</div><div className="message-source"><BookOpen size={12} /> Your notes · page 4 <span>↗</span></div></div></div>
          {sent && <div className="message-row user-row"><div className="message-content"><div className="message-meta">You <span>·</span> now</div><div className="bubble user-bubble">{lastMessage}</div></div></div>}
        </div>
        <div className="chat-bottom">
          <div className="suggestions"><button onClick={() => setActiveConcept('cond')}><Lightbulb size={13} /> Give me an analogy</button><button onClick={() => setSelectedAnswer(null)}><CircleHelp size={13} /> Quiz me on this</button></div>
          <div className="composer"><button className="attach-button" aria-label="Attach material" onClick={() => setShowUpload(true)}><Paperclip size={17} /></button><input value={message} onChange={e => setMessage(e.target.value)} onKeyDown={e => e.key === 'Enter' && sendMessage()} placeholder="Ask anything about your materials..." /><button className="send-button" onClick={sendMessage} aria-label="Send message"><Send size={16} /></button></div>
          <div className="composer-note"><Sparkles size={11} /> Answers grounded in your uploaded materials</div>
        </div>
      </section> : <button className="chat-restore" onClick={() => setChatOpen(true)}><MessageCircle size={17} /><span>Open chat</span></button>}

      {chatOpen && <div className="resize-handle" onPointerDown={resizeStart} role="separator" aria-label="Resize chat and study panels" />}

      <section className="right-workspace" style={{ gridTemplateRows: `minmax(250px,${graphHeight}fr) 7px minmax(220px,${practiceHeight}fr) 7px minmax(170px,${visualHeight}fr)` }}>
        {!panels.graph && <button className="restore-panel" onClick={() => togglePanel('graph')}><Network size={15} /> Reopen knowledge map</button>}
        {panels.graph && <div className={`graph-panel panel-card ${collapsed.graph ? 'collapsed-panel' : ''}`}>
          <div className="panel-heading"><div><div className="eyebrow">YOUR KNOWLEDGE MAP</div><h2>Water cycle <span className="live-dot" /></h2></div><div className="panel-tools"><button className="small-tool" onClick={() => toggleCollapse('graph')} aria-label={collapsed.graph ? 'Expand knowledge map' : 'Collapse knowledge map'}><Minus size={15} /></button><button className="small-tool" onClick={() => togglePanel('graph')} aria-label="Close knowledge map"><X size={15} /></button></div></div>
          {!collapsed.graph && <>
          <div className="graph-legend"><span><i className="legend-strong" /> Confident</span><span><i className="legend-review" /> Review</span><span><i className="legend-support" /> Connected idea</span></div>
          <div className="graph-canvas">
            <svg className="edges" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><line x1="50" y1="43" x2="20" y2="22"/><line x1="50" y1="43" x2="80" y2="22"/><line x1="50" y1="43" x2="80" y2="70"/><line x1="50" y1="43" x2="20" y2="70"/><line x1="50" y1="43" x2="50" y2="9"/><line x1="20" y1="22" x2="50" y2="9"/><line x1="80" y1="22" x2="50" y2="9"/></svg>
            {concepts.map(node => <button key={node.id} className={`graph-node ${node.kind} ${activeConcept === node.id ? 'selected' : ''}`} style={{ left: `${node.x}%`, top: `${node.y}%` }} onClick={() => setActiveConcept(node.id)}><span className="node-dot">{node.kind === 'weak' ? <Target size={12} /> : null}</span><span className="node-label">{node.label}</span>{node.score === 'Needs work' && <span className="node-badge">Needs work</span>}</button>)}
            <div className="graph-caption"><Network size={12} /> 12 concepts <span>·</span> 18 connections</div>
          </div>
          <button className="graph-footer" onClick={() => setGraphExpanded(true)}>Explore full knowledge map <ArrowRight size={14} /></button>
          </>}
        </div>}
        <div className="panel-row-handle" onPointerDown={e => resizeStudyPanels(e, 'graph-practice')} role="separator" aria-label="Resize knowledge map and quiz panels" />

        {!panels.practice && <button className="restore-panel" onClick={() => togglePanel('practice')}><CircleHelp size={15} /> Reopen practice</button>}
        {panels.practice && <div className={`practice-panel panel-card ${collapsed.practice ? 'collapsed-panel' : ''}`}>
          <div className="panel-heading practice-heading"><div><div className="eyebrow">A QUICK CHECK-IN</div><h2>Let’s make it stick <span className="sparkle-yellow">✳</span></h2></div><div className="panel-tools"><span className="question-count">01 <i>/</i> 03</span><button className="small-tool" onClick={() => toggleCollapse('practice')} aria-label="Collapse practice"><Minus size={15} /></button><button className="small-tool" onClick={() => togglePanel('practice')} aria-label="Close practice"><X size={15} /></button></div></div>
          {!collapsed.practice && <>
          <div className="quiz-prompt"><span className="quiz-tag"><Activity size={12} /> CONDENSATION</span><p>What causes water vapor to condense into tiny droplets?</p></div>
          <div className="answer-list">{['The air around it gets warmer','The water vapor cools down','The droplets become heavier'].map((answer, i) => <button key={answer} className={`answer-option ${selectedAnswer === i ? (i === 1 ? 'correct' : 'incorrect') : ''}`} onClick={() => setSelectedAnswer(i)}><span className="answer-letter">{String.fromCharCode(65 + i)}</span>{answer}{selectedAnswer === i && i === 1 && <Check className="answer-check" size={16} />}</button>)}</div>
          {selectedAnswer !== null && <div className={`feedback ${selectedAnswer === 1 ? 'good' : 'try-again'}`}>{selectedAnswer === 1 ? 'Exactly! Cooling causes vapor to condense into droplets.' : 'Not quite—think about what happens to warm, moist air as it rises.'}</div>}
          <div className="practice-foot"><span><Clock3 size={13} /> About 1 min</span><button onClick={() => setSelectedAnswer(null)}>Skip for now <ArrowRight size={13} /></button></div>
          </>}
        </div>}
        <div className="panel-row-handle" onPointerDown={e => resizeStudyPanels(e, 'practice-visual')} role="separator" aria-label="Resize quiz and concept visual panels" />

        {!panels.visual && <button className="restore-panel" onClick={() => togglePanel('visual')}><Image size={15} /> Reopen concept visual</button>}
        {panels.visual && <div className={`visual-panel panel-card ${collapsed.visual ? 'collapsed-panel' : ''}`}>
          <div className="visual-title"><div className="visual-icon"><Image size={15} /></div><div><div className="eyebrow">A VISUAL WAY TO SEE IT</div><strong>Cloud formation, step by step</strong></div><div className="panel-tools"><button className="small-tool" onClick={() => toggleCollapse('visual')} aria-label="Collapse visual"><Minus size={15} /></button><button className="small-tool" onClick={() => togglePanel('visual')} aria-label="Close visual"><X size={15} /></button></div></div>
          {!collapsed.visual && <>
          <div className="visual-content"><div className="diagram"><div className="sun">☀</div><div className="rising-lines">↑ &nbsp; ↑ &nbsp; ↑</div><div className="cloud">☁</div><div className="raindrops">· &nbsp; · &nbsp; ·</div><div className="water-line" /><span className="label-vapor">WATER VAPOR</span><span className="label-cloud">COOLING AIR</span><span className="label-rain">DROPLETS FORM</span></div><div className="visual-source"><div className="source-site">USGS</div><div><strong>How clouds form</strong><span>Water Science School · Diagram</span></div><ArrowRight size={15} /></div></div>
          <div className="visual-disclaimer"><Sparkles size={11} /> Matched to your notes on condensation</div>
          </>}
        </div>}
      </section>
      {showUpload && <UploadModal onClose={() => { setShowUpload(false); announce('Material added to this demo study space') }} />}
      {graphExpanded && <div className="modal-backdrop" onClick={() => setGraphExpanded(false)}><div className="graph-modal" onClick={e => e.stopPropagation()}><div className="graph-modal-head"><div><div className="eyebrow">YOUR KNOWLEDGE MAP</div><h2>Water cycle</h2></div><button className="modal-close" onClick={() => setGraphExpanded(false)}><X size={17} /></button></div><div className="graph-modal-body"><p>Explore how the ideas in your study material connect. Select a concept to see its confidence level.</p><div className="concept-list">{concepts.map(node => <button key={node.id} onClick={() => { setActiveConcept(node.id); setGraphExpanded(false) }}><span className={`concept-status ${node.kind}`} /> <strong>{node.label}</strong><span>{node.score}</span><ArrowRight size={14} /></button>)}</div></div></div></div>}
      {toast && <div className="toast-note"><Check size={14} />{toast}</div>}
    </main>
  )
}

function UploadModal({ onClose }: { onClose: () => void }) {
  const [fileName, setFileName] = useState('')
  return <div className="modal-backdrop" onClick={onClose}><div className="upload-modal" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={onClose}><X size={17} /></button><div className="upload-symbol"><Upload size={21} /></div><h2>Add your study materials</h2><p>Upload notes, textbook pages, slides, or a photo of handwritten work. Morrow will map the concepts and connect them to your study space.</p><label className="dropzone"><Plus size={18} /><span><strong>{fileName || 'Choose a file'}</strong>{!fileName && ' or drop it here'}</span><small>PDF, DOCX, PPTX, JPG or PNG · up to 20 MB</small><input type="file" accept=".pdf,.docx,.pptx,.jpg,.jpeg,.png" onChange={e => setFileName(e.target.files?.[0]?.name || '')} hidden /></label>{fileName && <button className="upload-confirm" onClick={onClose}>Add to study space <ArrowRight size={14} /></button>}<div className="privacy-note"><FileText size={13} /> Your materials stay private to your study space</div></div></div>
}

function DropletIcon() { return <span className="droplet-icon">◕</span> }

export default App
