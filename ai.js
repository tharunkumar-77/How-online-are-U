const productiveSites = [
  'github.com', 'gitlab.com', 'bitbucket.org', 'stackoverflow.com', 'stackexchange.com',
  'superuser.com', 'serverfault.com', 'askubuntu.com', 'notion.so', 'notionhq.com',
  'figma.com', 'docs.google.com', 'drive.google.com', 'sheets.google.com', 'slides.google.com',
  'forms.google.com', 'keep.google.com', 'calendar.google.com', 'meet.google.com', 'google.com',
  'bing.com', 'duckduckgo.com', 'leetcode.com', 'hackerrank.com', 'codewars.com',
  'codeforces.com', 'topcoder.com', 'projecteuler.net', 'exercism.io', 'replit.com',
  'codesandbox.io', 'codepen.io', 'jsfiddle.net', 'glitch.com', 'vercel.com',
  'netlify.com', 'heroku.com', 'render.com', 'railway.app', 'digitalocean.com',
  'aws.amazon.com', 'console.cloud.google.com', 'azure.microsoft.com', 'cloudflare.com',
  'coursera.org', 'udemy.com', 'edx.org', 'khanacademy.org', 'pluralsight.com',
  'skillshare.com', 'linkedin.com', 'brilliant.org', 'mit.edu', 'harvard.edu',
  'stanford.edu', 'yale.edu', 'udacity.com', 'freecodecamp.org', 'theodinproject.com',
  'w3schools.com', 'mdn.mozilla.org', 'developer.mozilla.org', 'css-tricks.com',
  'smashingmagazine.com', 'a11yproject.com', 'web.dev', 'developers.google.com',
  'developer.apple.com', 'docs.microsoft.com', 'learn.microsoft.com', 'docs.aws.amazon.com',
  'kubernetes.io', 'docker.com', 'hub.docker.com', 'terraform.io', 'ansible.com',
  'jenkins.io', 'circleci.com', 'travisci.com', 'jira.atlassian.com', 'confluence.atlassian.com',
  'trello.com', 'asana.com', 'monday.com', 'clickup.com', 'basecamp.com',
  'linear.app', 'airtable.com', 'coda.io', 'miro.com', 'lucidchart.com',
  'whimsical.com', 'excalidraw.com', 'draw.io', 'diagrams.net', 'canva.com',
  'adobe.com', 'sketch.com', 'invisionapp.com', 'zeplin.io', 'abstract.com',
  'framer.com', 'webflow.com', 'squarespace.com', 'wix.com', 'shopify.com',
  'wordpress.org', 'wordpress.com', 'medium.com', 'substack.com', 'hashnode.com',
  'dev.to', 'hackernoon.com', 'towardsdatascience.com', 'arxiv.org', 'researchgate.net',
  'pubmed.ncbi.nlm.nih.gov', 'scholar.google.com', 'semanticscholar.org', 'jstor.org',
  'wolframalpha.com', 'mathworld.wolfram.com', 'symbolab.com', 'desmos.com', 'geogebra.org',
  'overleaf.com', 'latex.codecogs.com', 'grammarly.com', 'hemingwayapp.com', 'deepl.com',
  'translate.google.com', 'duolingo.com', 'anki.net', 'quizlet.com', 'readwise.io',
  'instapaper.com', 'pocket.com', 'goodreads.com', 'libgen.is', 'zlibrary.org',
  'project-gutenberg.org', 'gutenberg.org', 'archive.org', 'wikipedia.org', 'wikimedia.org',
  'wikidata.org', 'investopedia.com', 'bloomberg.com', 'reuters.com', 'apnews.com',
  'bbc.com', 'theguardian.com', 'nytimes.com', 'wsj.com', 'economist.com',
  'ft.com', 'hbr.org', 'mckinsey.com', 'ycombinator.com', 'news.ycombinator.com',
  'producthunt.com', 'techcrunch.com', 'wired.com', 'arstechnica.com', 'theverge.com',
  'venturebeat.com', 'indiehackers.com', 'nomadlist.com', 'remoteok.com', 'wellfound.com',
  'angel.co', 'crunchbase.com', 'typeform.com', 'surveymonkey.com', 'zapier.com',
  'make.com', 'n8n.io', 'ifttt.com', 'pipedream.com', 'postman.com',
  'insomnia.rest', 'swagger.io', 'rapidapi.com', 'stripe.com', 'twilio.com',
  'sendgrid.com', 'mailchimp.com', 'hubspot.com', 'salesforce.com', 'zendesk.com',
  'intercom.com', 'segment.com', 'mixpanel.com', 'amplitude.com', 'hotjar.com',
  'googleanalytics.com', 'analytics.google.com', 'search.google.com', 'semrush.com',
  'ahrefs.com', 'moz.com', 'similarweb.com', 'openai.com', 'anthropic.com',
  'huggingface.co', 'kaggle.com', 'colab.research.google.com', 'jupyter.org', 'anaconda.com',
  'pytorch.org', 'tensorflow.org', 'scikit-learn.org', 'numpy.org', 'pandas.pydata.org',
  'matplotlib.org', 'seaborn.pydata.org', 'plotly.com', 'streamlit.io', 'gradio.app',
  'weights-biases.ai', 'wandb.ai', 'roboflow.com', 'labelbox.com', 'scale.com',
  'deepmind.com', 'paperswithcode.com', 'fast.ai', 'elements.envato.com', 'unsplash.com',
  'pexels.com', 'pixabay.com', 'flaticon.com', 'fontawesome.com', 'fonts.google.com',
  'iconfinder.com', 'noun-project.com', 'coolors.co', 'color.adobe.com', 'paletton.com',
  'contrast-ratio.com', 'validator.w3.org', 'pagespeed.web.dev', 'gtmetrix.com',
  'pingdom.com', 'webpagetest.org', 'browserstack.com', 'lambdatest.com', 'saucelabs.com',
  'cypress.io', 'playwright.dev', 'selenium.dev', 'jest.io', 'testing-library.com',
  'vitest.dev', 'prettier.io', 'eslint.org', 'typescript.org', 'typescriptlang.org',
  'babel.io', 'webpack.js.org', 'vitejs.dev', 'rollupjs.org', 'esbuild.github.io',
  'turborepo.org', 'nx.dev', 'lerna.js.org', 'npmjs.com', 'yarnpkg.com',
  'pnpm.io', 'bun.sh', 'deno.com', 'nodejs.org', 'python.org',
  'rust-lang.org', 'golang.org', 'kotlinlang.org', 'swift.org', 'php.net',
  'laravel.com', 'symfony.com', 'django-project.com', 'fastapi.tiangolo.com',
  'flask.palletsprojects.com', 'ruby-lang.org', 'rubyonrails.org', 'spring.io',
  'dotnet.microsoft.com', 'reactjs.org', 'vuejs.org', 'angular.io', 'svelte.dev',
  'nextjs.org', 'nuxt.com', 'remix.run', 'astro.build', 'tailwindcss.com',
  'getbootstrap.com', 'chakra-ui.com', 'mui.com', 'radix-ui.com', 'shadcn.ui',
  'prisma.io', 'drizzle-orm.com', 'supabase.com', 'firebase.google.com', 'planetscale.com',
  'neon.tech', 'mongodb.com', 'postgresql.org', 'mysql.com', 'redis.io',
  'elasticsearch.com', 'graphql.org', 'apollographql.com', 'relay.dev', 'trpc.io',
  'socket.io', 'express.js.com', 'fastify.io', 'nestjs.com', 'hono.dev',
  'raycast.com', 'alfred.app', 'obsidian.md', 'logseq.com', 'roamresearch.com',
  'bear.app', 'craft.do', 'ulysses.app', 'scrivener.com', 'typora.io',
  'markdownguide.org', '1password.com', 'lastpass.com', 'bitwarden.com', 'dashlane.com',
  'nordvpn.com', 'expressvpn.com', 'protonvpn.com', 'protonmail.com', 'tutanota.com',
  'fastmail.com', 'hey.com', 'superhuman.com', 'spark.readdle.com', 'calendly.com',
  'doodle.com', 'savvycal.com', 'cal.com', 'zoom.us', 'whereby.com',
  'loom.com', 'screen.so', 'tuple.app', 'around.co', 'gather.town',
  'slack.com', 'discord.com', 'teams.microsoft.com', 'telegram.org', 'signal.org',
  'dropbox.com', 'box.com', 'onedrive.com', 'icloud.com', 'backblaze.com',
  'devdocs.io', 'cheatography.com', 'quickref.me', 'tldr.sh', 'explainshell.com',
  'regex101.com', 'regexr.com', 'jsonformatter.org', 'jsonlint.com', 'base64encode.org',
  'crontab.guru', 'epochconverter.com', 'tableconvert.com', 'convertcsv.com',
  'carbon.now.sh', 'ray.so', 'readme.so', 'shields.io', 'choosealicense.com',
  'gitignore.io', 'toptal.com', 'upwork.com', 'fiverr.com', 'freelancer.com',
  'contra.com', 'hired.com', 'glassdoor.com', 'indeed.com', 'monster.com',
  'levels.fyi', 'techinterviewhandbook.org', 'neetcode.io', 'algoexpert.io',
  'systemdesignprimer.com', 'designgurus.io',
];

const wasteSites = [
  'youtube.com', 'instagram.com', 'twitter.com', 'x.com', 'facebook.com',
  'tiktok.com', 'reddit.com', 'netflix.com', 'twitch.tv', 'snapchat.com',
  'pinterest.com', 'tumblr.com', 'digg.com', 'buzzfeed.com', 'vimeo.com',
  'dailymotion.com', '9gag.com', 'imgur.com', 'ifunny.co', 'cheezburger.com',
  'knowyourmeme.com', 'ebaumsworld.com', 'break.com', 'collegehumor.com',
  'funnyordie.com', 'thechive.com', 'ladbible.com', 'unilad.com', 'viralnova.com',
  'upworthy.com', 'boredpanda.com', 'myspace.com', 'bebo.com', 'friendster.com',
  'hi5.com', 'tagged.com', 'meetme.com', 'yubo.live', 'spotafriend.com',
  'periscope.tv', 'clubhouse.com', 'houseparty.com', 'marco-polo.com', 'fling.com',
  'omegle.com', 'chatroulette.com', 'monkey.cool', 'hoop.app', 'whisper.sh',
  'yik-yak.com', 'sarahah.com', 'tellonym.me', 'lipsi.me', 'curious.cat',
  'retrospring.net', 'ngl.link', 'locket.camera', 'zenly.com', 'spacehey.com',
  'gab.com', 'parler.com', 'mewe.com', 'minds.com', 'truth.social',
  'gettr.com', 'rumble.com', 'odysee.com', 'bitchute.com', 'brighteon.com',
  'frankspeech.com', 'newsmax.com', 'oann.com', 'infowars.com', 'breitbart.com',
  'worldstar.com', 'worldstarhiphop.com', 'liveleak.com', 'goregrish.com',
  'efukt.com', 'mlive.com', 'espn.com', 'bleacherreport.com', 'sportingnews.com',
  'deadspin.com', 'the-ringer.com', 'barstoolsports.com', 'outkick.com',
  'fansided.com', 'cbssports.com', 'nbcsports.com', 'foxsports.com', 'goal.com',
  '90min.com', 'givemesport.com', 'skysports.com', 'draftkings.com', 'fanduel.com',
  'betmgm.com', 'caesarssportsbook.com', 'pointsbet.com', 'unibet.com', 'bet365.com',
  'williamhill.com', 'paddy-power.com', 'betway.com', '888sport.com', 'bovada.lv',
  'mybookie.ag', 'betonline.ag', 'gtbets.eu', 'cloudbet.com', 'sportsbet.com.au',
  'tabcorp.com.au', 'pokerstars.com', 'partypoker.com', '888poker.com', 'ggpoker.com',
  'wsop.com', 'acr.eu', 'americas-cardroom.com', 'ignitioncasino.eu', 'bodog.eu',
  'slotomania.com', 'doubledown.com', 'casino.com', '888casino.com', 'leovegas.com',
  'casumo.com', 'mr.green', 'betsson.com', 'casinoroom.com', 'rizk.com',
  'videoslots.com', 'casinoheroes.com', 'bgo.com', 'dragonara-casino.com',
  'gamingclub.com', 'goldenpalace.com', 'silversands.com', 'springbokacasino.co.za',
  'luckyred.com', 'slotocash.im', 'inetbet.eu', 'coolcat-casino.com', 'silver-oak.com',
  'uptown-aces.com', 'planet7casino.com', 'aladdins-gold.im', 'cirrus-casino.com',
  'miami-club.com', 'manhattan-slots.com', 'old-havana.com', 'casino-titan.im',
  'thebes-casino.com', 'mixer.com', 'trovo.live', 'nimo.tv', 'dlive.tv',
  'kick.com', 'caffeine.tv', 'streamlabs.com', 'gameflip.com', 'g2g.com',
  'playerauctions.com', 'epicnpc.com', 'z2u.com', 'eldorado.gg', 'playerup.com',
  'odealo.com', 'mmoga.com', 'igvault.com', 'itemsea.com', 'skinport.com',
  'buff163.com', 'steam.community', 'steamcommunity.com', 'steampowered.com',
  'epicgames.com', 'ea.com', 'ubisoft.com', 'activision.com', 'blizzard.com',
  'gog.com', 'origin.com', 'battle.net', 'roblox.com', 'minecraft.net',
  'fortnite.com', 'leagueoflegends.com', 'dota2.com', 'valorant.com',
  'overwatchleague.com', 'callofduty.com', 'gta5.com', 'rockstargames.com',
  '2k.com', 'bethesda.net', 'zenimax.com', 'crytek.com', 'ign.com',
  'gamespot.com', 'kotaku.com', 'polygon.com', 'pcgamer.com', 'eurogamer.net',
  'destructoid.com', 'gamedeveloper.com', 'gamasutra.com', 'rpgamer.com', 'rpgfan.com',
  'siliconera.com', 'nintendolife.com', 'purexbox.com', 'truetrophies.com',
  'trueachievements.com', 'exophase.com', 'psn.playstation.com', 'xbox.com',
  'nintendo.com', 'meta.com', 'oculus.com', 'crunchyroll.com', 'funimation.com',
  'animelab.com', 'vrv.co', 'hidive.com', 'aniwatch.to', 'gogoanime.run',
  'animixplay.to', 'zoro.to', '9anime.to', 'kissanime.ru', 'myanimelist.net',
  'anilist.co', 'anime-planet.com', 'animenewsnetwork.com', 'comixology.com',
  'webtoons.com', 'tapas.io', 'mangadex.org', 'mangakakalot.com', 'manganelo.com',
  'mangatown.com', 'mangahere.cc', 'readmanga.today', 'mangafast.net',
  'readmangaonline.net', 'mangapanda.com', 'mangafreak.net', 'mangaowl.net',
  'mangareader.to', 'spotify.com', 'soundcloud.com', 'apple.com/music',
  'music.amazon.com', 'tidal.com', 'deezer.com', 'pandora.com', 'last.fm',
  'bandcamp.com', 'audiomack.com', 'resso.com', 'boomplay.com', 'gaana.com',
  'jiosaavn.com', 'wynk.in', 'raaga.com', 'hungama.com', 'saavn.com',
  'gossip-cop.com', 'tmz.com', 'perez-hilton.com', 'people.com', 'usmagazine.com',
  'eonline.com', 'hollywoodlife.com', 'justjared.com', 'dlisted.com',
  'ohnotheydidnt.livejournal.com', 'pagesix.com', 'radaronline.com',
  'nationalenquirer.com', 'starsmagazine.com', 'okmagazine.com', 'hellomagazine.com',
  'closerweekly.com', 'intouchweekly.com', 'lifeandstylemag.com', 'soapoperadigest.com',
  'tvguide.com', 'tvline.com', 'deadline.com', 'variety.com', 'hollywoodreporter.com',
  'indiewire.com', 'slashfilm.com', 'filmschoolrejects.com', 'rottentomatoes.com',
  'imdb.com', 'letterboxd.com', 'fandango.com', 'moviefone.com', 'cinemablend.com',
  'screenrant.com', 'comingsoon.net', 'collider.com', 'empireonline.com',
  'totalfilm.com', 'lovemovies.com', 'free-streaming.com', '123movies.com',
  'fmovies.to', 'solarmovie.pe', 'putlocker.com', 'yesmovies.ag', 'openload.co',
  'streamango.com', 'vidcloud.co', 'gostream.site', 'soap2day.to', 'hurawatch.app',
  '6movies.net', 'lookmovie.ag', '2embed.to', 'vidsrc.me', 'flixhq.to',
  'bflix.gg', 'cineb.net', '4anime.gg', 'wcofun.com', 'kimcartoon.li',
  'watchcartoononline.io', 'kissanime.com.ru', '9cartoons.net', 'toonget.com',
  'cartoonhd.watch', 'kisscartoon.info', 'nickelodeon.com', 'cartoonnetwork.com',
  'disneyplus.com', 'hulu.com', 'hbomax.com', 'peacocktv.com', 'paramountplus.com',
  'applety.com', 'shudder.com', 'mubi.com', 'criterion.com', 'kodi.tv',
  'plex.tv', 'emby.media', 'jellyfin.org', 'stremio.com', 'popcorntime.app',
  'yts.mx', 'rarbg.to', 'thepiratebay.org', '1337x.to', 'limetorrents.info',
  'torrentz2.eu', 'zooqle.com', 'torrentgalaxy.to', 'magnetdl.com', 'bitsearch.to',
  'snowfl.com', 'torrent.com', 'extratorrent.ag', 'glodls.to', 'bt4gprx.com',
  'idope.se', 'isohunt.to', 'rutracker.org', 'nnm-club.me', 'pornolab.net',
  'kinozal.tv', 'tapochek.net', 'animelayer.ru', 'anidub.com', 'shikimori.one',
  'findanime.me', 'smotret-anime.ru', 'jut.su', 'animego.org',
];

const PRODUCTIVE_SET = new Set(productiveSites.map((s) => s.toLowerCase()));
const WASTE_SET = new Set(wasteSites.map((s) => s.toLowerCase()));

function todayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `data_${y}-${m}-${d}`;
}

function formatHours(sec) {
  const h = sec / 3600;
  if (h >= 1) {
    const rounded = Math.round(h * 10) / 10;
    return `${rounded}h`;
  }
  const m = Math.max(1, Math.round(sec / 60));
  return `${m}m`;
}

function classifyDomain(domain) {
  const d = (domain || '').toLowerCase();
  if (PRODUCTIVE_SET.has(d)) return 'productive';
  if (WASTE_SET.has(d)) return 'waste';
  return 'neutral';
}

function buildSummary(buckets, sortedDomains) {
  const productiveTop = sortedDomains.find(([dom]) => classifyDomain(dom) === 'productive');
  const wasteTop = sortedDomains.find(([dom]) => classifyDomain(dom) === 'waste');

  const parts = [];
  if (productiveTop) {
    parts.push(`Most productive time on ${productiveTop[0]} (${formatHours(productiveTop[1])}).`);
  } else if (sortedDomains.length > 0) {
    parts.push(`Top site is ${sortedDomains[0][0]} (${formatHours(sortedDomains[0][1])}).`);
  } else {
    parts.push('No activity has been tracked yet today.');
  }

  if (wasteTop) {
    parts.push(`Biggest distraction is ${wasteTop[0]} (${formatHours(wasteTop[1])}).`);
  } else if (buckets.productive > 0) {
    parts.push('No major time-waster sites in the mix so far.');
  } else {
    parts.push('No clear waste sites yet, but most time is on uncategorized domains.');
  }

  return parts.join(' ');
}

function buildProjection(score, hour) {
  if (hour < 14) {
    if (score < 40) {
      return 'At this rate, the day is heading toward an unproductive end — change course soon.';
    }
    if (score > 60) {
      return "Strong start — the day is on track to be a great productive one.";
    }
    return 'A mixed start — the next few hours will decide which way the day tips.';
  }
  if (score < 40) {
    return 'The remaining hours are critical to turn the day around.';
  }
  if (score > 60) {
    return 'The day is already a productive success — keep the momentum going.';
  }
  return 'A balanced afternoon — small focused blocks can still push the day into the green.';
}

export async function runAIAnalysis() {
  const dateKey = todayKey();
  const local = await chrome.storage.local.get(dateKey);
  const domains = local[dateKey] || {};

  let productiveSeconds = 0;
  let wasteSeconds = 0;
  let neutralSeconds = 0;

  for (const [domain, secs] of Object.entries(domains)) {
    const seconds = Number(secs) || 0;
    if (seconds <= 0) continue;
    const cls = classifyDomain(domain);
    if (cls === 'productive') productiveSeconds += seconds;
    else if (cls === 'waste') wasteSeconds += seconds;
    else neutralSeconds += seconds;
  }

  const total = productiveSeconds + wasteSeconds + neutralSeconds;
  const score = total > 0 ? Math.round((productiveSeconds / total) * 100) : 0;

  let verdict;
  if (score > 60) verdict = 'productive';
  else if (score >= 30) verdict = 'mixed';
  else verdict = 'lazy';

  const sortedDomains = Object.entries(domains)
    .filter(([, s]) => Number(s) > 0)
    .sort((a, b) => b[1] - a[1]);

  const buckets = { productive: productiveSeconds, waste: wasteSeconds, neutral: neutralSeconds };
  const summary = total > 0
    ? buildSummary(buckets, sortedDomains)
    : 'No activity has been tracked yet today. Browse a bit and check back.';

  const projection = total > 0
    ? buildProjection(score, new Date().getHours())
    : 'Too early to project the full day.';

  const result = {
    verdict,
    score,
    summary,
    projection,
    generatedAt: Date.now(),
  };

  const verdictKey = `aiVerdict_${dateKey.replace('data_', '')}`;
  await chrome.storage.local.set({ [verdictKey]: result });
  return result;
}
