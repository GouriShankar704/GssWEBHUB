export interface Website {
  name: string;
  url: string;
  description?: string;
}

export interface Category {
  name: string;
  icon: string;
  sites: Website[];
}

export const websiteData: Category[] = [
  {
    name: "Programming & Dev Tools",
    icon: "Code2",
    sites: [
      { name: "GitHub", url: "https://github.com", description: "World's largest code hosting platform" },
      { name: "Stack Overflow", url: "https://stackoverflow.com", description: "Q&A for developers" },
      { name: "GeeksforGeeks", url: "https://geeksforgeeks.org", description: "Computer science portal" },
      { name: "LeetCode", url: "https://leetcode.com", description: "Coding interview prep" },
      { name: "HackerRank", url: "https://hackerrank.com", description: "Practice coding skills" },
      { name: "CodePen", url: "https://codepen.io", description: "Frontend code playground" },
      { name: "Replit", url: "https://replit.com", description: "Online IDE & collaboration" },
      { name: "JSFiddle", url: "https://jsfiddle.net", description: "Test HTML/CSS/JS snippets" },
      { name: "FreeCodeCamp", url: "https://freecodecamp.org", description: "Learn to code for free" },
      { name: "W3Schools", url: "https://w3schools.com", description: "Web development tutorials" }
    ]
  },
  {
    name: "AI & Machine Learning",
    icon: "Brain",
    sites: [
      { name: "OpenAI", url: "https://openai.com", description: "Advanced AI research & tools" },
      { name: "Hugging Face", url: "https://huggingface.co", description: "AI models & datasets hub" },
      { name: "Kaggle", url: "https://kaggle.com", description: "Data science competitions" },
      { name: "Google AI", url: "https://ai.google", description: "Google's AI research" },
      { name: "TensorFlow", url: "https://tensorflow.org", description: "ML framework by Google" },
      { name: "PyTorch", url: "https://pytorch.org", description: "Deep learning framework" },
      { name: "Papers With Code", url: "https://paperswithcode.com", description: "ML papers & implementations" },
      { name: "Runway ML", url: "https://runwayml.com", description: "Creative AI tools" },
      { name: "DeepAI", url: "https://deepai.org", description: "AI APIs & tools" },
      { name: "Replicate", url: "https://replicate.com", description: "Run ML models in cloud" }
    ]
  },
  {
    name: "Design & UI/UX",
    icon: "Palette",
    sites: [
      { name: "Figma", url: "https://figma.com", description: "Collaborative design tool" },
      { name: "Dribbble", url: "https://dribbble.com", description: "Design inspiration & portfolio" },
      { name: "Behance", url: "https://behance.net", description: "Showcase creative work" },
      { name: "Canva", url: "https://canva.com", description: "Easy graphic design" },
      { name: "Coolors", url: "https://coolors.co", description: "Color palette generator" },
      { name: "UI8", url: "https://ui8.net", description: "Design resources marketplace" },
      { name: "CSS-Tricks", url: "https://css-tricks.com", description: "CSS tips & tutorials" },
      { name: "Tailwind UI", url: "https://tailwindui.com", description: "Tailwind components" },
      { name: "Color Hunt", url: "https://colorhunt.co", description: "Curated color palettes" },
      { name: "Font Awesome", url: "https://fontawesome.com", description: "Icon library" }
    ]
  },
  {
    name: "Learning & Courses",
    icon: "GraduationCap",
    sites: [
      { name: "Coursera", url: "https://coursera.org", description: "Online courses from top universities" },
      { name: "Udemy", url: "https://udemy.com", description: "Affordable online courses" },
      { name: "edX", url: "https://edx.org", description: "Free courses from Harvard, MIT" },
      { name: "Khan Academy", url: "https://khanacademy.org", description: "Free education for everyone" },
      { name: "MIT OpenCourseWare", url: "https://ocw.mit.edu", description: "Free MIT course materials" },
      { name: "Scaler", url: "https://scaler.com", description: "Tech career accelerator" },
      { name: "NPTEL", url: "https://nptel.ac.in", description: "Indian tech education" },
      { name: "YouTube", url: "https://youtube.com", description: "Video learning platform" },
      { name: "Pluralsight", url: "https://pluralsight.com", description: "Tech skills platform" },
      { name: "Skillshare", url: "https://skillshare.com", description: "Creative skills courses" }
    ]
  },
  {
    name: "Productivity Tools",
    icon: "Rocket",
    sites: [
      { name: "Notion", url: "https://notion.so", description: "All-in-one workspace" },
      { name: "Trello", url: "https://trello.com", description: "Visual project management" },
      { name: "Todoist", url: "https://todoist.com", description: "Task management app" },
      { name: "Google Drive", url: "https://drive.google.com", description: "Cloud storage & docs" },
      { name: "Slack", url: "https://slack.com", description: "Team communication" },
      { name: "Clockify", url: "https://clockify.me", description: "Time tracking tool" },
      { name: "Evernote", url: "https://evernote.com", description: "Note-taking app" },
      { name: "Obsidian", url: "https://obsidian.md", description: "Knowledge base & notes" },
      { name: "Zapier", url: "https://zapier.com", description: "Workflow automation" },
      { name: "IFTTT", url: "https://ifttt.com", description: "App integrations" }
    ]
  },
  {
    name: "Cybersecurity",
    icon: "Shield",
    sites: [
      { name: "TryHackMe", url: "https://tryhackme.com", description: "Learn cybersecurity hands-on" },
      { name: "Hack The Box", url: "https://hackthebox.com", description: "Hacking labs & challenges" },
      { name: "OWASP", url: "https://owasp.org", description: "Web security resources" },
      { name: "VirusTotal", url: "https://virustotal.com", description: "Scan files for malware" },
      { name: "Have I Been Pwned", url: "https://haveibeenpwned.com", description: "Check data breaches" },
      { name: "SecurityTrails", url: "https://securitytrails.com", description: "DNS & security intel" },
      { name: "Shodan", url: "https://shodan.io", description: "Search engine for IoT" },
      { name: "CISA", url: "https://cisa.gov", description: "US cybersecurity agency" },
      { name: "Malwarebytes", url: "https://malwarebytes.com", description: "Malware protection" },
      { name: "Krebs on Security", url: "https://krebsonsecurity.com", description: "Security news & analysis" }
    ]
  },
  {
    name: "Cloud & DevOps",
    icon: "Cloud",
    sites: [
      { name: "AWS", url: "https://aws.amazon.com", description: "Amazon cloud services" },
      { name: "Google Cloud", url: "https://cloud.google.com", description: "Google cloud platform" },
      { name: "Microsoft Azure", url: "https://azure.microsoft.com", description: "Microsoft cloud services" },
      { name: "Docker", url: "https://docker.com", description: "Container platform" },
      { name: "Kubernetes", url: "https://kubernetes.io", description: "Container orchestration" },
      { name: "Netlify", url: "https://netlify.com", description: "Frontend hosting & CI/CD" },
      { name: "Vercel", url: "https://vercel.com", description: "Frontend cloud platform" },
      { name: "DigitalOcean", url: "https://digitalocean.com", description: "Simple cloud hosting" },
      { name: "Heroku", url: "https://heroku.com", description: "Platform as a service" },
      { name: "Railway", url: "https://railway.app", description: "Deploy apps easily" }
    ]
  },
  {
    name: "APIs & Backend",
    icon: "Database",
    sites: [
      { name: "RapidAPI", url: "https://rapidapi.com", description: "API marketplace" },
      { name: "Postman", url: "https://postman.com", description: "API development & testing" },
      { name: "Swagger", url: "https://swagger.io", description: "API documentation tools" },
      { name: "Firebase", url: "https://firebase.google.com", description: "Google's app platform" },
      { name: "Supabase", url: "https://supabase.com", description: "Open source Firebase" },
      { name: "PlanetScale", url: "https://planetscale.com", description: "Serverless MySQL" },
      { name: "MongoDB Atlas", url: "https://mongodb.com/atlas", description: "Cloud MongoDB" },
      { name: "Auth0", url: "https://auth0.com", description: "Authentication platform" },
      { name: "Stripe", url: "https://stripe.com", description: "Payment processing" },
      { name: "Twilio", url: "https://twilio.com", description: "Communication APIs" }
    ]
  },
  {
    name: "Open Source Resources",
    icon: "GitBranch",
    sites: [
      { name: "GitLab", url: "https://gitlab.com", description: "DevOps platform" },
      { name: "SourceForge", url: "https://sourceforge.net", description: "Open source projects" },
      { name: "Open Source Guide", url: "https://opensource.guide", description: "OSS best practices" },
      { name: "First Contributions", url: "https://firstcontributions.github.io", description: "Start contributing to OSS" },
      { name: "Good First Issues", url: "https://goodfirstissues.com", description: "Beginner-friendly issues" },
      { name: "Up For Grabs", url: "https://up-for-grabs.net", description: "OSS projects seeking help" },
      { name: "CodeTriage", url: "https://codetriage.com", description: "Help maintain OSS" },
      { name: "Apache Software", url: "https://apache.org", description: "Apache Foundation projects" },
      { name: "Linux Foundation", url: "https://linuxfoundation.org", description: "Open source ecosystem" },
      { name: "CNCF", url: "https://cncf.io", description: "Cloud native projects" }
    ]
  },
  {
    name: "Student Helpful Websites",
    icon: "BookOpen",
    sites: [
      { name: "Google Scholar", url: "https://scholar.google.com", description: "Academic search engine" },
      { name: "ResearchGate", url: "https://researchgate.net", description: "Scientific network" },
      { name: "Grammarly", url: "https://grammarly.com", description: "Writing assistant" },
      { name: "Zotero", url: "https://zotero.org", description: "Reference manager" },
      { name: "Wolfram Alpha", url: "https://wolframalpha.com", description: "Computational engine" },
      { name: "Overleaf", url: "https://overleaf.com", description: "LaTeX editor online" },
      { name: "Quizlet", url: "https://quizlet.com", description: "Flashcards & study tools" },
      { name: "Chegg", url: "https://chegg.com", description: "Study help & textbooks" },
      { name: "Academia.edu", url: "https://academia.edu", description: "Share research papers" },
      { name: "SciHub", url: "https://sci-hub.se", description: "Access research papers" }
    ]
  },
  {
    name: "Tech News & Blogs",
    icon: "Newspaper",
    sites: [
      { name: "Hacker News", url: "https://news.ycombinator.com", description: "Tech news aggregator" },
      { name: "TechCrunch", url: "https://techcrunch.com", description: "Startup & tech news" },
      { name: "The Verge", url: "https://theverge.com", description: "Tech & science news" },
      { name: "Wired", url: "https://wired.com", description: "Technology magazine" },
      { name: "Ars Technica", url: "https://arstechnica.com", description: "IT & tech news" },
      { name: "Dev.to", url: "https://dev.to", description: "Developer community" },
      { name: "Hashnode", url: "https://hashnode.com", description: "Developer blogs" },
      { name: "Medium", url: "https://medium.com", description: "Publishing platform" },
      { name: "Reddit Programming", url: "https://reddit.com/r/programming", description: "Programming discussions" },
      { name: "Lobsters", url: "https://lobste.rs", description: "Computing-focused news" }
    ]
  },
  {
    name: "Career & Jobs",
    icon: "Briefcase",
    sites: [
      { name: "LinkedIn", url: "https://linkedin.com", description: "Professional networking" },
      { name: "Indeed", url: "https://indeed.com", description: "Job search engine" },
      { name: "Glassdoor", url: "https://glassdoor.com", description: "Company reviews & salaries" },
      { name: "AngelList", url: "https://angel.co", description: "Startup jobs" },
      { name: "RemoteOK", url: "https://remoteok.com", description: "Remote job board" },
      { name: "We Work Remotely", url: "https://weworkremotely.com", description: "Remote jobs" },
      { name: "Levels.fyi", url: "https://levels.fyi", description: "Tech salary data" },
      { name: "Blind", url: "https://teamblind.com", description: "Anonymous workplace forum" },
      { name: "Hired", url: "https://hired.com", description: "Tech job marketplace" },
      { name: "Triplebyte", url: "https://triplebyte.com", description: "Tech recruiting platform" }
    ]
  },
  {
    name: "Web3 & Blockchain",
    icon: "Coins",
    sites: [
      { name: "Ethereum", url: "https://ethereum.org", description: "Ethereum blockchain" },
      { name: "Solana", url: "https://solana.com", description: "Fast blockchain" },
      { name: "CoinGecko", url: "https://coingecko.com", description: "Crypto data & charts" },
      { name: "OpenSea", url: "https://opensea.io", description: "NFT marketplace" },
      { name: "Etherscan", url: "https://etherscan.io", description: "Ethereum explorer" },
      { name: "MetaMask", url: "https://metamask.io", description: "Crypto wallet" },
      { name: "Alchemy", url: "https://alchemy.com", description: "Web3 development platform" },
      { name: "Chainlink", url: "https://chain.link", description: "Blockchain oracles" },
      { name: "DeFi Llama", url: "https://defillama.com", description: "DeFi analytics" },
      { name: "Mirror", url: "https://mirror.xyz", description: "Web3 publishing" }
    ]
  },
  {
    name: "Media & Entertainment",
    icon: "Film",
    sites: [
      { name: "Spotify", url: "https://spotify.com", description: "Music streaming" },
      { name: "Netflix", url: "https://netflix.com", description: "Video streaming" },
      { name: "Twitch", url: "https://twitch.tv", description: "Live streaming" },
      { name: "SoundCloud", url: "https://soundcloud.com", description: "Audio platform" },
      { name: "IMDb", url: "https://imdb.com", description: "Movie database" },
      { name: "Pexels", url: "https://pexels.com", description: "Free stock photos" },
      { name: "Unsplash", url: "https://unsplash.com", description: "Free high-res photos" },
      { name: "Pixabay", url: "https://pixabay.com", description: "Free images & videos" },
      { name: "Mixkit", url: "https://mixkit.co", description: "Free video assets" },
      { name: "Icons8", url: "https://icons8.com", description: "Icons & illustrations" }
    ]
  },
  {
    name: "Utilities & Tools",
    icon: "Wrench",
    sites: [
      { name: "TinyPNG", url: "https://tinypng.com", description: "Image compression" },
      { name: "Remove.bg", url: "https://remove.bg", description: "Remove image backgrounds" },
      { name: "PDF24", url: "https://pdf24.org", description: "PDF tools" },
      { name: "Speed Test", url: "https://speedtest.net", description: "Internet speed test" },
      { name: "Temp Mail", url: "https://temp-mail.org", description: "Temporary email" },
      { name: "JSON Formatter", url: "https://jsonformatter.org", description: "JSON tools" },
      { name: "Regex101", url: "https://regex101.com", description: "Regex tester" },
      { name: "Carbon", url: "https://carbon.now.sh", description: "Code screenshots" },
      { name: "Excalidraw", url: "https://excalidraw.com", description: "Whiteboard drawings" },
      { name: "Miro", url: "https://miro.com", description: "Collaborative whiteboard" }
    ]
  }
];

export const getAllWebsites = () => {
  return websiteData.flatMap(category => 
    category.sites.map(site => ({
      ...site,
      category: category.name
    }))
  );
};

export const getTotalCount = () => {
  return websiteData.reduce((acc, cat) => acc + cat.sites.length, 0);
};
