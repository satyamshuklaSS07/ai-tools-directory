const tools = [
  { name: "Claude",            cat: "chatbot",  icon: "ti-message-chatbot", ic: "ic-purple", desc: "Anthropic ka advanced AI — writing, coding, analysis sab.",        url: "https://claude.ai",                        rating: 4.8 },
  { name: "ChatGPT",           cat: "chatbot",  icon: "ti-brand-openai",    ic: "ic-teal",   desc: "OpenAI ka flagship chatbot, GPT-4o powered. Sab se famous.",       url: "https://chat.openai.com",                  rating: 4.7 },
  { name: "Gemini",            cat: "chatbot",  icon: "ti-stars",           ic: "ic-blue",   desc: "Google ka AI — Search, Docs aur Gmail ke saath integrated.",        url: "https://gemini.google.com",                rating: 4.4 },
  { name: "Grok",              cat: "chatbot",  icon: "ti-bolt",            ic: "ic-amber",  desc: "xAI ka chatbot — real-time web access ke saath.",                   url: "https://grok.com",                         rating: 4.2 },
  { name: "Mistral",           cat: "chatbot",  icon: "ti-wind",            ic: "ic-purple", desc: "European open-source AI model — fast aur capable.",                 url: "https://mistral.ai",                       rating: 4.3 },
  { name: "Midjourney",        cat: "image",    icon: "ti-photo-ai",        ic: "ic-coral",  desc: "Text se stunning images — artistic aur photorealistic.",            url: "https://midjourney.com",                   rating: 4.9 },
  { name: "DALL·E 3",          cat: "image",    icon: "ti-palette",         ic: "ic-amber",  desc: "OpenAI ka image generator — creative illustrations.",               url: "https://openai.com/dall-e-3",              rating: 4.5 },
  { name: "Stable Diffusion",  cat: "image",    icon: "ti-brush",           ic: "ic-pink",   desc: "Open-source image AI — local ya cloud dono pe chalao.",             url: "https://stability.ai",                     rating: 4.4 },
  { name: "Adobe Firefly",     cat: "image",    icon: "ti-flame",           ic: "ic-coral",  desc: "Adobe ka AI image tool — commercial use ke liye safe.",             url: "https://firefly.adobe.com",                rating: 4.3 },
  { name: "GitHub Copilot",    cat: "code",     icon: "ti-code",            ic: "ic-teal",   desc: "IDE mein AI coding help — autocomplete aur suggestions.",           url: "https://github.com/features/copilot",      rating: 4.6 },
  { name: "Cursor",            cat: "code",     icon: "ti-terminal-2",      ic: "ic-purple", desc: "AI-first code editor — puri codebase samajhta hai.",                url: "https://cursor.sh",                        rating: 4.8 },
  { name: "Replit AI",         cat: "code",     icon: "ti-brand-replit",    ic: "ic-green",  desc: "Browser mein code likho aur AI se help lo.",                        url: "https://replit.com",                       rating: 4.2 },
  { name: "v0 by Vercel",      cat: "code",     icon: "ti-layout",          ic: "ic-blue",   desc: "Text se UI components generate karo instantly.",                    url: "https://v0.dev",                           rating: 4.5 },
  { name: "Perplexity",        cat: "research", icon: "ti-search",          ic: "ic-blue",   desc: "AI search engine — sources ke saath accurate answers.",             url: "https://perplexity.ai",                    rating: 4.7 },
  { name: "NotebookLM",        cat: "research", icon: "ti-notebook",        ic: "ic-teal",   desc: "Google ka research assistant — documents se insights.",             url: "https://notebooklm.google.com",            rating: 4.6 },
  { name: "Elicit",            cat: "research", icon: "ti-microscope",      ic: "ic-purple", desc: "Research papers analyze karo AI ki madad se.",                      url: "https://elicit.com",                       rating: 4.3 },
  { name: "Runway",            cat: "video",    icon: "ti-video",           ic: "ic-coral",  desc: "Text ya image se AI video generate karo.",                          url: "https://runwayml.com",                     rating: 4.5 },
  { name: "Sora",              cat: "video",    icon: "ti-movie",           ic: "ic-amber",  desc: "OpenAI ka video AI — realistic cinematic clips.",                   url: "https://sora.com",                         rating: 4.4 },
  { name: "Kling AI",          cat: "video",    icon: "ti-player-play",     ic: "ic-pink",   desc: "Chinese AI video tool — high quality output.",                      url: "https://klingai.com",                      rating: 4.3 },
  { name: "ElevenLabs",        cat: "audio",    icon: "ti-microphone",      ic: "ic-pink",   desc: "AI voice generator — realistic voice cloning.",                     url: "https://elevenlabs.io",                    rating: 4.8 },
  { name: "Suno",              cat: "audio",    icon: "ti-music",           ic: "ic-purple", desc: "Text se puri songs banao — lyrics aur melody dono.",                url: "https://suno.com",                         rating: 4.7 },
  { name: "Udio",              cat: "audio",    icon: "ti-headphones",      ic: "ic-teal",   desc: "AI music generator — professional quality tracks.",                 url: "https://udio.com",                         rating: 4.4 },
  { name: "Jasper",            cat: "writing",  icon: "ti-pencil",          ic: "ic-green",  desc: "Marketing copy aur content ke liye AI writing tool.",               url: "https://jasper.ai",                        rating: 4.3 },
  { name: "Copy.ai",           cat: "writing",  icon: "ti-writing",         ic: "ic-blue",   desc: "Sales copy, emails aur blogs ke liye AI assistant.",                url: "https://copy.ai",                          rating: 4.2 },
  { name: "Grammarly",         cat: "writing",  icon: "ti-abc",             ic: "ic-teal",   desc: "AI grammar checker aur writing improver.",                          url: "https://grammarly.com",                    rating: 4.6 },
];

const userRatings = {};
let currentFilter = 'all';

function starsHTML(id, baseRating) {
  const rating = userRatings[id] !== undefined ? userRatings[id] : baseRating;
  let html = '';
  for (let i = 1; i <= 5; i++) {
    const lit = i <= Math.round(rating) ? 'lit' : '';
    html += `<span class="star ${lit}" onclick="rate(event, '${id}', ${i})">★</span>`;
  }
  html += `<span class="rating-val">${rating.toFixed(1)}</span>`;
  return html;
}

function rate(e, id, val) {
  e.stopPropagation();
  userRatings[id] = val;
  render();
}

function setFilter(cat, btn) {
  currentFilter = cat;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  render();
}

function render() {
  const q = document.getElementById('search').value.toLowerCase();
  const filtered = tools.filter(t => {
    const matchCat = currentFilter === 'all' || t.cat === currentFilter;
    const matchQ = !q || t.name.toLowerCase().includes(q) || t.desc.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  document.getElementById('count').textContent = filtered.length + ' tools mil gaye';

  const grid = document.getElementById('grid');

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty"><i class="ti ti-mood-sad"></i>Koi tool nahi mila</div>`;
    return;
  }

  grid.innerHTML = filtered.map(t => `
    <div class="card" onclick="window.open('${t.url}', '_blank')">
      <div class="card-top">
        <div class="icon-circle ${t.ic}">
          <i class="ti ${t.icon}"></i>
        </div>
        <span class="card-name">${t.name}</span>
      </div>
      <p class="card-desc">${t.desc}</p>
      <div class="card-bottom">
        <div class="stars">${starsHTML(t.name, t.rating)}</div>
        <span class="badge badge-${t.cat}">${t.cat}</span>
      </div>
    </div>
  `).join('');
}

render();
