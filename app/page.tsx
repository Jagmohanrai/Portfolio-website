const Arrow = ({ diagonal = false }: { diagonal?: boolean }) => (
  <svg aria-hidden="true" viewBox="0 0 20 20" className={diagonal ? "arrow diagonal" : "arrow"}>
    <path d="M3.5 10h12M10 4.5l5.5 5.5-5.5 5.5" />
  </svg>
);

const Play = () => (
  <svg aria-hidden="true" viewBox="0 0 20 20" className="play-icon">
    <path d="M6.25 4.75v10.5L15 10 6.25 4.75Z" />
  </svg>
);

const videos = [
  { id: "3dYb3LhP-HE", title: "Claude Code Se Video Editing Kaise Kare | Full AI Editing Tutorial in Hindi", age: "2 DAYS AGO", duration: "19:00" },
  { id: "7JDuwnI3r7o", title: "What Happens in the 1 Second After You Press Send?", age: "4 DAYS AGO", duration: "4:55" },
  { id: "qDl5ckSPag8", title: "Har Planet Pe Bina Spacesuit Kitni Der Zinda Rahoge?", age: "9 DAYS AGO", duration: "8:09" },
];

const shorts = [
  { id: "fHuBJGxgAaM", title: "Fogg mein HIGH BEAM on karte ho? Ye galti mat karna" },
  { id: "Q37WSVhbsNg", title: "Last seen aur DP gayab? Block ho gaye ya setting hai?" },
  { id: "i3QDVp9LRn8", title: "How long would it take to reach Mars by CAR?" },
  { id: "9VVTYNX_XlQ", title: "What are the hottest and coldest places in the universe?" },
];

const socialStats = {
  youtubeSubscribers: "214",
  youtubeVideos: "103",
  instagramFollowers: "94",
};

export default function Home() {
  return (
    <main>
      <nav className="nav wrap" aria-label="Main navigation">
        <a className="wordmark" href="#top" aria-label="Modernmonk home"><span className="mark">m.</span><span>modernmonk</span></a>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#youtube">Content</a>
        </div>
        <a className="nav-cta" href="mailto:aahhansingh@gmail.com">Let’s talk <Arrow diagonal /></a>
      </nav>

      <section className="hero wrap" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> SOFTWARE DEVELOPER <i /> CONTENT CREATOR</div>
          <h1>I build things<br />that <em>move people.</em></h1>
          <p className="hero-intro">I’m Jagmohan Rai — a software developer and creator behind <strong>Modernmonk</strong>. For 5+ years, I’ve been making useful products and content that help people move forward.</p>
          <div className="hero-actions">
            <a className="button button-lime" href="#work">Explore my work <Arrow /></a>
            <a className="button button-ghost" href="https://www.youtube.com/@ModernMonk30" target="_blank" rel="noreferrer"><Play /> Watch on YouTube</a>
          </div>
          <div className="hero-note"><span className="note-line" /> Currently building <b>Photo Swap</b></div>
        </div>
        <div className="hero-visual" aria-label="Portrait of Jagmohan Rai">
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <div className="portrait-glow" />
          <div className="portrait-frame"><img src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/jagmohan-rai.png`} alt="Jagmohan Rai, also known as Modernmonk" /></div>
          <div className="portrait-tag"><span className="tag-star">✳</span><span>CREATING<br />WITH PURPOSE</span></div>
          <div className="float-card float-card-top"><span className="float-icon">✦</span><span><small>MAKING</small><b>Useful things</b></span></div>
          <div className="float-card float-card-bottom"><span className="float-icon">↗</span><span><small>SHARING AS</small><b>Modernmonk</b></span></div>
          <span className="visual-index">01 / THE MAKER</span>
        </div>
        <a className="scroll-cue" href="#work"><span className="scroll-wheel" /> SCROLL TO EXPLORE</a>
      </section>

      <section className="ticker" aria-label="What I do">
        <div className="ticker-track"><span>BUILD PRODUCTS</span><b>✳</b><span>CREATE CONTENT</span><b>✳</b><span>SHARE WHAT HELPS</span><b>✳</b><span>BUILD PRODUCTS</span><b>✳</b><span>CREATE CONTENT</span><b>✳</b><span>SHARE WHAT HELPS</span><b>✳</b></div>
      </section>

      <section className="connect-section section wrap" id="connect">
        <div className="section-head">
          <div><div className="eyebrow muted">FOLLOW THE JOURNEY</div><h2>Connect with <em>Modernmonk.</em></h2></div>
          <p>More ideas, experiments, and behind-the-scenes work across the platforms where I create.</p>
        </div>
        <div className="connect-grid">
          <a className="connect-card youtube-connect" href="https://www.youtube.com/@ModernMonk30" target="_blank" rel="noreferrer" aria-label={`Visit Modernmonk on YouTube, ${socialStats.youtubeSubscribers} subscribers and ${socialStats.youtubeVideos} videos`}>
            <div className="connect-card-top"><span className="connect-icon youtube-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.7V8.3l6.3 3.7-6.3 3.7Z" /></svg></span><span className="connect-platform">YOUTUBE · @MODERNMONK30</span><span className="connect-arrow"><Arrow diagonal /></span></div>
            <div className="connect-card-body"><h3>Watch what I’m <em>making.</em></h3><p>Science, space, psychology, tech, and the stories behind useful ideas.</p></div>
            <div className="connect-stats"><div><strong>{socialStats.youtubeSubscribers}</strong><span>SUBSCRIBERS</span></div><i /><div><strong>{socialStats.youtubeVideos}</strong><span>VIDEOS</span></div><b className="connect-visit">VISIT CHANNEL <Arrow diagonal /></b></div>
          </a>
          <a className="connect-card instagram-connect" href="https://www.instagram.com/ig_modernmonk30/" target="_blank" rel="noreferrer" aria-label={`Visit Modernmonk on Instagram, ${socialStats.instagramFollowers} followers`}>
            <div className="connect-card-top"><span className="connect-icon instagram-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle className="insta-dot" cx="17.6" cy="6.7" r="1.15" /></svg></span><span className="connect-platform">INSTAGRAM · @IG_MODERNMONK30</span><span className="connect-arrow"><Arrow diagonal /></span></div>
            <div className="connect-card-body"><h3>Little moments. <em>Fresh ideas.</em></h3><p>Daily facts, science, space, and mind-blowing knowledge in short reels.</p></div>
            <div className="connect-stats"><div><strong>{socialStats.instagramFollowers}</strong><span>FOLLOWERS</span></div><i /><div><strong>MODERNMONK</strong><span>CREATOR PROFILE</span></div><b className="connect-visit">VIEW PROFILE <Arrow diagonal /></b></div>
          </a>
        </div>
      </section>

      <section className="work-section section wrap" id="work">
        <div className="section-head">
          <div><div className="eyebrow muted">A FEW THINGS I’VE MADE</div><h2>Work with a <em>why.</em></h2></div>
          <p>From useful apps to ideas shared with a community — I like making things that leave people better than they found them.</p>
        </div>
        <div className="project-grid">
          <article className="project-card app-card">
            <div className="project-top"><span className="project-type"><span className="type-dot lime-dot" /> ANDROID APP</span><span className="project-number">01</span></div>
            <div className="app-art" aria-hidden="true">
              <div className="app-orbit app-orbit-a" /><div className="app-orbit app-orbit-b" />
              <div className="phone phone-back"><div className="phone-screen screen-back"><span className="mock-sun" /><span className="mock-hill hill-a" /><span className="mock-hill hill-b" /><span className="mock-swap">↔</span></div></div>
              <div className="phone phone-front"><div className="phone-screen screen-front"><span className="mock-sun sun-two" /><span className="mock-hill hill-c" /><span className="mock-hill hill-d" /><span className="mock-swap">↔</span></div></div>
              <span className="art-label">A NEW PERSPECTIVE</span>
            </div>
            <div className="project-info"><div><h3>Photo Swap</h3><p>A creative app built to make photo transformations simple and fun.</p></div><span className="project-arrow"><Arrow diagonal /></span></div>
            <div className="project-foot"><span>DESIGN · DEVELOPMENT · PRODUCT</span><span className="coming-soon">PLAY STORE LINK COMING SOON</span></div>
          </article>
          <article className="project-card content-card" id="content">
            <div className="project-top"><span className="project-type"><span className="type-dot pink-dot" /> CONTENT & COMMUNITY</span><span className="project-number">02</span></div>
            <div className="content-art">
              <div className="content-art-label">MODERNMONK<br /><span>IDEAS THAT STICK.</span></div>
              <div className="video-window"><div className="video-screen"><div className="video-sun" /><div className="video-mountain" /><div className="video-play"><Play /></div><span className="video-caption">MAKE IT<br />MAKE SENSE.</span></div><div className="video-controls"><span /><span /><b>▶</b><span /></div></div>
              <div className="content-stamp">5+<small>YEARS<br />CREATING</small></div>
            </div>
            <div className="project-info"><div><h3>Modernmonk</h3><p>Content, lessons, and ideas made to help people learn and build.</p></div><span className="project-arrow"><Arrow diagonal /></span></div>
            <div className="project-foot"><a href="https://www.youtube.com/@ModernMonk30" target="_blank" rel="noreferrer">YOUTUBE <Arrow diagonal /></a><a href="https://www.instagram.com/ig_modernmonk30/" target="_blank" rel="noreferrer">INSTAGRAM <Arrow diagonal /></a></div>
          </article>
        </div>
        <div className="more-note"><span className="note-star">✳</span><span>One app, a lot of ideas, and plenty more in progress.</span><span className="note-rule" /></div>
      </section>

      <section className="youtube-section section wrap" id="youtube">
        <div className="section-head">
          <div><div className="eyebrow muted">LATEST ON YOUTUBE · MODERNMONK</div><h2>Fresh from <em>the channel.</em></h2></div>
          <p>New ideas, useful explainers, and curiosities from science, space, psychology, and tech.</p>
        </div>
        <div className="yt-video-grid">
          {videos.map((video, index) => (
            <a className="yt-video-card" href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noreferrer" key={video.id}>
              <div className="yt-video-thumb"><img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt={`Thumbnail for ${video.title}`} loading="lazy" /><span className="yt-play"><Play /></span><span className="yt-duration">{video.duration}</span></div>
              <div className="yt-video-meta"><span>{video.age}</span><span>VIDEO 0{index + 1}</span></div>
              <h3>{video.title}</h3>
              <span className="yt-watch">WATCH VIDEO <Arrow diagonal /></span>
            </a>
          ))}
        </div>
        <div className="shorts-head">
          <div><div className="eyebrow muted">QUICK IDEAS · VERTICAL STORIES</div><h3>Latest <em>Shorts.</em></h3></div>
          <a className="text-link" href="https://www.youtube.com/@ModernMonk30/shorts" target="_blank" rel="noreferrer">All Shorts on YouTube <Arrow diagonal /></a>
        </div>
        <div className="yt-shorts-grid">
          {shorts.map((short, index) => (
            <a className="yt-short-card" href={`https://www.youtube.com/shorts/${short.id}`} target="_blank" rel="noreferrer" key={short.id}>
              <div className="yt-short-thumb"><img src={`https://i.ytimg.com/vi/${short.id}/hqdefault.jpg`} alt={`Thumbnail for ${short.title}`} loading="lazy" /><span className="yt-play"><Play /></span><span className="short-label">SHORT 0{index + 1}</span></div>
              <h4>{short.title}</h4>
              <span className="yt-watch">WATCH SHORT <Arrow diagonal /></span>
            </a>
          ))}
        </div>
      </section>



      <section className="about-section" id="about">
        <div className="about-inner wrap">
          <div className="about-label"><span className="eyebrow">A LITTLE ABOUT ME</span><span className="about-index">02 / THE APPROACH</span></div>
          <div className="about-copy"><h2>Curious by nature.<br /><em>Builder by choice.</em></h2><p>I’m Jagmohan Rai, a software developer and content creator with 5+ years of experience turning ideas into products and stories. I care about the details, the people on the other side of the screen, and making work that’s actually useful.</p><a className="text-link" href="mailto:aahhansingh@gmail.com">Have something in mind? Let’s connect <Arrow /></a></div>
          <div className="about-side"><div className="about-stat"><strong>5<span>+</span></strong><small>YEARS BUILDING<br />& CREATING</small></div><div className="about-side-line" /><div className="about-motto">Make it useful.<br /><em>Make it human.</em></div></div>
        </div>
      </section>

      <section className="contact-section wrap" id="contact">
        <div className="contact-kicker"><span className="status-dot" /> OPEN TO GOOD IDEAS</div>
        <h2>Let’s make something<br /><em>that matters.</em></h2>
        <div className="contact-bottom"><a className="button button-lime contact-button" href="mailto:aahhansingh@gmail.com">Get in touch <Arrow diagonal /></a><div className="social-links"><a href="https://www.youtube.com/@ModernMonk30" target="_blank" rel="noreferrer">YouTube <Arrow diagonal /></a><a href="https://www.instagram.com/ig_modernmonk30/" target="_blank" rel="noreferrer">Instagram <Arrow diagonal /></a><a href="mailto:aahhansingh@gmail.com">Email <Arrow diagonal /></a></div></div>
      </section>

      <footer className="footer wrap"><a className="wordmark" href="#top"><span className="mark">m.</span><span>modernmonk</span></a><span>© 2026 JAGMOHAN RAI · MADE WITH INTENTION</span><a href="#top" className="back-top">BACK TO TOP ↑</a></footer>
    </main>
  );
}
