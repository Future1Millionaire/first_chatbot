"use client"


// JSX : js + html
//import - export
// import Image from "next/image"
// function Home(){
//   return(
//     <p>HELLO</p>
//   )
// }
// export default function page(){
//   return(
//     <div>
//       <Home />
//     </div>
//   )
// }
// export default function page(){

import { useState } from "react"

  
//   return(
//   <div>
//   {/* <Image 
//   src="/favicon.ico"
//   alt="profile"
//   height="50"
//   width="50"
//   />
//   <h1>-------Bill-------</h1>
//   <p>Price: ${price}</p>
//   <p>Quantity: {quantity}</p>
//   <p>Total: ${price * quantity}</p> */}

//   </div>
 //Props(properties): Props are arguments paseed into react components.Props are passed to components via HTML attributes. Props are read-only.
 
//  

// const fruits = ["apple", "banana","mango"]
// fruits.map((fruit) => {
//   console.log(fruit);
  
// });
  // export default function page(){
  //   const fruits = ["apple", "banana","mango"]
  //   return(
  //     <div>
  //       {fruits.map((fruit) => (
  //         <h3>{fruit}</h3>
  //       ))}
  //     </div>
  //   );
  // }

  //  export default function page(){
  //   const fruits = [{name: "apple", quantity: "1"}, {name: "banana", quantity: "5"}, {name: "mango", quantity: "10"}]
  //   return(
  //     <div>
  //       {fruits.map((fruit) => (
  //         <h3>{fruit.name}: {fruit.quantity}</h3>
  //       ))}
  //     </div>

  //   );
  // }

  // ternary operator in jsx
  // props : try basic questions
  // Rendering lists
  // Map function in js and react compo
// =================================================================================================================================
/*
  const conferenceData = {
  name: "React Summit 2026",
  maxCapacity: 5,
  attendees: [
    { id: 1, name: "Alice Johnson", role: "Speaker", isCheckedIn: true, isVIP: true },
    { id: 2, name: "Bob Smith", role: "Attendee", isCheckedIn: false, isVIP: false },
    { id: 3, name: "Charlie Davis", role: "Volunteer", isCheckedIn: true, isVIP: false },
    { id: 4, name: "Diana Prince", role: "Speaker", isCheckedIn: false, isVIP: true },
    { id: 5, name: "Evan Wright", role: "Attendee", isCheckedIn: true, isVIP: false },
  ]
};

   export default function page(){
   }
     function ParticipantCard({name , role, ischeckedin, isVIP}){
     return(
       <div className="participant-card">
         <h3>{name}</h3>
         <p>Role: {role}</p>
         <p>Checked In: {ischeckedin ? "Yes" : "No"}</p>
         <p>VIP: {isVIP ? "Yes" : "No"}</p>
       </div>
     )
   }
   {conferenceData.attendees.map((attendee) => (
     <ParticipantCard
       key={attendee.id}
       name={attendee.name}
       role={attendee.role}
       ischeckedin={attendee.ischeckedin}
       isVIP={attendee.isVIP}
     />
   ))}
   { isVIP && <span className="vip-badge">⭐VIP</span> }
  <p>{ischeckedin ? "🟢Checked In" : "🔴Not Checked In"}</p>
*/
  // =========================================================================================================================
// Conditional Rendering
// Ternary operator

// import State from "./State"
//   export default function Home(){
//     return(
//       <>
//       <State />
//       </>
//     )
//   }
/*
import React, { useState } from "react";

function ProductWishlist() {
  
  const [inWishlist, setInWishlist] = useState(false);

 
  const product = {
    name: "Wireless Headphones",
    detail: "Noise-cancelling, 20 hours battery life",
    price: "$120"
  };

 
  const toggleWishlist = () => {
    setInWishlist(!inWishlist);
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: "20px", width: "300px" }}>
      <h2>{product.name}</h2>
      <p>{product.detail}</p>
      <p><strong>Price:</strong> {product.price}</p>

      <button onClick={toggleWishlist}>
        {inWishlist ? "❤️ Added to Wishlist" : "♡ Add to Wishlist"}
      </button>

      <p>
        <strong>Status:</strong>{" "}
        {inWishlist ? "This product is in your wishlist." : "Not in wishlist."}
      </p>
    </div>
  );
}

export default ProductWishlist;
*/
/*import Form from "./form";
export default function Home() {
  return(
    <>
     <Form/>
     </>
  )

}
  */
 /*
 import { useState } from "react";
import "./AfrikMusikLogin.css";

const initialForm = { username: "", email: "", password: "", remember: false };


export default function AfrikMusikLogin() {
  const [mode, setMode] = useState("signup");
  const [form, setForm] = useState(initialForm);

  const isSignUp = mode === "signup";
  const update = (event) => {
    const { name, value, checked, type } = event.target;
    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const submit = (event) => {
    event.preventDefault();
    
    console.log(`${isSignUp ? "Sign up" : "Login"} submitted`, form);
  };

  return (
    <main className="auth-page">
      <section className="auth-card" aria-label="Afrik-Musik authentication">
        <div className="auth-form-panel">
          <div className="auth-content">
            <header>
              <h1>ROLLS ROYCE</h1>
              <p className="tagline">Explore Rolls Royce&apos;s luxury and craftsmanship</p>
            </header>

            <div className="mode-switch" role="tablist" aria-label="Account action">
              <button className={isSignUp ? "active" : ""} onClick={() => setMode("signup")} role="tab" aria-selected={isSignUp} type="button">Sign Up</button>
              <button className={!isSignUp ? "active" : ""} onClick={() => setMode("login")} role="tab" aria-selected={!isSignUp} type="button">Login</button>
            </div>

            <p className="account-prompt">{isSignUp ? "Sign up with an open account" : "Welcome back to your music"}</p>

            <div className="social-buttons" aria-label="Social sign in">
              <button type="button" aria-label="Continue with Apple"></button>
              <button type="button" aria-label="Continue with Google" className="google">G</button>
              <button type="button" aria-label="Continue with Facebook" className="facebook">f</button>
            </div>

            <div className="divider"><span>Or</span></div>

            <form onSubmit={submit}>
              <label>Username<input name="username" value={form.username} onChange={update} placeholder="Your username" autoComplete="username" /></label>
              <label>Email<input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" autoComplete="email" required /></label>
              <label>Password<input name="password" type="password" value={form.password} onChange={update} placeholder="••••••••••" autoComplete={isSignUp ? "new-password" : "current-password"} required /></label>
              <label className="remember"><input name="remember" type="checkbox" checked={form.remember} onChange={update} /><span>Remember me</span></label>
              <button className="submit-button" type="submit">{isSignUp ? "Create account" : "Log in"}</button>
            </form>
          </div>
        </div>
        <aside className="photo-panel" aria-label="Woman enjoying music" />
      </section>
    </main>
  );
}
  */
//  import Navbar from "./Navbar";
//  export default function Home() {
//   return(
//     <>
//     <Navbar />
//     <div>
//       <p className="text-lg font-semibold">Welcome to the Home page!</p>
//       <p className="text-md">VANDITH P KOTTARY</p>
//       <p className="text-sm text-white-600">AI Engineer</p>
//       <p className="text-sm text-white-600">Email: vandith@example.com</p>
//     </div>
//     </>
//   )
//  }
/*
 import { useState } from "react";

const work = [
  {
    title: "Rhythm & Roots",
    type: "Brand identity · 2026",
    image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1000&q=85",
  },
  {
    title: "Mali in Motion",
    type: "Editorial design · 2025",
    image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1000&q=85",
  },
  {
    title: "After the Sun",
    type: "Photography · 2025",
    image: "https://images.unsplash.com/photo-1542038382126-77ae2819338d?auto=format&fit=crop&w=1000&q=85",
  },
];

export default function AfrikPortfolio() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#e4d1c0] font-sans text-[#3e414c] selection:bg-[#b5a28f] selection:text-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-7 md:px-10">
        <a className="font-['Oswald'] text-xl tracking-wide" href="#home">VANDITH P KOTTARY<span className="text-[#a37654]">.</span></a>
        <button className="rounded-md border border-[#897c72] px-3 py-1.5 text-sm md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle menu">Menu</button>
        <div className={`${menuOpen ? "flex" : "hidden"} absolute left-6 right-6 top-20 z-10 flex-col gap-4 rounded-xl bg-[#fbfaf6] p-5 shadow-lg md:static md:flex md:flex-row md:items-center md:gap-8 md:bg-transparent md:p-0 md:shadow-none`}>
          <a className="text-sm hover:text-[#a37654]" href="#work" onClick={() => setMenuOpen(false)}>Work</a>
          <a className="text-sm hover:text-[#a37654]" href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a className="rounded-full bg-[#51535d] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#3e4049]" href="#contact" onClick={() => setMenuOpen(false)}>Let&apos;s talk</a>
        </div>
      </nav>

      <section id="home" className="mx-auto grid max-w-6xl gap-10 px-6 pb-20 pt-12 md:grid-cols-[1.08fr_.92fr] md:items-center md:px-10 md:pb-28 md:pt-20">
        <div>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[.24em] text-[#9a7053]">Designer · storyteller · creative</p>
          <h1 className="max-w-3xl font-['Oswald'] text-5xl font-medium leading-[1.03] tracking-tight sm:text-6xl lg:text-7xl">I turn good ideas into <em className="font-serif font-normal text-[#a37654]">memorable</em> experiences.</h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-[#686974]">Hello, I&apos;m <strong>VANDITH P KOTTARY</strong>—a multidisciplinary creative based in BANGALORE. I build warm, thoughtful identities, digital experiences, and visual stories.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a className="rounded-full bg-[#51535d] px-6 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-[#3e4049]" href="#work">View selected work</a>
            <a className="rounded-full border border-[#847c76] px-6 py-3 text-sm font-medium transition hover:bg-[#f8f5f0]" href="#about">More about me</a>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-4 rotate-3 rounded-[2rem] border border-[#f8f1e9]/80" />
          <img className="relative aspect-[4/5] w-full rounded-[1.7rem] object-cover shadow-2xl shadow-[#8d6d58]/20" src="rolls-royce.jpg" alt="Replace with a portrait of YOUR NAME" />
          <div className="absolute -bottom-5 -left-5 rounded-2xl bg-[#fbfaf6] px-5 py-4 shadow-lg">
            <p className="text-xs uppercase tracking-wider text-[#8b8c91]">Currently</p>
            <p className="mt-1 text-sm font-semibold">Available for select projects</p>
          </div>
        </div>
      </section>

      <section id="work" className="bg-[#fbfaf6] px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-11 flex flex-wrap items-end justify-between gap-4">
            <div><p className="text-xs font-semibold uppercase tracking-[.24em] text-[#9a7053]">Selected work</p><h2 className="mt-3 font-['Oswald'] text-4xl md:text-5xl">A few recent stories.</h2></div>
            <a className="text-sm font-semibold underline decoration-[#a37654] underline-offset-4" href="#contact">See all projects →</a>
          </div>
          <div className="grid gap-7 md:grid-cols-3">
            {work.map((project) => <article className="group" key={project.title}>
              <div className="overflow-hidden rounded-2xl bg-[#e8ddd3]"><img className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105" src={project.image} alt={project.title} /></div>
              <h3 className="mt-4 text-lg font-semibold">{project.title}</h3><p className="mt-1 text-sm text-[#777984]">{project.type}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-2 md:px-10 md:py-28">
        <div><p className="text-xs font-semibold uppercase tracking-[.24em] text-[#9a7053]">About me</p><h2 className="mt-3 font-['Oswald'] text-4xl leading-tight md:text-5xl">Curious by nature.<br />Intentional by craft.</h2></div>
        <div className="space-y-6 text-base leading-7 text-[#62636d]"><p>I&apos;m driven by the small details that make a piece of work feel human. My approach blends strategy, culture, and a strong visual point of view.</p><p>I partner with people and brands who want to make something honest, useful, and hard to forget.</p><div className="grid grid-cols-2 gap-5 pt-4 text-sm text-[#3e414c]"><div><p className="font-semibold">Services</p><p className="mt-1 text-[#777984]">Branding, art direction, web design</p></div><div><p className="font-semibold">Based in</p><p className="mt-1 text-[#777984]">YOUR CITY · Working worldwide</p></div></div></div>
      </section>

      <footer id="contact" className="mx-4 mb-4 rounded-[1.7rem] bg-[#51535d] px-6 py-16 text-center text-white md:mx-8 md:py-20">
        <p className="text-xs font-semibold uppercase tracking-[.24em] text-[#d9bda7]">Have a project in mind?</p>
        <h2 className="mx-auto mt-4 max-w-2xl font-['Oswald'] text-4xl leading-tight md:text-6xl">Let&apos;s make something beautiful together.</h2>
        <a className="mt-8 inline-block rounded-full bg-[#fbfaf6] px-7 py-3 text-sm font-semibold text-[#454750] transition hover:bg-[#e8d9cb]" href="mailto:hello@yourname.com">hello@yourname.com</a>
        <div className="mt-14 flex justify-center gap-5 text-sm text-[#dbd8d5]"><a href="#home">Instagram</a><a href="#home">LinkedIn</a><a href="#home">Behance</a></div>
      </footer>
    </main>
  );
}
  */
 /*
export default function PortfolioHome() {
  return (
    <main className="min-h-screen border-l-4 border-[#b1c8dc] bg-[#211f20] px-5 py-4 font-sans text-white md:px-12 md:py-8">
      <nav className="mx-auto flex max-w-5xl items-center justify-between">
        <a href="#home" className="text-sm font-bold tracking-tight">
         VANDITH P KOTTARY
        </a>

        <div className="hidden gap-6 text-xs text-[#d4d1d2] sm:flex">
          <a className="text-white" href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#work">Work</a>
        </div>

        <a
          href="https://github.com"
          aria-label="GitHub"
          className="grid h-8 w-8 place-items-center rounded-full bg-white text-lg font-bold text-[#211f20]"
        >
          ⌘
        </a>
      </nav>

      <section
        id="home"
        className="mx-auto grid max-w-5xl gap-12 py-14 md:grid-cols-2 md:items-center md:py-16"
      >
        <div className="md:pl-3">
          <p className="mb-2 text-sm text-[#d8d4d5]">
            Hello, I&apos;m VANDITH P KOTTARY,
          </p>

          <h1 className="text-5xl font-extrabold leading-[.96] tracking-tight text-[#b1c8dc] md:text-6xl">
            Data
            <br />
            Engineer
          </h1>

          <a
            href="#contact"
            className="mt-4 inline-block border-b-2 border-white pb-0.5 text-xs font-bold"
          >
            Contact Me
          </a>
        </div>

        <div className="mx-auto w-full max-w-xs overflow-hidden rounded-[18px] bg-[#aabfd1] md:mr-0">
          <img
            src="/profiles.jpg"
            alt="profile image"
            className="aspect-[4/5] w-full object-cover object-top"
          />
        </div>
      </section>

      <section id="about" className="mx-auto max-w-5xl pb-9">
        <div className="flex items-end gap-4">
          <h2 className="text-3xl font-extrabold text-[#b1c8dc]">
            about
          </h2>
          <div className="mb-1 h-px flex-1 bg-[#9ab3c6]" />
        </div>

        <p className="mt-4 max-w-3xl pl-5 text-xs leading-5 text-[#d5d1d2] md:pl-16">
          I&apos;m a full stack developer who enjoys building useful, fast,
          and beautiful web experiences. I turn ideas into simple digital
          products.
        </p>
      </section>

      <section
        id="work"
        className="mx-auto grid max-w-5xl gap-6 border-t border-[#363334] pt-7 text-center sm:grid-cols-3"
      >
        <Skill title="Front-End" detail="60+ Hours Experience" />
        <Skill title="Python" detail="4 Years Experience" />
        <Skill title="Machine Learning" detail="120+ Hours Experience" />
      </section>

      <footer
        id="contact"
        className="mx-auto max-w-5xl py-9 text-center text-xs text-[#aaa5a6]"
      >
        <a href="mailto:hello@yourname.com">vandithkottary07@gmail.com</a>
      </footer>
    </main>
  );
}

function Skill({ title, detail }) {
  return (
    <div>
      <h3 className="text-base font-bold text-[#e2dfe0]">{title}</h3>
      <p className="mt-1 text-[9px] text-[#aaa5a6]">{detail}</p>
    </div>
  );
}
*/

// import React from "react";
// import Image from "next/image";
// import ProductCard from "./ProductCard";
// export default function home(){
//   return(
//     <>
//      <ProductCard />
//     </>
//   )
// }
//Routing in next js : Link -> page
/*
import React from "react";
import FetchData from "./FetchData";
export default function Home(){
  return(
    <>
     <FetchData />
    </>
  )
}
  */
/*
import Navbar from "../app/components/Navbar";
import UserDetails from "../app/components/UserDetails";
import {useState} from "react";
export default function Home() {
  const[name,setName] = useState("VANDITH P KOTTARY");
  return(
    <div>
      <h1>Welcome to the Home Page</h1>
      <p>Thisis the content of the Home Page</p>
      <Navbar/>
      <UserDetails/>
    </div>

  );
}
  */
 /*
 import FetchData from "./FetchData";
 export default function page(){
  return(
    <>
    <FetchData/>
    </>
  );
 }
  */
export default function page() {
  const [message, setMessage] = useState("")
  const [chat, setChat] = useState([])
  const [loading, setLoading] = useState(false)

  async function sendMessage() {
    if (!message.trim() || loading) return
    const userMessage = message

    setChat(prev => [
      ...prev,
      { sender: "You", text: userMessage }
    ])

    setMessage("")
    setLoading(true)

    try {
      const response = await fetch("/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: userMessage
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "API request failed")
      }

      setChat(prev => [
        ...prev,
        { sender: "Bot", text: data.reply }
      ])
    } catch (error) {
      console.log(error)

      setChat(prev => [
        ...prev,
        { sender: "Bot", text: error.message || "Something went wrong!" }
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 p-3 text-slate-900 sm:p-6">
      <section className="mx-auto flex h-[calc(100dvh-1.5rem)] min-h-[32rem] max-h-[52rem] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5 sm:h-[calc(100dvh-3rem)]">
        <header className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-7">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-indigo-600 text-lg font-bold text-white" aria-hidden="true">
              AI
            </div>
            <div>
              <h1 className="font-semibold tracking-tight">My AI Assistant</h1>
              <p className="mt-0.5 text-xs text-slate-500">Ask me anything</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            Online
          </span>
        </header>

        <div
          className="flex-1 space-y-5 overflow-y-auto bg-slate-50/70 px-4 py-6 sm:px-8 sm:py-8"
          role="log"
          aria-live="polite"
          aria-label="Chat messages"
        >
          {chat.length === 0 ? (
            <div className="flex h-full min-h-64 flex-col items-center justify-center text-center">
              <div className="mb-5 grid h-16 w-16 place-items-center rounded-3xl bg-indigo-100 text-2xl text-indigo-700" aria-hidden="true">
                ✦
              </div>
              <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">How can I help you today?</h2>
              <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                Send a message to start a conversation with your AI assistant.
              </p>
            </div>
          ) : (
            chat.map((item, index) => {
              const isUser = item.sender === "You"

              return (
                <div key={`${item.sender}-${index}`} className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[85%] sm:max-w-[75%] ${isUser ? "items-end" : "items-start"} flex flex-col`}>
                    <span className="mb-1.5 px-1 text-xs font-medium text-slate-500">
                      {isUser ? "You" : "Assistant"}
                    </span>
                    <p className={`whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm leading-6 shadow-sm ${
                      isUser
                        ? "rounded-br-md bg-indigo-600 text-white"
                        : "rounded-bl-md border border-slate-200 bg-white text-slate-700"
                    }`}>
                      {item.text}
                    </p>
                  </div>
                </div>
              )
            })
          )}
          {loading && (
            <div className="flex justify-start">
              <p className="rounded-2xl rounded-bl-md border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500 shadow-sm">
                Assistant is typing...
              </p>
            </div>
          )}
        </div>

        <form
          className="border-t border-slate-100 bg-white p-4 sm:px-7 sm:py-5"
          onSubmit={(event) => {
            event.preventDefault()
            sendMessage()
          }}
        >
          <label className="sr-only" htmlFor="chat-message">Type your message</label>
          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-2 pl-4 transition focus-within:border-indigo-400 focus-within:ring-4 focus-within:ring-indigo-100">
            <input
              id="chat-message"
              type="text"
              placeholder="Type your message..."
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              disabled={loading}
              className="min-w-0 flex-1 bg-transparent py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 disabled:cursor-not-allowed"
            />
            <button
              type="submit"
              disabled={!message.trim() || loading}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              Send
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                <path d="M3.5 10h13m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
          <p className="mt-3 text-center text-xs text-slate-400">AI responses can be inaccurate. Check important information.</p>
        </form>
      </section>
    </main>
  )
}
