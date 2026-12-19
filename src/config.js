// Edit everything about your site here.
import { SiYoutube, SiSteam, SiDiscord, SiGithub, SiX, SiSpotify, SiTwitch } from "react-icons/si";
import { FiTarget, FiAward, FiMail } from "react-icons/fi";

export const profile = {
  name: "kuki",
  badge: "dev",
  avatar: "/avatar.jpg",
  status: "online",
  visits: 319,
  bio: "Thanks for stopping by. I build things and make videos about tech.",
};

export const socials = [
  { name: "YouTube", handle: "Kuki_tech", url: "https://youtube.com/@Kuki_tech", icon: SiYoutube, color: "#e5202f" },
  { name: "Steam", handle: "kuki0771", url: "https://steamcommunity.com/id/kuki0771", icon: SiSteam, color: "#2a3140" },
  { name: "Kovaaks", handle: "kuki0771", url: "", icon: FiTarget, color: "#d4501a" },
  { name: "Discord", handle: "kuki071", copy: "kuki071", icon: SiDiscord, color: "#5865f2" },
  { name: "GitHub", handle: "dev-kuki", url: "https://github.com/dev-kuki", icon: SiGithub, color: "#1c2128" },
  { name: "X / Twitter", handle: "@dev_kuki", url: "https://x.com/dev_kuki", icon: SiX, color: "#000" },
  { name: "Spotify", handle: "kuki", url: "", icon: SiSpotify, color: "#1db954" },
  { name: "Twitch", handle: "Kuki8598989", url: "https://twitch.tv/Kuki8598989", icon: SiTwitch, color: "#9146ff" },
  { name: "Medal", handle: "kuki578", url: "", icon: FiAward, color: "#222" },
  { name: "Email", handle: "tuta.io", url: "mailto:", icon: FiMail, color: "#7a1020" },
];

// Short icons shown in the header row of the card
export const quick = ["YouTube", "Steam", "Discord", "GitHub"];

export const posts = [];    // { title, date, body }
export const comments = []; // { author, text }
