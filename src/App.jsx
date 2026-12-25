import { useState } from 'react'
import { AccessForm } from './components/AccessForm.jsx'
import { Audience } from './components/Audience.jsx'
import { Faq } from './components/Faq.jsx'
import { Footer } from './components/Footer.jsx'
import { Gains } from './components/Gains.jsx'
import { Header } from './components/Header.jsx'
import { Helpers } from './components/Helpers.jsx'
import { Hero } from './components/Hero.jsx'
import { StopSwitch } from './components/StopSwitch.jsx'

export function App() {
  const [sending, setSending] = useState(true)
  return (
    <>
      <Header />
      <main>
        <Hero sending={sending} />
        <Gains />
        <Audience />
        <Helpers />
        <StopSwitch sending={sending} setSending={setSending} />
        <Faq />
        <AccessForm />
      </main>
      <Footer />
    </>
  )
}
