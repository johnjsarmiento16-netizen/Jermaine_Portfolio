import React, { useEffect, useRef } from "react";
import "./App.css";

const App = () => {
  const typingRef = useRef(null);
  const musicRef = useRef(null);
  const petalsRef = useRef(null);

  useEffect(() => {
    const text = [
      "🎀 Aspiring IT Professional",
      "🌸 Kawaii & Coquette Style",
      "💻 Future Developer",
      "🧁 Soft Girl Aesthetic"
    ];

    let count = 0;
    let index = 0;

    function type() {
      if (count === text.length) count = 0;

      const current = text[count];
      const letter = current.slice(0, ++index);

      if (typingRef.current) {
        typingRef.current.textContent = letter;
      }

      if (letter.length === current.length) {
        count++;
        index = 0;
        setTimeout(type, 1500);
      } else {
        setTimeout(type, 90);
      }
    }

    type();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    });

    document.querySelectorAll(".hidden").forEach((el) => {
      observer.observe(el);
    });
  }, []);

  useEffect(() => {
    const petals = petalsRef.current;

    for (let i = 0; i < 50; i++) {
      const petal = document.createElement("div");
      petal.classList.add("petal");

      const emojis = ["🌸", "🎀", "💖", "✨"];
      petal.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];

      petal.style.left = Math.random() * 100 + "vw";
      petal.style.fontSize = Math.random() * 20 + 15 + "px";
      petal.style.animationDuration = Math.random() * 5 + 5 + "s";

      petals.appendChild(petal);
    }
  }, []);

  const playMusic = () => {
    if (musicRef.current.paused) {
      musicRef.current.play();
    } else {
      musicRef.current.pause();
    }
  };

  return (
    <div>
      <div className="petals" ref={petalsRef}></div>

      <div className="container">

        <div className="profile-card hidden">
          <img src="/pfp.jpg" alt="Profile" />
          <h1>🎀 John Jermaine Sarmiento 🎀</h1>
          <div className="typing" ref={typingRef}></div>
          <p className="location">📍 Norzagaray, Bulacan</p>
        </div>

        <div className="section hidden">
          <h2>🧁 About Me</h2>
          <p>
            I am John Jermaine Sarmiento, an aspiring IT professional with a strong passion
            for exploring my technical capabilities and continuously learning through
            hands-on experience. I enjoy working with technology, developing practical IT
            skills, and growing professionally in the IT industry.
          </p>

          <h3>🌸 Hobbies & Interests</h3>
          <ul>
            <li>🎮 Gaming</li>
            <li>🎬 Watching movies/TV series</li>
            <li>💻 Exploring technology</li>
            <li>🎀 Cute aesthetic designing</li>
          </ul>
        </div>

        <div className="section hidden">
          <h2>💖 Skills</h2>
          <ul>
            <li>💼 Microsoft Office (Word, Excel, PowerPoint, Outlook)</li>
            <li>🎨 Canva</li>
            <li>💻 Programming (Java, C#, Python, HTML)</li>
            <li>🛠 Troubleshooting hardware and software issues</li>
            <li>🗄 Database (SQL)</li>
            <li>⚙ Software installation and maintenance</li>
          </ul>
        </div>

        <div className="section hidden">
          <h2>🎓 Education</h2>
          <ul>
            <li>🏫 <b>Elementary:</b> Tiimoteo Policarpio Elementary School</li>
            <li>🏫 <b>Junior High School:</b> Academia de San Lorenza ala Inc.</li>
            <li>🏫 <b>Senior High School:</b> Academia de San Lorenza ala Inc. (STEM)</li>
            <li>🏫 <b>College:</b> STI College (Current)</li>
          </ul>
        </div>

        <div className="section hidden">
          <h2>💌 Contact</h2>
          <p>📧 johnjsarmiento@gmail.com</p>
          <p>📱 09854894928</p>
          <p>🏠 123 Poblacion Bigte Norzagaray, Bulacan</p>

          <a
            className="button"
            href="https://www.facebook.com/jersrmnt"
            target="_blank"
            rel="noreferrer"
          >
            💖 Visit Facebook 💖
          </a>
        </div>

      </div>

      <button className="music-btn" onClick={playMusic}>
        🎵
      </button>

      <audio ref={musicRef} loop>
        <source src="/music.mp3" type="audio/mp3" />
      </audio>
    </div>
  );
};

export default App;
