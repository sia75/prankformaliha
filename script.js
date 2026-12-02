<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>MALIHA × ANIK — Our Eternal Universe</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=Hind+Siliguri:wght@400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css" />
</head>
<body>

  <!-- Main Website Content -->
  <div id="main-content">
    
    <!-- Floating Music Player -->
    <div class="music-player glass">
      <button id="music-toggle" title="Play/Pause Romantic Song">🎵</button>
      <div class="music-info">
        <span class="song-title">আমাদের ভালোবাসার গান</span>
        <span class="song-status" id="song-status">Click 🎵 to Play</span>
      </div>
      <audio id="bg-music" loop>
        <source src="assets/song.mp3" type="audio/mpeg">
      </audio>
    </div>

    <!-- Navigation -->
    <nav class="navbar glass">
      <div class="logo">M <span>×</span> A</div>
      <ul>
        <li><a href="#story">Love Story</a></li>
        <li><a href="#counter">Live Counter</a></li>
        <li><a href="#gallery">Gallery</a></li>
        <li><a href="#letter">Letter</a></li>
        <li><a href="#gift">3D Gift</a></li>
        <li><a href="#universe">Universe</a></li>
        <li><a href="#quiz">Quiz</a></li>
        <li><a href="#future">Future</a></li>
      </ul>
    </nav>

    <!-- Hero Section -->
    <header class="hero">
      <canvas id="starfield"></canvas>
      <div class="hero-content">
        <p class="eyebrow">A LUXURY ROMANTIC CHRONICLE</p>
        <h1 class="main-title">MALIHA <span class="gold-amp">&amp;</span> ANIK</h1>
        <p class="tagline">"তুমি আমার জীবনের সবচেয়ে সুন্দর অধ্যায়, যার কোনো শেষ নেই।"</p>
        <a href="#story" class="gold-btn">Explore Our Love</a>
      </div>
    </header>

    <!-- Live Love Counter -->
    <section id="counter" class="section">
      <h2 class="section-title">Live Love Counter</h2>
      <p class="section-sub">প্রতিটি সেকেন্ড, প্রতিটি মুহূর্ত শুধু তোমার সাথে</p>
      <div class="counter-grid">
        <div class="counter-box glass"><span id="days">00</span><label>Days</label></div>
        <div class="counter-box glass"><span id="hours">00</span><label>Hours</label></div>
        <div class="counter-box glass"><span id="minutes">00</span><label>Minutes</label></div>
        <div class="counter-box glass"><span id="seconds">00</span><label>Seconds</label></div>
      </div>
    </section>

    <!-- Our Love Story -->
    <section id="story" class="section">
      <h2 class="section-title">Our Love Story</h2>
      <div class="timeline">
        <div class="timeline-item glass">
          <span class="date">প্রথম দেখা</span>
          <h3>যেদিন আমাদের চোখ প্রথম কথা বলেছিল</h3>
          <p>সেই মুহূর্ত থেকেই বুঝতে পেরেছিলাম, আমার পৃথিবীটা বদলে যেতে শুরু করেছে।</p>
        </div>
        <div class="timeline-item glass">
