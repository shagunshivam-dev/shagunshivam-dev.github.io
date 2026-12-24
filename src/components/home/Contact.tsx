import { useState } from 'react'
import type { FormEvent } from 'react'
import { Mail, Send } from 'lucide-react'

export default function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const submitContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const subject = encodeURIComponent(`Portfolio inquiry from ${name.trim()}`)
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
    )
    window.location.href = `mailto:shagunshivam007@gmail.com?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="contact section-wrap section-block">
      <div className="section-kicker">/ OPEN CHANNEL</div>
      <h2>
        Have a problem
        <br />
        worth <em>solving?</em>
      </h2>
      <p>
        I'm exploring opportunities across product, forward-deployed
        engineering, AI/ML and software engineering.
      </p>
      <form className="contact-form" onSubmit={submitContact}>
        <div className="contact-fields">
          <label>
            <span>Name</span>
            <input
              type="text"
              name="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              autoComplete="name"
              required
            />
          </label>
          <label>
            <span>Email</span>
            <input
              type="email"
              name="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              required
            />
          </label>
        </div>
        <label>
          <span>Message</span>
          <textarea
            name="message"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            rows={5}
            required
          />
        </label>
        <button className="button button-primary" type="submit">
          Open email draft <Send size={16} />
        </button>
      </form>
      <a className="contact-direct" href="mailto:shagunshivam007@gmail.com">
        <Mail size={14} /> shagunshivam007@gmail.com
      </a>
      <div className="contact-coordinates">
        SHAGUN SHIVAM <span>·</span> INDIA <span>·</span> AVAILABLE FOR REMOTE
        OPPORTUNITIES
      </div>
    </section>
  )
}
