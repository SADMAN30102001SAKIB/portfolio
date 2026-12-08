'use client'

import { ArrowUpRight, Copy, Github, Linkedin, Mail } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import type { Contact } from '@/types'

export default function ContactDesk({ contact, openToWork }: { contact: Contact; openToWork: boolean }) {
  const [draft, setDraft] = useState('')
  const [notice, setNotice] = useState('')

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const body = `${data.get('message')}\n\nFrom: ${data.get('name')}\nReply to: ${data.get('email')}${data.get('phone') ? `\nPhone: ${data.get('phone')}` : ''}`
    setDraft(`mailto:${contact.email}?subject=${encodeURIComponent(`Portfolio enquiry: ${data.get('topic')}`)}&body=${encodeURIComponent(body)}`)
  }

  return <div className="contact-grid">
    <form className="contact-form" onSubmit={prepare} onChange={() => { if (draft) setDraft('') }}>
      <div className="field-pair"><label>Your name <span>*</span><input name="name" autoComplete="name" placeholder="What should I call you?" maxLength={100} required /></label><label>Email <span>*</span><input name="email" type="email" autoComplete="email" placeholder="Where can I reply?" maxLength={254} required /></label></div>
      <label>Phone <small>(optional)</small><input name="phone" type="tel" autoComplete="tel" maxLength={40} /></label>
      <fieldset><legend>What’s this about?</legend><div className="topic-list">{['Job opportunity', 'Freelance project', 'Collaboration', 'Something else'].map((topic, i) => <label key={topic}><input type="radio" name="topic" value={topic} defaultChecked={i === 0} /><span>{topic}</span></label>)}</div></fieldset>
      <label>Message <span>*</span><textarea name="message" rows={5} placeholder="A little about what you have in mind…" maxLength={1400} required /></label>
      <p className="form-hint">This prepares a draft for your email app. Nothing is sent from this site.</p>
      {draft ? <div className="draft-actions"><a className="button button-green" href={draft}>Open email draft <ArrowUpRight size={16} /></a><button className="button button-outline" type="button" onClick={() => setDraft('')}>Edit draft</button></div> : <button className="button button-green" type="submit">Prepare email <ArrowUpRight size={16} /></button>}
      <p role="status" className="sr-only">{draft ? 'Draft ready. Choose Open email draft to continue.' : ''}</p>
    </form>
    <aside className="contact-card"><h3>Reach me directly.</h3>
      {openToWork && <p className="availability"><span className="signal" />Open to opportunities</p>}
      <div className="contact-link"><Mail size={18} /><div><span>Email</span><a href={`mailto:${contact.email}`}>{contact.email}</a></div><button type="button" className="icon-button" aria-label="Copy email" onClick={async () => {
        try { await navigator.clipboard.writeText(contact.email); setNotice('Copied!') } catch { setNotice('Copy is unavailable. Use the email link.') }
      }}><Copy size={17} /></button></div>
      <a className="contact-link" href={contact.github}><Github size={18} /><div><span>GitHub</span>See my repositories</div><ArrowUpRight size={17} /></a>
      <a className="contact-link" href={contact.linkedin}><Linkedin size={18} /><div><span>LinkedIn</span>Connect with me</div><ArrowUpRight size={17} /></a>
      <p className="copy-status" role="status">{notice}</p>
    </aside>
  </div>
}
