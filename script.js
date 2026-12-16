(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const fallback = {
    brideName:"Aarohi", groomName:"Arjun",
    brideFullName:"Aarohi Sharma", groomFullName:"Arjun Mehta",
    brideFamily:"Daughter of the Sharma family", groomFamily:"Son of the Mehta family",
    date:"2027-02-18T19:00:00+05:30", dateLabel:"18 · FEBRUARY · 2027",
    cityLabel:"UDAIPUR · RAJASTHAN",
    welcomeMessage:"With the blessings of our families, we invite you to be part of a celebration filled with love, laughter and cherished memories.",
    venueName:"The Royal Palace", venueAddress:"Lake Pichola, Udaipur, Rajasthan, India",
    venueDate:"18 February 2027 · 7:00 PM onwards",
    mapUrl:"https://maps.google.com/?q=Lake+Pichola+Udaipur",
    rsvpUrl:"https://wa.me/910000000000?text=We%20would%20love%20to%20attend",
    bridePhoto:"https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=85",
    groomPhoto:"https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=900&q=85",
    heroImage:"https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2200&q=90",
    coupleBackground:"https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=2000&q=85",
    eventsBackground:"https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=2000&q=85",
    venueBackground:"https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=2200&q=90",
    musicUrl:"",
    events:[
      {name:"Mehendi",date:"17 February 2027",time:"11:00 AM onwards",place:"Garden Courtyard",description:"An afternoon of colour, music and beautiful traditions."},
      {name:"Sangeet",date:"17 February 2027",time:"7:00 PM onwards",place:"The Grand Ballroom",description:"An evening filled with music, dance and celebration."},
      {name:"Wedding Ceremony",date:"18 February 2027",time:"7:00 PM onwards",place:"Royal Mandap",description:"Join us as we begin our forever together."},
      {name:"Reception",date:"19 February 2027",time:"8:00 PM onwards",place:"Palace Lawns",description:"Celebrate, dine and make memories with us."}
    ]
  };

  function slugFromPath() {
    const parts = location.pathname.split("/").filter(Boolean);
    return parts[0] === "wedding" && parts[1] ? parts[1] : (parts[0] || "demo");
  }
  async function loadConfig() {
    const slug = slugFromPath();
    try {
      const response = await fetch(`/clients/${encodeURIComponent(slug)}.json`, {cache:"no-store"});
      if (!response.ok) throw new Error("No client config found");
      return {...fallback, ...await response.json()};
    } catch (err) {
      if (slug !== "demo") console.warn(`No config for "${slug}". Showing demo invitation.`);
      return fallback;
    }
  }
  function setText(id, value) { if (value !== undefined && value !== null) $(id).textContent = value; }
  function setImage(id, value) { if (value) $(id).src = value; }
  function applyConfig(c) {
    document.title = `${c.brideName} & ${c.groomName} | ACH Invites`;
    setText("brideName",c.brideName); setText("groomName",c.groomName);
    setText("brideFullName",c.brideFullName); setText("groomFullName",c.groomFullName);
    setText("brideFamily",c.brideFamily); setText("groomFamily",c.groomFamily);
    setText("heroDate",c.dateLabel); setText("heroVenue",c.cityLabel);
    setText("welcomeMessage",c.welcomeMessage); setText("venueName",c.venueName);
    setText("venueAddress",c.venueAddress); setText("venueDate",c.venueDate);
    setText("closingNames",`${c.brideName} & ${c.groomName}`);
    setImage("bridePhoto",c.bridePhoto); setImage("groomPhoto",c.groomPhoto);
    document.querySelector(".hero-bg").style.backgroundImage = `url("${c.heroImage}")`;
    document.querySelector(".couple-back").style.backgroundImage = `url("${c.coupleBackground}")`;
    document.querySelector(".events-bg").style.backgroundImage = `url("${c.eventsBackground}")`;
    document.querySelector(".venue-bg").style.backgroundImage = `url("${c.venueBackground}")`;
    $("mapLink").href = c.mapUrl || "#";
    $("rsvpLink").href = c.rsvpUrl || "#";
    if (c.musicUrl) { $("weddingAudio").src = c.musicUrl; $("musicHint").classList.add("show"); }
    renderEvents(c.events || []);
    startCountdown(c.date);
  }
  function renderEvents(events) {
    const list = $("eventList");
    list.replaceChildren();
    events.forEach((event,index) => {
      const card = document.createElement("article");
      card.className = "event-card reveal";
      const number = document.createElement("span"); number.className = "event-number"; number.textContent = `0${index+1}`;
      const title = document.createElement("h3"); title.textContent = event.name || "Celebration";
      const date = document.createElement("p"); date.textContent = event.date || "";
      const time = document.createElement("p"); time.className = "event-time"; time.textContent = event.time || "";
      const place = document.createElement("p"); place.textContent = event.place || "";
      const desc = document.createElement("p"); desc.textContent = event.description || "";
      card.append(number,title,date,time,place,desc); list.append(card);
    });
  }
  function startCountdown(dateValue) {
    const target = new Date(dateValue).getTime();
    if (!Number.isFinite(target)) return;
    const tick = () => {
      let distance = target - Date.now();
      if (distance <= 0) { setText("countdownCaption","Today is the beginning of forever"); ["days","hours","minutes","seconds"].forEach(id=>setText(id,"00")); return; }
      const values = {days:Math.floor(distance/86400000),hours:Math.floor(distance%86400000/3600000),minutes:Math.floor(distance%3600000/60000),seconds:Math.floor(distance%60000/1000)};
      Object.entries(values).forEach(([id,val])=>setText(id,String(val).padStart(2,"0")));
    };
    tick(); setInterval(tick,1000);
  }
  function initReveal() {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
    }),{threshold:.12});
    document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
  }
  function initParallax() {
    const items = [...document.querySelectorAll(".parallax-bg")];
    let busy = false;
    const update = () => {
      const y = window.scrollY;
      items.forEach(el => {
        const speed = Number(el.dataset.speed || .12);
        const parent = el.parentElement;
        const rect = parent.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < innerHeight) {
          const offset = (rect.top + rect.height/2 - innerHeight/2) * speed;
          el.style.transform = `translate3d(0,${offset}px,0) scale(1.08)`;
        }
      });
      busy = false;
    };
    window.addEventListener("scroll",()=>{if(!busy){requestAnimationFrame(update);busy=true;}},{passive:true});
    update();
  }
  function initTilt() {
    if (!matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    document.querySelectorAll(".tilt-card").forEach(card => {
      card.addEventListener("mousemove",e=>{
        const r=card.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
        card.style.transform=`perspective(900px) rotateY(${x*7}deg) rotateX(${-y*7}deg)`;
      });
      card.addEventListener("mouseleave",()=>card.style.transform="perspective(900px) rotateY(0) rotateX(0)");
    });
  }
  function initPetals() {
    const host=document.querySelector(".floating-petals");
    for(let i=0;i<18;i++){
      const p=document.createElement("i");p.className="petal";
      p.style.left=`${Math.random()*100}%`;p.style.animationDuration=`${10+Math.random()*14}s`;
      p.style.animationDelay=`-${Math.random()*20}s`;p.style.setProperty("--drift",`${-80+Math.random()*160}px`);
      p.style.opacity=String(.25+Math.random()*.5);host.append(p);
    }
  }
  function initMusic() {
    const audio=$("weddingAudio"),button=$("musicToggle");
    button.addEventListener("click",async()=>{
      if(!audio.src){$("musicHint").textContent="Add a musicUrl in this client's JSON file";$("musicHint").classList.add("show");return;}
      try{
        if(audio.paused){await audio.play();button.classList.add("playing");button.querySelector(".music-label").textContent="Pause";}
        else{audio.pause();button.classList.remove("playing");button.querySelector(".music-label").textContent="Music";}
      }catch(e){console.warn("Music playback was blocked by the browser.",e);}
    });
  }
  async function init(){
    const config=await loadConfig();applyConfig(config);
    initReveal();initParallax();initTilt();initPetals();initMusic();
    $("invitation").classList.remove("is-loading");
    setTimeout(()=>$("loader").classList.add("done"),450);
  }
  document.addEventListener("DOMContentLoaded",init);
})();