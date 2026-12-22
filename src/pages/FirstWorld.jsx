import React from 'react';
import Slot from '../components/Slot';
import { ADDON_ZIP, WORLDHUB_URL, CLIENT_URL, DROP_HERO_POSTER, DROP_HERO_VIDEO, DROP_HERO_LABEL } from '../links';

// The first-world guide: from a model file to a link anyone can walk into.
// The words are content/first-world.md; keep the two in step. The way in is
// WebVerse (drop a file, press Get a link); publishing from inside Blender
// with the add-on is the second way, lower down, with its whole guide. The
// add-on zip is the latest release of its GitHub repository (ADDON_ZIP).
//
// Each step has room for a screenshot (`shot={{ src, alt }}`, or a
// `shotLabel` slot until one exists). The WebVerse ones are captured from
// the live page; the Get a link page needs a signed-in session, so it is a
// slot for the founder.
const listStyle = { paddingLeft: '1.25rem', margin: '0 0 1rem', lineHeight: 1.7, fontSize: '1.125rem' };
const kbd = {
  display: 'inline-block',
  padding: '0 0.4em',
  border: '1px solid currentColor',
  borderRadius: '4px',
  fontFamily: 'inherit',
  fontSize: '0.85em',
  lineHeight: 1.5,
  opacity: 0.85,
};
const K = ({ children }) => <kbd style={kbd}>{children}</kbd>;

const Step = ({ title, shot, shotLabel, children }) => (
  <div className="card step-card" style={{ marginBottom: '1.5rem', textAlign: 'left' }}>
    <h3 style={{ marginTop: 0, fontSize: '1.5rem' }}>{title}</h3>
    {shot ? <picture>{shot.phone && <source media="(max-width: 600px)" srcSet={shot.phone} />}<img className={shot.portrait ? 'step-shot step-shot-portrait' : 'step-shot'} src={shot.src} alt={shot.alt} loading="lazy" /></picture> : shotLabel ? <Slot label={shotLabel} className="step-slot" /> : null}
    {children}
  </div>
);

const FirstWorld = () => {
  return (
    <div style={{ paddingTop: '60px' }}>
      <section className="section hero-split">
        <div className="container media-row">
          <div className="media-text">
            <h1>A render flattens what you built.</h1>
            <p className="lead">
              Drop your model into WebVerse, get a link, and people walk around in it.
            </p>
            <div className="hero-actions-left">
              <a href={CLIENT_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-large">Open WebVerse</a>
              <a href={WORLDHUB_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-large">Explore worlds on WorldHub</a>
            </div>
            <p className="hero-note">WebVerse opens 3D worlds in your browser, on any device. Nothing to install.</p>
          </div>
          <div className="media-figure" id="watch">
            <video className="hero-video" autoPlay muted loop playsInline preload="metadata" poster={DROP_HERO_POSTER} aria-label={DROP_HERO_LABEL}>
              <source src={`${DROP_HERO_VIDEO}.webm`} type="video/webm" />
              <source src={`${DROP_HERO_VIDEO}.mp4`} type="video/mp4" />
            </video>
          </div>
        </div>
      </section>

      <section className="section section-light" id="steps">
        <div className="container">
          <div className="text-center mb-4">
            <h2>Three steps from your model to a link</h2>
          </div>
          <div className="grid-3-steps">
            <div className="card step-tile">
              <h3><span className="step-n">1</span> Drop it in</h3>
              <p>Open WebVerse and drop your file on it. You’re standing in it a moment later. Nothing to install.</p>
            </div>
            <div className="card step-tile">
              <h3><span className="step-n">2</span> Press Get a link</h3>
              <p>Sign in once with Google, GitHub or a link we email you. Your world goes up on WorldHub.</p>
            </div>
            <div className="card step-tile">
              <h3><span className="step-n">3</span> Send the link</h3>
              <p>Paste it in a message. Whoever taps it walks in.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="page-head" id="guide">
        <div className="container">
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)' }}>The full guide</h2>
          <p>Every step, with what you will see on screen.</p>
        </div>
      </section>

      <section className="section section-light">
        <div className="container" style={{ maxWidth: '760px' }}>
          <Step title="What you can drop in">
            <p>A Blender file (.blend), a SketchUp file (.skp), or a model exported as .glb, .fbx, .obj or .dae.</p>
          </Step>

          <Step title="Drop it in" shot={{ src: '/images/webverse-drop-panel.webp', phone: '/images/webverse-drop-panel-phone.webp', alt: "WebVerse's Upload Any 3D Model and Walk Into It panel: Drop a File Here or Select" }}>
            <p>
              Go to <a href={CLIENT_URL} target="_blank" rel="noopener noreferrer">webverse.fivesqd.com</a> and drop the
              file on the page, or choose <strong>From your computer</strong>. It opens in the tab and stays on your
              device until you press <strong>Get a link</strong>. A Blender file is converted in a small window of its
              own first; when it says it is ready, press <strong>Open it</strong>.
            </p>
          </Step>

          <Step title="Make it look right" shot={{ src: '/images/webverse-make-it-a-place.webp', alt: "WebVerse's Make it a place card: As made, Daylight and My own sky; Start here and Reset; the Doors fields and Add a door", portrait: true }}>
            <p>
              Under <strong>Sky and light</strong>, choose <strong>As made</strong>, <strong>Daylight</strong> or{' '}
              <strong>My own sky</strong>. Walk to where visitors should arrive and press <strong>Start here</strong>.
              To link another world, paste its address under <strong>Doors</strong> and press{' '}
              <strong>Add a door</strong>.
            </p>
          </Step>

          <Step title="Get a link">
            <p>
              Press <strong>Get a link</strong> and sign in. Give the world a name and press{' '}
              <strong>Post it and get the link</strong>. You’re back in your world, and it has an address anyone can
              open.
            </p>
          </Step>

          <Step title="Who may enter">
            <p>
              Tick <strong>Only People I Allow</strong> and visitors are asked to sign in; only the people you allow
              get in. Left unticked, anyone can find it and walk in.
            </p>
          </Step>

          <Step title="Share" shot={{ src: '/images/loft-browser-tab.webp', alt: 'A published world open in a Chrome tab, its address in the address bar' }}>
            <p>
              The address your world opens at is the one to share, for example{' '}
              <code>https://worlds.worldhub.me/w/…</code>. Anyone can open it in a browser; nothing to install.
            </p>
          </Step>

          <Step title="Walking around" shot={{ src: '/images/loft-phone.webp', alt: 'The loft on a phone screen: the left stick, the right stick, and the Jump, Fly and Chat buttons', portrait: true }}>
            <ul style={listStyle}>
              <li>Click in the world to look around with the mouse; <K>Esc</K> gives the mouse back.</li>
              <li>
                <K>W</K> <K>A</K> <K>S</K> <K>D</K> to move, <K>Space</K> to jump.
              </li>
              <li>
                <K>F</K> to fly, where the world allows it: <K>Space</K> up, <K>Shift</K> down.
              </li>
              <li><K>H</K> shows these again.</li>
              <li>
                On a phone or tablet: the left stick moves, the right stick looks, <strong>Jump</strong> and{' '}
                <strong>Fly</strong> sit above the right stick, and <strong>Chat</strong> above the left.
              </li>
            </ul>
          </Step>

          <Step title="Now look at what you made">
            <p>Your world is a web page.</p>
            <ul style={listStyle}>
              <li>
                <strong>Read it.</strong> In the corner of your world's page, <strong>What is this?</strong> opens to
                three links: <strong>Open the document</strong> shows the text behind the world (its title, where you
                start, the sky, the model; that is the whole world), <strong>Download this world</strong> hands you
                its files as one zip, and <strong>Make your own</strong> brings people here. Or add{' '}
                <code>/index.veml</code> to the address yourself.
              </li>
              <li>
                <strong>Link it to another world.</strong> A door lights up when you look at it, and a click takes
                you through. That is how one world becomes part of many.
              </li>
            </ul>
          </Step>
        </div>
      </section>

      <section className="section" id="blender">
        <div className="container" style={{ maxWidth: '760px' }}>
          <h2>From Blender, with the add-on</h2>
          <p>
            Publishing from inside Blender: install the add-on, press <strong>Publish to WorldHub</strong>, sign in
            once, press <strong>Save and Publish</strong>. Publish again and the same link shows the new version.
          </p>
          <p><a href={ADDON_ZIP}>Get the add-on</a></p>
          <Step title="What you need">
            <ul style={listStyle}>
              <li>
                Blender 4.5 or newer, free from{' '}
                <a href="https://www.blender.org/download/" target="_blank" rel="noopener noreferrer">blender.org</a>.
              </li>
              <li>
                The add-on: <a href={ADDON_ZIP}>download</a>. That is all. It installs nothing else.
              </li>
            </ul>
          </Step>

          <Step title="Install the add-on">
            <ol style={listStyle}>
              <li>In Blender: <strong>Edit → Preferences → Get Extensions</strong>.</li>
              <li>
                Open the menu at the top right and choose <strong>Install from Disk…</strong>, then pick the file you
                downloaded.
              </li>
            </ol>
            <p>
              Already had an older version? Remove it first: under <strong>Add-ons</strong> it is listed as
              veml_exporter. Then install this one and sign in again.
            </p>
          </Step>

          <Step title="Choose WorldHub and sign in">
            <p>
              Save your .blend file. Open the <strong>Scene</strong> tab of the Properties editor and find the{' '}
              <strong>VEML World</strong> panel. In its <strong>Save as My World</strong> box, press{' '}
              <strong>Publish to WorldHub</strong>. A WorldHub account is free. Then press{' '}
              <strong>Sign In (Opens Browser)</strong>. Your browser opens WorldHub; sign in with Google, GitHub, or a
              link we email you, and Blender picks it up on its own. You stay signed in; <strong>Sign Out</strong> is
              in the add-on's preferences.
            </p>
            <p>
              If Blender says online access is off, turn on{' '}
              <strong>Preferences → System → Network → Allow Online Access</strong>.
            </p>
          </Step>

          <Step title="Publish">
            <p>
              In the same box, press <strong>Save and Publish</strong>. Your scene is uploaded to WorldHub. Blender
              stays usable while it saves, the bar at the bottom shows progress, and Esc cancels; the upload follows.
              When it is done, your world opens in the browser.
            </p>
            <p>
              You don't need WorldHub. Leave <strong>Publish To</strong> empty and the same button,{' '}
              <strong>Save as My World</strong>, writes your world to a folder you can put on any web host. There is
              also a download of the add-on with no addresses in it, on{' '}
              <a href="https://github.com/Five-Squared-Interactive/WorldKit-VEML-Blender-Plugin/releases/latest" target="_blank" rel="noopener noreferrer">the release page</a>.
            </p>
            <p>
              Where do people start? Select a camera, open its <strong>Object</strong> tab, and tick{' '}
              <strong>VEML Entry Point</strong> in the <strong>VEML Entity</strong> panel. Otherwise they start at the
              scene's camera.
            </p>
            <img className="step-shot" src="/images/blender-entry-point.webp" alt="An object's VEML Entity panel with VEML Entry Point ticked" loading="lazy" />
          </Step>

          <Step title="Who may enter" shot={{ src: '/images/blender-only-people-i-allow.webp', alt: 'The Save as My World box with Only People I Allow ticked and two addresses in Allowed Viewers' }}>
            <p>
              Leave <strong>Only People I Allow</strong> unticked and anyone with the link gets in. Tick it, and
              visitors are asked to sign in; the people on your <strong>Allowed Viewers</strong> list get in, nobody
              else. Visitors who are signed in appear under their own names.
            </p>
          </Step>

          <Step title="Link it to another world" shot={{ src: '/images/blender-link-field.webp', alt: "An object's VEML Entity panel with the Portal section and its Link field" }}>
            <p>
              Select an object in Blender, open its VEML Entity panel, and put another world's address in the{' '}
              <strong>Link</strong> field. Change the scene and press Save and Publish again; the same address shows
              the new version.
            </p>
          </Step>
        </div>
      </section>
    </div>
  );
};

export default FirstWorld;
