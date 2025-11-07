import React, {useState} from 'react'
import emailjs from 'emailjs-com'

export default function ContactForm(){
  const [form, setForm] = useState({name:'', email:'', phone:'', message:''})
  const [status, setStatus] = useState(null)

  function handleChange(e){
    setForm({...form, [e.target.name]: e.target.value})
  }

  async function handleSubmit(e){
    e.preventDefault()
    setStatus('sending')

    const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID'
    const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID'
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY'

    const templateParams = {
      from_name: form.name,
      from_email: form.email,
      phone: form.phone,
      message: form.message
    }

    try {
      await emailjs.send(serviceID, templateID, templateParams, publicKey)
      setStatus('sent')
      setForm({name:'', email:'', phone:'', message:''})
    } catch (err){
      console.error(err)
      setStatus('error')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input required aria-label="Name" name="name" value={form.name} onChange={handleChange} className="border rounded px-3 py-2" placeholder="Your name" />
        <input required aria-label="Email" name="email" type="email" value={form.email} onChange={handleChange} className="border rounded px-3 py-2" placeholder="Your email" />
      </div>
      <input name="phone" value={form.phone} onChange={handleChange} className="border rounded px-3 py-2 w-full" placeholder="Phone (optional)" />
      <textarea required name="message" value={form.message} onChange={handleChange} rows={6} className="border rounded px-3 py-2 w-full" placeholder="Tell me about your project"></textarea>

      <div>
        <button type="submit" className="bg-primary text-white px-5 py-2 rounded">Send Message</button>
        {status === 'sending' && <span className="ml-3 text-sm text-gray-500">Sending...</span>}
        {status === 'sent' && <span className="ml-3 text-sm text-green-600">Message sent — I will reply soon.</span>}
        {status === 'error' && <span className="ml-3 text-sm text-red-600">Error sending message. Try again later.</span>}
      </div>
    </form>
  )
}
