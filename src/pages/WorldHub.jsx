import React from 'react';
import { Link } from 'react-router-dom';
import { WORLDHUB_URL } from '../links';

// The words are content/worldhub.md; keep the two in step.
const WorldHub = () => {
  return (
    <div style={{ paddingTop: '60px' }}>
      <section className="page-head">
        <div className="container">
          <h1>WorldHub</h1>
          <p style={{ maxWidth: '680px', margin: '0 auto' }}>
            The service that hosts what you publish and signs you in. Run by Five Squared
            Interactive.
          </p>
        </div>
      </section>

      <section className="section section-light">
        <div className="container">
          <div className="text-center mb-4">
            <h2>What it does</h2>
          </div>
          <div className="grid grid-3">
            <div className="card">
              <h3>Hosts your published worlds</h3>
              <p>
                Press Get a link in WebVerse, or Save and Publish in Blender, and the world is served at{' '}
                <code>worlds.worldhub.me/w/…</code>, with nothing for you to set up. Publish again from Blender
                and the same link shows the new version.
              </p>
            </div>
            <div className="card">
              <h3>Signs you in</h3>
              <p>
                WorldHub ID is the sign-in WebVerse, the add-on and the sites use: Google, GitHub, or a link we
                email you. A world you publish can be open to everyone or only to the people you allow.
              </p>
            </div>
            <div className="card">
              <h3>Lists worlds</h3>
              <p>
                The directory at{' '}
                <a href={WORLDHUB_URL} target="_blank" rel="noopener noreferrer">worldhub.me</a> shows worlds
                people have published, at any address.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '760px' }}>
          <h2>What it is not</h2>
          <p>
            A world does not need WorldHub to exist: a world at any other address is served by that
            address. WorldHub does not decide what a world may contain or do. It is the easy path,
            not the only one.
          </p>
          <h2 style={{ marginTop: '2.5rem' }}>Cost</h2>
          <p>Publishing and visiting are free.</p>
          <div style={{ marginTop: '1.5rem' }}>
            <Link to="/first-world" className="btn btn-primary">Publish your first world</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WorldHub;
