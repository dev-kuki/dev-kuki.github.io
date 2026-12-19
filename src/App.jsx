import { useRef, useState } from "react";
import { FiVolume2, FiVolumeX } from "react-icons/fi";
import { profile, socials, quick, posts, comments } from "./config.js";

const TABS = ["home", "posts", "comments", "socials"];

function SocialTile({ s }) {
  const [copied, setCopied] = useState(false);
  const Icon = s.icon;
  const body = (
    <>
      <span className="tile-icon" style={{ background: s.color }}><Icon /></span>
      <span className="tile-text">
        <b>{s.name}</b>
        <small>{copied ? "copied!" : s.handle}{s.copy && !copied ? " (click to copy)" : ""}</small>
      </span>
    </>
  );
  if (s.copy) {
    return (
      <button className="tile" onClick={() => { navigator.clipboard?.writeText(s.copy); setCopied(true); setTimeout(() => setCopied(false), 1500); }}>
        {body}
      </button>
    );
  }
  return <a className="tile" href={s.url || undefined} target="_blank" rel="noreferrer">{body}</a>;
}

function Empty({ text }) { return <p className="empty">{text}</p>; }

export default function App() {
  const [tab, setTab] = useState("socials");
  const [muted, setMuted] = useState(true);
  const video = useRef(null);

  const toggleSound = () => {
    const next = !muted;
    setMuted(next);
    if (video.current) { video.current.muted = next; video.current.play(); }
  };

  return (
    <>
      <video ref={video} className="bg" src="/background.mp4" autoPlay loop muted playsInline />
      <button className="sound" onClick={toggleSound} aria-label={muted ? "Unmute" : "Mute"}>
        {muted ? <FiVolumeX /> : <FiVolume2 />}
      </button>

      <main className="stage">
        <section className="card">
          <img className="avatar" src={profile.avatar} alt={profile.name} />
          <h1>{profile.name} <span className="badge">{profile.badge}</span></h1>
          <p className="meta"><i className="dot" />{profile.status}<span>{profile.visits} visits</span></p>

          <div className="quick">
            {socials.filter(s => quick.includes(s.name)).map(s => {
              const Icon = s.icon;
              return <a key={s.name} href={s.url || undefined} title={s.name} target="_blank" rel="noreferrer"><Icon /></a>;
            })}
          </div>

          <nav className="tabs" role="tablist">
            {TABS.map(t => (
              <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? "on" : ""} onClick={() => setTab(t)}>{t}</button>
            ))}
          </nav>

          <div className="panel" key={tab}>
            {tab === "home" && <p className="bio">{profile.bio}</p>}
            {tab === "posts" && (posts.length ? posts.map((p, i) => (
              <article key={i} className="post"><b>{p.title}</b><small>{p.date}</small><p>{p.body}</p></article>
            )) : <Empty text="No posts yet. Add one in src/config.js." />)}
            {tab === "comments" && (comments.length ? comments.map((c, i) => (
              <article key={i} className="post"><b>{c.author}</b><p>{c.text}</p></article>
            )) : <Empty text="No comments yet." />)}
            {tab === "socials" && (
              <>
                <h2>Find me</h2>
                <div className="grid">{socials.map(s => <SocialTile key={s.name} s={s} />)}</div>
              </>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
