import React from 'react';
import { Link } from 'react-router-dom';
import Slot from '../components/Slot';
import WorldDocument from '../components/WorldDocument';
import { WORLDHUB_URL, CLIENT_URL, CITY_URL, DROP_HERO_POSTER, DROP_HERO_VIDEO, DROP_HERO_LABEL } from '../links';

// The words are content/home.md; keep the two in step. The home page says
// one thing: making a good shared world is easy. One-line sections, each
// with the picture it needs. The way in is WebVerse: drop a model, press
// Get a link; the one button name on the page is that one. Nobody is
// labelled by who they are. Pictures are captured from the live sites;
// a Slot marks one that needs a signed-in session only the founder has.

const Feature = ({ id, flip, light, title, children, figure, credit }) => (
  <section className={`section feature-row ${light ? 'section-light' : ''}`.trim()} id={id}>
    <div className={`container media-row ${flip ? 'flip' : ''}`.trim()}>
      <div className="media-text">
        <h2 className="feature-title">{title}</h2>
        <p className="lead">{children}</p>
      </div>
      <div className="media-figure">
        {figure}
        {credit && <p className="figure-credit">{credit}</p>}
      </div>
    </div>
  </section>
);

const Home = () => {
  return (
    <div style={{ paddingTop: '60px' }}>
      <section className="section hero-split">
        <div className="container media-row">
          <div className="media-text">
            <h1>Easy 3D. Instant. Shared. On any device.</h1>
            <p className="lead">
              Drop a model into WebVerse, get a link, and people walk around in it with you.
            </p>
            <div className="hero-actions-left">
              <a href={WORLDHUB_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-large">Explore worlds on WorldHub</a>
              <a href={CLIENT_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-large">Open WebVerse</a>
            </div>
            <p className="hero-note">WebVerse opens 3D worlds in your browser, on any device. Nothing to install. Free and open source.</p>
          </div>
          <div className="media-figure" id="watch">
            <video className="hero-video" autoPlay muted loop playsInline preload="metadata" poster={DROP_HERO_POSTER} aria-label={DROP_HERO_LABEL}>
              <source src={`${DROP_HERO_VIDEO}.webm`} type="video/webm" />
              <source src={`${DROP_HERO_VIDEO}.mp4`} type="video/mp4" />
            </video>
          </div>
        </div>
      </section>

      <Feature
        id="your-worlds"
        light
        flip
        title="Share the worlds you already have."
        figure={<picture><source media="(max-width: 600px)" srcSet="/images/webverse-drop-panel-phone.webp" /><img className="feature-photo" src="/images/webverse-drop-panel.webp" alt="WebVerse's Upload Any 3D Model and Walk Into It panel over home base: drop a file or select one; Blender, SketchUp, .glb, .fbx, .obj or .dae" width="1600" height="900" loading="lazy" /></picture>}
      >
        Drop in a Blender or SketchUp file, or any model you’ve exported. It comes in as it is.
      </Feature>

      <Feature
        id="walk-in"
        title="Open the link. You’re there."
        figure={
          <a className="device-pair" href={CITY_URL} target="_blank" rel="noopener noreferrer" aria-label="Walk into the city in WebVerse, in a new tab">
            <img className="feature-photo device-laptop" src="/images/city-laptop.webp" alt="The city open in WebVerse in a laptop browser: a street at dusk with a tram stop and street lamps" width="1600" height="900" loading="lazy" />
            <img className="feature-photo device-phone" src="/images/city-phone.webp" alt="The same street in the city on a phone, with the two thumb sticks" width="780" height="1688" loading="lazy" />
          </a>
        }
      >
        WebVerse opens it on a phone, a laptop or in VR, in the browser. Nothing for your visitors to install.
      </Feature>

      <Feature
        id="publish"
        light
        flip
        title="Make it, send it."
        figure={<img className="feature-photo" src="/images/webverse-make-it-a-place.webp" alt="WebVerse's card for a model just opened, inside the room: the light and sky, Start here, Add a door, and Get a link" width="820" height="1020" loading="lazy" style={{ maxHeight: '480px', width: 'auto', margin: '0 auto', display: 'block' }} />}
      >
        Drop it in, press Get a link. Paste it anywhere people read.
      </Feature>

      <Feature
        id="private"
        title="Private when you want."
        figure={<picture><source media="(max-width: 600px)" srcSet="/images/webverse-only-people-i-allow-phone.webp" /><img className="feature-photo" src="/images/webverse-only-people-i-allow.webp" alt="WebVerse's card for a model just opened: the Name field, Only People I Allow ticked, and the Get a link button" width="1600" height="900" loading="lazy" /></picture>}
      >
        Only the people you allow get in.
      </Feature>

      <Feature
        id="doors"
        light
        flip
        title="Worlds lead to worlds."
        figure={
          <video className="feature-photo" autoPlay muted loop playsInline preload="metadata" poster="/images/door-poster-wide.webp" width="1280" height="624" aria-label="Walking up to the loft's front door, which lights up with the name of the subway station; a click, and the station appears">
            <source src="/video/door-2026-11-15-wide.webm" type="video/webm" />
            <source src="/video/door-2026-11-15-wide.mp4" type="video/mp4" />
          </video>
        }
      >
        A door in your world opens into someone else’s, at its own address, the way pages link to pages.
      </Feature>

      <Feature
        id="yours"
        title="It’s yours."
        figure={<WorldDocument caption={'A whole world, with a door in it: 1,119 bytes. Add /index.veml to any published world’s address and read it.'} />}
      >
        Plain files at your own address, in an open format, on any host you like, GitHub Pages included. <Link to="/technology">How it works &rarr;</Link>
      </Feature>

      <section className="section section-light" id="start">
        <div className="container">
          <div className="grid-3-steps closing-cards">
            <a href={CITY_URL} target="_blank" rel="noopener noreferrer" className="card closing-card">
              <span className="closing-title">Walk into the city</span>
              <p>In WebVerse, in a new tab.</p>
            </a>
            <a href={WORLDHUB_URL} target="_blank" rel="noopener noreferrer" className="card closing-card">
              <span className="closing-title">Find worlds on WorldHub</span>
              <p>Worlds people have published, at any address.</p>
            </a>
            <Link to="/first-world" className="card closing-card">
              <span className="closing-title">Make a world</span>
              <p>From your model to a link, step by step.</p>
            </Link>
          </div>
          <p className="founder-line text-center">
            The software is free and open source under MIT, and hosting on WorldHub, our service, costs nothing. <Link to="/about">About &rarr;</Link>
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;
