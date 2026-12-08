import React, { useState } from 'react';
import { ArrowLeft, Mail, ShieldCheck, Trash2 } from 'lucide-react';
import './legal.css';

const apps = {
  miju: { name: 'Miju', purpose: 'community and personal information management' },
  ente: { name: 'Ente Vadakara', purpose: 'local community information, services, events, and initiatives' },
  uni: { name: 'UniCompass', purpose: 'student guidance, education planning, and academic opportunities' },
  thayyil: { name: 'Thayyil Family Directory', purpose: 'private family profiles, relationships, contact information, and family records' }
};

export default function Legal({ page = 'privacy' }) {
  const [selected, setSelected] = useState('miju');
  const [submitted, setSubmitted] = useState(false);
  const app = apps[selected];
  const deletion = page === 'deletion';
  return <main className="legal-page">
    <div className="legal-top"><a href="/" className="legal-back"><ArrowLeft size={16}/> Back to portfolio</a><span>Shabeeb Kayakkandy</span></div>
    <div className="legal-shell">
      <p className="eyebrow">LEGAL / {deletion ? 'ACCOUNT DELETION' : 'PRIVACY'}</p>
      <h1>{deletion ? 'Delete your account.' : 'Privacy, plainly stated.'}</h1>
      <p className="legal-lede">{deletion ? 'Use this request to ask for deletion of your account and associated data from one of my apps.' : 'This policy explains how Miju, Ente Vadakara, and UniCompass handle information.'}</p>
      <div className="legal-tabs"><a className={!deletion?'active':''} href="/privacy-policy">Privacy Policy</a><a className={deletion?'active':''} href="/account-deletion">Account Deletion</a></div>
      {deletion ? <section className="deletion-card"><Trash2 size={24}/><h2>Request account deletion</h2><p>Select your app, then email the request. Please send it from the email address connected to your account so I can verify and process it.</p><label>App<select value={selected} onChange={e=>setSelected(e.target.value)}>{Object.entries(apps).map(([key, item])=><option key={key} value={key}>{item.name}</option>)}</select></label><a className="legal-button" href={`mailto:shabeebkk10@gmail.com?subject=${encodeURIComponent(`Account deletion request - ${app.name}`)}&body=${encodeURIComponent(`Hello Shabeeb,\n\nPlease delete my ${app.name} account and associated data.\n\nAccount email or phone: \nAdditional details: \n`)}`} onClick={()=>setSubmitted(true)}><Mail size={16}/> Email deletion request</a>{submitted && <p className="success">Your email app should now be open with a prepared deletion request.</p>}<small>Some records may be retained where legally required, for security, fraud prevention, or unresolved transactions. We aim to process verified requests within 30 days.</small></section> : <section className="policy"><div className="policy-note"><ShieldCheck size={21}/><p>These apps are designed to serve communities and students. We collect only the information needed to provide the selected service.</p></div><h2>Apps covered</h2><p>This policy applies to <b>Miju</b>, <b>Ente Vadakara</b>, and <b>UniCompass</b>, including their websites, mobile applications, and related services.</p><h2>Information we may collect</h2><p>Depending on the app, this may include your name, email address, phone number, profile details, organization or education details, content you submit, device information, and basic usage or diagnostic data.</p><h2>How information is used</h2><p>Information is used to create and manage accounts, provide the app’s features, communicate important updates, improve reliability, prevent misuse, and meet legal obligations. We do not sell personal information.</p><h2>Sharing and storage</h2><p>Information may be processed by trusted hosting, database, authentication, analytics, or communication providers needed to operate the service. Access is limited to people and providers who need it for these purposes.</p><h2>Your choices</h2><p>You can request access, correction, or deletion of your information. Contact <a href="mailto:shabeebkk10@gmail.com">shabeebkk10@gmail.com</a> or use the account deletion page above.</p><h2>Contact</h2><p>Privacy questions can be sent to <a href="mailto:shabeebkk10@gmail.com">shabeebkk10@gmail.com</a>. Last updated: October 31, 2026.</p></section>}
    </div>
  </main>
}
