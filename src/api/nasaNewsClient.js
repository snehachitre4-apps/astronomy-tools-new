// Hubble's and Webb's dedicated "latest images" APIs (hubblesite.org/api/v3,
// webbtelescope.org/api/v3) are dead — NASA retired both sites and now
// blanket-redirects them to science.nasa.gov. That site runs a live public
// WordPress REST API, so we use it to pull each mission's latest article
// (title, image, blurb, link) as a stand-in for a per-telescope feed.
//
// Filtering by full-text search (?search=Hubble) turned out to be flaky —
// it intermittently returned zero results for "Hubble" while "Webb" worked
// fine, for reasons unclear (undocumented, unofficial use of this API).
// Filtering by the actual "science-org" taxonomy term ID for each mission's
// press-release category is reliable and semantically correct instead.
const SCIENCE_ORG_TERM_IDS = {
  hubble: 9368, // "Hubble Science Releases"
  webb: 20137, // "Webb Science Releases"
};

const CREDITS = {
  hubble: "NASA/ESA/STScI",
  webb: "NASA/ESA/CSA/STScI",
};

function decodeHtmlEntities(text) {
  const el = document.createElement("textarea");
  el.innerHTML = text;
  return el.value;
}

function stripHtmlTags(html) {
  const el = document.createElement("div");
  el.innerHTML = html;
  return decodeHtmlEntities(el.textContent || "").trim();
}

export async function fetchLatestMissionArticle(mission) {
  const termId = SCIENCE_ORG_TERM_IDS[mission];
  const url = new URL("https://science.nasa.gov/wp-json/wp/v2/posts");
  url.searchParams.set("science-org", String(termId));
  url.searchParams.set("per_page", "1");
  url.searchParams.set("orderby", "date");
  url.searchParams.set("order", "desc");
  url.searchParams.set("_embed", "wp:featuredmedia");

  const response = await fetch(url.toString());
  if (!response.ok) {
    throw new Error(`Status: ${response.status}`);
  }

  const [post] = await response.json();
  if (!post) {
    throw new Error(`No recent ${mission} articles found.`);
  }

  const media = post._embedded?.["wp:featuredmedia"]?.[0];

  return {
    title: decodeHtmlEntities(post.title?.rendered || ""),
    media_type: "image",
    url: media?.source_url,
    date: post.date ? post.date.slice(0, 10) : "",
    explanation: stripHtmlTags(post.excerpt?.rendered || ""),
    copyright: CREDITS[mission],
    sourceUrl: post.link,
  };
}
