
const defaultProfile = {
  name: "VINZZ REY",
  role: "IT ENTHUSIAST",
  description: "Welcome to my digital world. I love technology, programming, creative design, and exploring the world of digital development.",
  about: "Saya adalah seseorang yang memiliki ketertarikan terhadap dunia teknologi informasi. Saya senang mempelajari programming, web development, desain digital, dan membangun project kreatif.",
  age: "15 Tahun",
  location: "Indonesia",
  status: "Available",
  whatsapp: "6281234567890",
  roles: [
    "WEB DEVELOPER",
    "PROGRAMMER",
    "IT ENTHUSIAST",
    "CREATIVE DESIGNER"
  ],
  social: [
    { name: "Instagram", url: "https://instagram.com/" },
    { name: "GitHub", url: "https://github.com/" },
    { name: "TikTok", url: "https://tiktok.com/" }
  ],
  skills: [
    { icon: "⌨", name: "HTML", description: "Website structure and development.", level: 90 },
    { icon: "✦", name: "CSS", description: "Modern UI and responsive design.", level: 85 },
    { icon: "JS", name: "JavaScript", description: "Interactive website functionality.", level: 75 },
    { icon: "◇", name: "UI DESIGN", description: "Creative and modern interfaces.", level: 80 },
    { icon: "⌘", name: "TECHNOLOGY", description: "Exploring digital technology.", level: 85 },
    { icon: "⚡", name: "PROBLEM SOLVING", description: "Learning and solving challenges.", level: 75 }
  ],
  services: [
    { icon: "🌐", name: "Website Development", description: "Building modern, responsive, and attractive websites." },
    { icon: "🎨", name: "UI/UX Design", description: "Creating beautiful and comfortable user interfaces." },
    { icon: "💻", name: "Web Customization", description: "Customizing website appearance and functionality." }
  ],
  statistics: {
    projects: "25+",
    clients: "15+",
    experience: "02+"
  }
};

async function loadProfile() {
  try {
    const response = await fetch("data.json");
    if (!response.ok) throw new Error("JSON unavailable");
    const data = await response.json();
    return { ...defaultProfile, ...data };
  } catch (error) {
    console.warn("Using default profile:", error);
    return defaultProfile;
  }
}

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = value;
}

function renderProfile(data) {
  setText("profileName", data.name);
  setText("cardName", data.name);
  setText("cardRole", data.role);
  setText("heroDescription", data.description);
  setText("aboutDescription", data.about);
  setText("footerName", data.name);

  const details = document.getElementById("details");
  details.innerHTML = "";

  [
    `⌁ ${data.age}`,
    `⌖ ${data.location}`,
    `● ${data.status}`
  ].forEach(item => {
    const span = document.createElement("span");
    span.textContent = item;
    details.appendChild(span);
  });

  const socials = document.getElementById("socials");
  socials.innerHTML = "";

  data.social.forEach(item => {
    const a = document.createElement("a");
    a.textContent = item.name + " ↗";
    a.href = item.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    socials.appendChild(a);
  });

  const skillsGrid = document.getElementById("skillsGrid");
  skillsGrid.innerHTML = "";

  data.skills.forEach(skill => {
    const card = document.createElement("div");
    card.className = "skill-card";

    const level = Math.max(0, Math.min(100, Number(skill.level) || 0));

    card.innerHTML = `
      <div class="skill-icon"></div>
      <h3></h3>
      <p></p>
      <div class="skill-bar">
        <div class="skill-progress" style="width:${level}%"></div>
      </div>
    `;

    card.querySelector(".skill-icon").textContent = skill.icon;
    card.querySelector("h3").textContent = skill.name;
    card.querySelector("p").textContent = skill.description;

    skillsGrid.appendChild(card);
  });

  const servicesGrid = document.getElementById("servicesGrid");
  servicesGrid.innerHTML = "";

  data.services.forEach(service => {
    const card = document.createElement("div");
    card.className = "service-card";

    const icon = document.createElement("div");
    icon.className = "service-icon";
    icon.textContent = service.icon;

    const title = document.createElement("h3");
    title.textContent = service.name;

    const description = document.createElement("p");
    description.textContent = service.description;

    card.append(icon, title, description);
    servicesGrid.appendChild(card);
  });

  setText("projectsCount", data.statistics.projects);
  setText("clientsCount", data.statistics.clients);
  setText("experienceCount", data.statistics.experience);

  const whatsapp = document.getElementById("whatsappButton");
  const number = String(data.whatsapp).replace(/\D/g, "");

  whatsapp.href = "https://wa.me/" + number +
    "?text=" + encodeURIComponent("Halo, saya tertarik dengan layanan Anda!");

  document.title = data.name + " | Pink.exe";
}

// Typing animation
function startTyping(roles) {
  const element = document.getElementById("typing");
  if (!element || !roles.length) return;

  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function type() {
    const word = roles[roleIndex];

    element.textContent = word.substring(0, charIndex);

    if (!deleting) {
      charIndex++;
      if (charIndex > word.length) {
        deleting = true;
        setTimeout(type, 1400);
        return;
      }
    } else {
      charIndex--;
      if (charIndex < 0) {
        deleting = false;
        charIndex = 0;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }

    setTimeout(type, deleting ? 45 : 90);
  }

  type();
}

// Digital particles
function initParticles() {
  const canvas = document.getElementById("particles");
  const ctx = canvas.getContext("2d");

  let particles = [];
  let width = 0;
  let height = 0;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;

    particles = Array.from({ length: 45 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2 + 1,
      speed: Math.random() * 0.5 + 0.2
    }));
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach(p => {
      p.y -= p.speed;

      if (p.y < 0) {
        p.y = height;
        p.x = Math.random() * width;
      }

      ctx.fillStyle = "rgba(255,54,185,0.6)";
      ctx.shadowBlur = 12;
      ctx.shadowColor = "#ff36b9";
      ctx.fillRect(p.x, p.y, p.size, p.size);
    });

    ctx.shadowBlur = 0;
    requestAnimationFrame(animate);
  }

  window.addEventListener("resize", resize);
  resize();
  animate();
}

document.getElementById("year").textContent = new Date().getFullYear();

loadProfile().then(data => {
  renderProfile(data);
  startTyping(data.roles);
});

initParticles();
