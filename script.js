const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const yearEl = document.getElementById("year");

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
    });
  });
}

// Tampilkan elemen yang masuk ke layar agar konten sesudah intro terlihat.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });
document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

// Efek mengetik di bagian pembuka.
const typingTarget = document.getElementById("typingText");
if (typingTarget) {
  const roles = ["TKJ Student", "Vocational School Student", "Tech Enthusiast"];
  let roleIndex = 0;
  let characterIndex = 0;
  let deleting = false;
  const typeNext = () => {
    const role = roles[roleIndex];
    typingTarget.textContent = role.slice(0, characterIndex);
    let delay;
    if (!deleting && characterIndex < role.length) {
      characterIndex++;
      delay = 145;
    } else if (!deleting) {
      deleting = true;
      delay = 1900;
    } else if (characterIndex > 0) {
      characterIndex--;
      delay = 85;
    } else {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 400;
    }
    window.setTimeout(typeNext, delay);
  };
  typeNext();
}

// Tombol bukti proyek membuka foto dokumentasi di lightbox.
const proofLightbox = document.getElementById("lightbox");
const proofImage = document.getElementById("lightboxImg");
const proofCaption = document.getElementById("lightboxCaption");
const proofPhotos = Array.from(document.querySelectorAll(".polaroid-card"));

document.querySelectorAll(".proof-link").forEach((button) => {
  button.addEventListener("click", () => {
    const photoCard = proofPhotos[Number(button.dataset.proof)];
    const photo = photoCard?.querySelector("img");
    if (!photo || !proofLightbox || !proofImage) return;
    proofImage.src = photo.currentSrc || photo.src;
    proofImage.alt = photo.alt || "Foto dokumentasi proyek";
    if (proofCaption) proofCaption.textContent = photoCard.dataset.caption || "Foto dokumentasi proyek";
    proofLightbox.classList.add("open");
  });
});

proofPhotos.forEach((photoCard) => {
  photoCard.addEventListener("click", () => {
    const photo = photoCard.querySelector("img");
    if (!photo || !proofLightbox || !proofImage) return;
    photoCard.classList.remove("is-shaking");
    void photoCard.offsetWidth;
    photoCard.classList.add("is-shaking");
    window.setTimeout(() => {
      proofImage.src = photo.currentSrc || photo.src;
      proofImage.alt = photo.alt || "Foto dokumentasi proyek";
      if (proofCaption) proofCaption.textContent = photoCard.dataset.caption || "Foto dokumentasi proyek";
      proofLightbox.classList.add("open");
      photoCard.classList.remove("is-shaking");
    }, 420);
  });
});

document.getElementById("closeLightbox")?.addEventListener("click", () => {
  proofLightbox?.classList.remove("open");
});
proofLightbox?.addEventListener("click", (event) => {
  if (event.target === proofLightbox) proofLightbox.classList.remove("open");
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") proofLightbox?.classList.remove("open");
});

// Animasi intro: bintang berkelip dan meteor melintas
(() => {
  const overlay = document.getElementById("lightning-intro");
  const canvas = document.getElementById("lightning-canvas");
  const progressBar = document.getElementById("introProgress");
  const skipButton = document.getElementById("skipIntro");
  if (!overlay || !canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  let width = 0;
  let height = 0;
  let stars = [];
  let meteors = [];
  let progress = 0;
  let finished = false;
  let animationFrame;

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    stars = Array.from({ length: Math.max(55, Math.floor((width * height) / 9500)) }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 0.6 + Math.random() * 1.3,
      phase: Math.random() * Math.PI * 2,
      speed: 0.7 + Math.random() * 1.8,
    }));
  }

  function spawnMeteor() {
    const startX = Math.random() * width * 1.15;
    const startY = -30 - Math.random() * height * 0.35;
    meteors.push({
      x: startX,
      y: startY,
      vx: -2.2 - Math.random() * 2.8,
      vy: 4.2 + Math.random() * 4,
      length: 75 + Math.random() * 125,
      life: 1,
    });
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    const now = performance.now() / 1000;
    stars.forEach((star) => {
      const opacity = 0.25 + (Math.sin(now * star.speed + star.phase) + 1) * 0.3;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(191, 219, 254, ${opacity})`;
      ctx.fill();
    });
    meteors.forEach((meteor) => {
      const tailX = meteor.x - meteor.vx * meteor.length / meteor.vy;
      const tailY = meteor.y - meteor.length;
      const gradient = ctx.createLinearGradient(meteor.x, meteor.y, tailX, tailY);
      gradient.addColorStop(0, `rgba(224, 242, 254, ${meteor.life})`);
      gradient.addColorStop(0.18, `rgba(56, 189, 248, ${meteor.life * 0.8})`);
      gradient.addColorStop(1, "rgba(56, 189, 248, 0)");
      ctx.beginPath();
      ctx.moveTo(meteor.x, meteor.y);
      ctx.lineTo(tailX, tailY);
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      ctx.shadowColor = "#38bdf8";
      ctx.shadowBlur = 12;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(meteor.x, meteor.y, 2.3, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(224, 242, 254, ${meteor.life})`;
      ctx.fill();
      meteor.x += meteor.vx;
      meteor.y += meteor.vy;
      meteor.life -= 0.008;
    });
    meteors = meteors.filter((meteor) => meteor.life > 0 && meteor.y < height + 160);
    animationFrame = requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener("resize", resize);
  spawnMeteor();
  draw();
  const meteorTimer = window.setInterval(spawnMeteor, 650);
  const progressTimer = window.setInterval(() => {
    progress += 2.5;
    if (progressBar) progressBar.style.width = `${Math.min(progress, 100)}%`;
    if (progress >= 100) finish();
  }, 120);

  function finish() {
    if (finished) return;
    finished = true;
    clearInterval(meteorTimer);
    clearInterval(progressTimer);
    window.removeEventListener("resize", resize);
    overlay.classList.add("hide");
    window.setTimeout(() => cancelAnimationFrame(animationFrame), 800);
  }

  skipButton?.addEventListener("click", finish);
})();

// Komentar dan foto profil disimpan di browser pengunjung.
(() => {
  const form = document.getElementById("commentForm");
  const nameInput = document.getElementById("commentName");
  const textInput = document.getElementById("commentText");
  const photoInput = document.getElementById("avatarInput");
  const photoPreview = document.getElementById("avatarPreview");
  const photoPlaceholder = document.getElementById("avatarPlaceholder");
  const list = document.getElementById("commentList");
  const count = document.getElementById("commentCount");
  if (!form || !textInput || !list || !count) return;

  const storageKey = "portfolio_comments_v1";
  const maxPhotoSize = 2 * 1024 * 1024;
  let avatarData = "";
  let comments = [];
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
    if (Array.isArray(saved)) comments = saved;
  } catch {
    comments = [];
  }

  function renderComments() {
    count.textContent = String(comments.length);
    list.replaceChildren();
    if (comments.length === 0) {
      const empty = document.createElement("p");
      empty.className = "comment-empty";
      empty.textContent = "Belum ada komentar. Jadilah yang pertama!";
      list.appendChild(empty);
      return;
    }

    comments.forEach((comment) => {
      const item = document.createElement("article");
      item.className = "comment-item";
      const user = document.createElement("div");
      user.className = "comment-user";
      if (comment.avatar) {
        const avatar = document.createElement("img");
        avatar.src = comment.avatar;
        avatar.alt = `Foto profil ${comment.name || "Pengunjung"}`;
        avatar.className = "comment-avatar";
        user.appendChild(avatar);
      } else {
        const placeholder = document.createElement("div");
        placeholder.className = "avatar-placeholder comment-avatar-placeholder";
        placeholder.textContent = "👤";
        user.appendChild(placeholder);
      }
      const details = document.createElement("div");
      const username = document.createElement("h4");
      username.textContent = comment.name || "Pengunjung";
      const message = document.createElement("p");
      message.textContent = comment.text || "";
      details.append(username, message);
      user.appendChild(details);
      const time = document.createElement("span");
      time.className = "comment-time";
      time.textContent = comment.time || "Baru saja";
      item.append(user, time);
      list.appendChild(item);
    });
  }

  function makeSmallAvatar(file) {
    return new Promise((resolve, reject) => {
      const sourceUrl = URL.createObjectURL(file);
      const image = new Image();
      image.onload = () => {
        const size = 320;
        const scale = Math.min(size / image.width, size / image.height, 1);
        const width = Math.max(1, Math.round(image.width * scale));
        const height = Math.max(1, Math.round(image.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        canvas.getContext("2d").drawImage(image, 0, 0, width, height);
        canvas.toBlob((blob) => {
          URL.revokeObjectURL(sourceUrl);
          if (!blob) return reject(new Error("Foto tidak dapat diproses."));
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = () => reject(new Error("Foto tidak dapat dibaca."));
          reader.readAsDataURL(blob);
        }, "image/jpeg", 0.78);
      };
      image.onerror = () => {
        URL.revokeObjectURL(sourceUrl);
        reject(new Error("File foto tidak dapat dibuka."));
      };
      image.src = sourceUrl;
    });
  }

  photoInput?.addEventListener("change", async () => {
    const file = photoInput.files?.[0];
    if (!file) return;
    if (!/^image\/(png|jpeg|webp)$/.test(file.type)) {
      alert("Pilih foto JPG, PNG, atau WEBP.");
      photoInput.value = "";
      return;
    }
    if (file.size > maxPhotoSize) {
      alert("Ukuran foto maksimal 2MB.");
      photoInput.value = "";
      return;
    }
    try {
      avatarData = await makeSmallAvatar(file);
      if (photoPreview) {
        photoPreview.src = avatarData;
        photoPreview.classList.remove("hidden");
      }
      photoPlaceholder?.classList.add("hidden");
    } catch (error) {
      avatarData = "";
      alert(error.message);
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = textInput.value.trim();
    if (!text) {
      textInput.focus();
      return;
    }
    const comment = {
      name: nameInput?.value.trim() || "Pengunjung",
      text,
      time: "Baru saja",
      avatar: avatarData,
    };
    const nextComments = [comment, ...comments];
    try {
      localStorage.setItem(storageKey, JSON.stringify(nextComments));
      comments = nextComments;
      renderComments();
      form.reset();
      avatarData = "";
      photoPreview?.classList.add("hidden");
      if (photoPreview) photoPreview.removeAttribute("src");
      photoPlaceholder?.classList.remove("hidden");
    } catch {
      alert("Komentar tidak tersimpan. Penyimpanan browser mungkin penuh; coba hapus foto atau komentar lama.");
    }
  });

  renderComments();
})();

// Setiap klik menampilkan satu benda langit secara bergiliran.
const cosmicSequence = ["sun", "star", "planet", "earth"];
let cosmicSequenceIndex = 0;
document.addEventListener("pointerdown", (event) => {
  if (event.button !== undefined && event.button !== 0) return;
  const type = cosmicSequence[cosmicSequenceIndex];
  cosmicSequenceIndex = (cosmicSequenceIndex + 1) % cosmicSequence.length;
  const burst = document.createElement("span");
  burst.className = "click-cosmos-burst";
  burst.style.left = `${event.clientX}px`;
  burst.style.top = `${event.clientY}px`;
  const object = document.createElement("span");
  object.className = `click-cosmos-object cosmos-${type}`;
  if (type === "star") object.textContent = "\u2726";
  burst.appendChild(object);
  document.body.appendChild(burst);
  window.setTimeout(() => burst.remove(), 950);
}, { passive: true });