import React from 'react';
import { useParams } from 'react-router-dom';

const isYouTubeLink = (url) => {
  const youtubeRegex = /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/)([^\s&]+)/;
  const match = url.match(youtubeRegex);
  return match ? match[1] : null;
};
const topics = {
  'business-models': {
    title: 'Business Models',
    image: 'https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?auto=format&fit=crop&w=1350&q=80',
    content: `
Your business model is how your startup creates, delivers, and captures value.

Types of Business Models:
- Freemium
- Subscription
- Marketplace
- E-commerce
- SaaS

Choosing the right one depends on your product, audience, and growth strategy.
`,
    links: [
      { label: 'Strategyzer: Business Model Canvas', url: 'https://www.strategyzer.com/canvas/business-model-canvas' },
      { label: 'YouTube: How to Pick a Model', url: 'https://www.youtube.com/watch?v=IpHiUR0xZpU' },
      { label: 'Harvard: Innovation Models', url: 'https://hbr.org/2015/01/what-is-a-business-model' },
      { label: 'SaaStr Blog', url: 'https://www.saastr.com/' },
      { label: 'CBInsights: Startup Models Explained', url: 'https://www.cbinsights.com/research/startup-business-models/' }
    ]
  },

  'idea-validation': {
    title: 'Idea Validation',
    image: 'https://images.unsplash.com/photo-1581093588401-3e09a46a1de2?auto=format&fit=crop&w=1350&q=80',
    content: `
Idea validation is the process of testing and confirming whether your startup idea solves a real-world problem.

Steps to validate:
- Conduct user interviews
- Launch landing pages
- Measure click-through and interest
- Build an MVP and test traction

A validated idea reduces the risk of failure and improves investor confidence.
`,
    links: [
      { label: 'Y Combinator on Idea Validation', url: 'https://www.ycombinator.com/library/6h-how-to-validate-your-startup-idea' },
      { label: 'YouTube: Validate Ideas with MVPs', url: 'https://www.youtube.com/watch?v=MsoRYKYAzLo' },
      { label: 'IndieHackers Guide', url: 'https://www.indiehackers.com/post/how-to-validate-startup-ideas-a705130c46' },
      { label: 'Lean Startup Validation', url: 'https://leanstartup.co/' },
      { label: 'Toptal Guide', url: 'https://www.toptal.com/product-managers/startup/startup-idea-validation' }
    ]
  },

  'funding-basics': {
    title: 'Funding Basics',
    image: 'https://images.unsplash.com/photo-1605902711622-cfb43c4437d4?auto=format&fit=crop&w=1350&q=80',
    content: `
Understanding funding is crucial for early-stage startups to scale effectively.

Funding stages:
- Bootstrapping
- Seed funding
- Angel investors
- Series A/B/C rounds
- Venture capital

Each stage requires different documentation, traction, and equity considerations.
`,
    links: [
      { label: 'Crunchbase: Funding Stages', url: 'https://about.crunchbase.com/blog/startup-funding-stages/' },
      { label: 'YouTube: How Funding Works', url: 'https://www.youtube.com/watch?v=IqB6UcvvH9E' },
      { label: 'Forbes Guide to Startup Funding', url: 'https://www.forbes.com/sites/allbusiness/2021/10/18/startup-funding-basics/' },
      { label: 'PitchBook VC 101', url: 'https://pitchbook.com/news/articles/venture-capital-101-guide' },
      { label: 'AngelList Startup Funding Tips', url: 'https://angel.co/blog/startup-funding-101' }
    ]
  },

  'pitching': {
    title: 'Pitching',
    image: 'https://images.unsplash.com/photo-1599488615732-cd1474092d34?auto=format&fit=crop&w=1350&q=80',
    content: `
Pitching your startup is about storytelling, persuasion, and clarity.

Tips for great pitches:
- Define the problem clearly
- Present a compelling solution
- Back it up with traction/metrics
- Use visuals and keep it simple
- Practice timing and flow

A strong pitch can open doors to funding and partnerships.
`,
    links: [
      { label: 'Sequoia Pitching Guide', url: 'https://www.sequoiacap.com/article/writing-a-business-plan/' },
      { label: 'YouTube: How to Pitch to Investors', url: 'https://www.youtube.com/watch?v=KQKqGdC2ROQ' },
      { label: 'Airbnb Pitch Deck Example', url: 'https://slidebean.com/blog/startups-airbnb-pitch-deck' },
      { label: 'Startup School Pitching', url: 'https://www.startupschool.org/videos/79' },
      { label: 'TechCrunch: Crafting the Perfect Pitch', url: 'https://techcrunch.com/2020/10/30/how-to-craft-a-startup-pitch/' }
    ]
  },

  'startup-legalities': {
    title: 'Startup Legalities',
    image: 'https://images.unsplash.com/photo-1556742044-3c52d6e88c62?auto=format&fit=crop&w=1350&q=80',
    content: `
Legal setup is essential for startup credibility and safety.

Important legal steps:
- Business registration (LLP, Pvt Ltd, etc.)
- IP protection (trademark, copyright)
- Co-founder agreements
- NDAs and contracts
- Regulatory compliance (data, finance, etc.)

Ignoring legal foundations early can lead to serious consequences.
`,
    links: [
      { label: 'Harvard Startup Legal Guide', url: 'https://hls.harvard.edu/dept/clinical/startup-law/' },
      { label: 'YouTube: Startup Legal Mistakes', url: 'https://www.youtube.com/watch?v=HMOhZgGH8AI' },
      { label: 'Legal Checklist for Startups', url: 'https://www.score.org/resource/startup-legal-checklist' },
      { label: 'Co-Founder Agreement Sample', url: 'https://foundrs.com/tools/founder-agreement-template/' },
      { label: 'IP India: Trademark Filing', url: 'https://ipindia.gov.in/trade-marks.htm' }
    ]
  }
};


const EResourcePage = () => {
  const { topic } = useParams();
  const content = topics[topic];

  if (!content) {
    return <div style={{ padding: '8rem 2rem' }}><h2>Topic not found</h2></div>;
  }

  return (
    <div style={{ maxWidth: '800px', margin: 'auto', padding: '7rem 2rem 2rem', lineHeight: '1.6' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem' }}>{content.title}</h1>
      <img src={content.image} alt={content.title} style={{ width: '100%', borderRadius: '8px', marginBottom: '1.5rem' }} />
      
      <pre style={{ whiteSpace: 'pre-line', fontSize: '1rem', marginBottom: '2rem' }}>{content.content}</pre>

      <h2 style={{ fontSize: '1.3rem', fontWeight: 'bold', marginBottom: '1rem' }}>Recommended Resources</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {content.links.map((link, idx) => {
          const youtubeId = isYouTubeLink(link.url);

          if (youtubeId) {
            return (
              <div key={idx} style={{ position: 'relative', paddingBottom: '56.25%', height: 0 }}>
                <iframe
                  src={`https://www.youtube.com/embed/${youtubeId}`}
                  title={link.label}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    borderRadius: '8px',
                    border: 'none'
                  }}
                  allowFullScreen
                ></iframe>
              </div>
            );
          } else {
            return (
              <div key={idx}>
                <a href={link.url} target="_blank" rel="noreferrer" style={{ color: '#1d4ed8', textDecoration: 'none', fontSize: '1rem' }}>
                  🔗 {link.label}
                </a>
              </div>
            );
          }
        })}
      </div>
    </div>
  );
};

export default EResourcePage;
