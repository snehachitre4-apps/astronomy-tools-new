// NASA's official api.nasa.gov/mars-photos endpoint proxies to a third-party
// Heroku app that has been decommissioned (confirmed dead as of 2026-07 —
// every request returns Heroku's "No such app" error page). These JPL raw
// image feeds are live, current replacements. They're two unrelated API
// systems per rover, no api_key required.
const PER_PAGE = 12;
const FETCH_TIMEOUT_MS = 8000;

// The legacy feed backing Perseverance hangs/times out server-side on deep
// pagination offsets (confirmed: page 0 responds in under a second, but
// deep offsets can take 15s+ or never respond at all — a backend
// performance issue on NASA's end, not something we control). Capping how
// deep we'll page into it keeps requests fast and reliable, at the cost of
// only sampling from Perseverance's most recent ~24,000 raw images instead
// of its full multi-year archive.
const MAX_PAGE_BY_ROVER = {
  perseverance: 2000,
};

function formatInstrumentName(raw) {
  if (!raw) return "Unknown Camera";
  return raw
    .split("_")
    .map((word) => word.charAt(0) + word.slice(1).toLowerCase())
    .join(" ");
}

async function fetchWithTimeout(url, timeoutMs = FETCH_TIMEOUT_MS) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { signal: controller.signal });
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error("Request timed out.");
    }
    throw error;
  } finally {
    clearTimeout(timer);
  }
}

async function fetchCuriosityPage(page) {
  const url = new URL("https://mars.nasa.gov/api/v1/raw_image_items/");
  url.searchParams.set("order", "sol desc");
  url.searchParams.set("per_page", String(PER_PAGE));
  url.searchParams.set("page", String(page));
  url.searchParams.set("condition_1", "msl:mission");

  const response = await fetchWithTimeout(url.toString());
  if (!response.ok) {
    throw new Error(`Status: ${response.status}`);
  }
  const result = await response.json();

  return {
    total: result.total || 0,
    photos: (result.items || []).map((item) => ({
      id: item.id,
      img_src: item.https_url || item.url,
      camera: { full_name: formatInstrumentName(item.instrument) },
      sol: item.sol,
      earth_date: item.date_taken ? item.date_taken.slice(0, 10) : "",
    })),
  };
}

async function fetchPerseverancePage(page) {
  const url = new URL("https://mars.nasa.gov/rss/api/");
  url.searchParams.set("feed", "raw_images");
  url.searchParams.set("category", "mars2020");
  url.searchParams.set("feedtype", "json");
  url.searchParams.set("num", String(PER_PAGE));
  url.searchParams.set("page", String(page));
  url.searchParams.set("order", "sol desc");
  url.searchParams.set("search", "");
  url.searchParams.set("extended", "");

  const response = await fetchWithTimeout(url.toString());
  if (!response.ok) {
    throw new Error(`Status: ${response.status}`);
  }
  const result = await response.json();

  return {
    // NOTE: this legacy feed reports two different totals — total_images
    // (full mission count) and total_results (the actually-paginable
    // subset). Using total_images as the pagination bound produces empty
    // pages past ~554k; total_results is the correct bound.
    total: result.total_results || 0,
    photos: (result.images || []).map((image) => ({
      id: image.imageid,
      img_src:
        image.image_files?.large ||
        image.image_files?.medium ||
        image.image_files?.full_res,
      camera: { full_name: formatInstrumentName(image.camera?.instrument) },
      sol: image.sol,
      earth_date: image.date_taken_utc ? image.date_taken_utc.slice(0, 10) : "",
    })),
  };
}

const ROVER_FETCHERS = {
  curiosity: fetchCuriosityPage,
  perseverance: fetchPerseverancePage,
};

export async function fetchRandomRoverPhotos(rover) {
  const fetchPage = ROVER_FETCHERS[rover];
  if (!fetchPage) {
    throw new Error(`Unknown rover: ${rover}`);
  }

  const first = await fetchPage(0);
  let totalPages = Math.max(1, Math.floor(first.total / PER_PAGE));
  const cap = MAX_PAGE_BY_ROVER[rover];
  if (cap) {
    totalPages = Math.min(totalPages, cap);
  }
  const randomPage = Math.floor(Math.random() * totalPages);

  if (randomPage === 0) {
    return { photos: first.photos };
  }

  try {
    const page = await fetchPage(randomPage);
    if (page.photos.length > 0) {
      return { photos: page.photos };
    }
  } catch {
    // Deep-page request failed or timed out — fall back to the known-good
    // first page rather than leaving the caller with nothing.
  }

  return { photos: first.photos };
}
