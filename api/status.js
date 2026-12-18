const SERVICES = [
  { id: "id", name: "PINKORI ID", url: "https://pinkori-id.vercel.app" },
  { id: "game", name: "PINKORI Multiplayer", url: "https://pinkori-game.vercel.app" },
  { id: "friends", name: "PINKORI Friend Module", url: "https://pinkori-friend.vercel.app" },
  { id: "friends-site", name: "PINKORI Friends", url: "https://pinkori-friends.vercel.app/" },
  { id: "messages", name: "PINKORI Text Chat", url: "https://pinkori-text-chat.vercel.app" },
  { id: "notifications", name: "PINKORI Notifications", url: "https://pinkori-notifications.vercel.app/" },
  { id: "voice", name: "PINKORI Voice Chat", url: "https://pinkori-voice-chat.vercel.app" },
  { id: "studio", name: "PINKORI Studio", url: "https://pinkoristudio.vercel.app" },
  { id: "studio-mobile", name: "PINKORI Studio Mobile", url: "https://pinkoristudio-mobile.vercel.app/" },
  { id: "cdn", name: "PINKORI CDN", url: "https://pinkori-cdn.vercel.app" },
  { id: "registration", name: "Account Registration", url: "https://pinkori-id.vercel.app" },
  { id: "web", name: "PINKORI Web Client", url: "https://pinkori.vercel.app/" },
  { id: "mobile", name: "PINKORI Mobile Client", url: "https://pinkori-mobile-client.vercel.app/" },
  { id: "profile", name: "PINKORI Profile", url: "https://pinkori-profile.vercel.app/" },
  { id: "avatar", name: "PINKORI Avatar", url: "https://pinkori-avatar.vercel.app/" },
  { id: "market", name: "PINKORI Market", url: "https://pinkori-marketplace.vercel.app/" },
  { id: "age-verification", name: "PINKORI Age Verification", url: "https://pinkori-age-verifikation.vercel.app/" },
  { id: "quick-sign-in", name: "PINKORI Quick Sign-in", url: "https://quick-sign-in.vercel.app/" },
  { id: "quick-sign-in-login", name: "PINKORI Quick Sign-in Login", url: "https://log-in-quick-sign-in.vercel.app/" },
  { id: "models", name: "PINKORI Models", url: "https://pinkori-models.vercel.app/" },
  { id: "support", name: "PINKORI Support", url: "https://pinkori-support.vercel.app/" },
  { id: "avatar-accessories-backwaist", name: "PINKORI Avatar Accessories Backwaist", url: "https://pinkori-avatar-accesories-backwaist.vercel.app/" },
  { id: "avatar-accessories-sholder", name: "PINKORI Avatar Accessories Sholder", url: "https://pinkori-avatar-accesories-sholder.vercel.app/" },
  { id: "avatar-accessories-face", name: "PINKORI Avatar Accessories Face", url: "https://pinkori-avatar-accesories-face.vercel.app/" },
  { id: "avatar-accessories-head", name: "PINKORI Avatar Accessories Head", url: "https://pinkori-avatar-accesories-head.vercel.app/" },
  { id: "avatar-pants", name: "PINKORI Avatar Pants", url: "https://pinkori-avatar-pants.vercel.app/" },
  { id: "avatar-t-shirts", name: "PINKORI Avatar T-Shirts", url: "https://pinkori-avatar-t-shirts.vercel.app/" },
  { id: "avatar-shirts", name: "PINKORI Avatar Shirts", url: "https://pinkori-avatar-shirts.vercel.app/" },
  { id: "avatar-face", name: "PINKORI Avatar Face", url: "https://pinkori-avatar-face.vercel.app/" },
  { id: "avatar-head", name: "PINKORI Avatar Head", url: "https://pinkori-avatar-head.vercel.app/" },
  { id: "avatar-hair", name: "PINKORI Avatar Hair", url: "https://pinkori-avatar-hair.vercel.app/" },
  { id: "avatar-backgrounds", name: "PINKORI Avatar Backgrounds", url: "https://pinkori-avatar-backgrounds.vercel.app/" },
  { id: "create-models", name: "PINKORI Create Models", url: "https://pinkori-create-models.vercel.app/" },
  { id: "create-audio", name: "PINKORI Create Audio", url: "https://pinkori-create-audio.vercel.app/" },
  { id: "call-voice", name: "PINKORI Call Voice", url: "https://pinkori-call-voice.vercel.app/" },
  { id: "call-video", name: "PINKORI Call Video", url: "https://pinkori-call-video.vercel.app/" },
  { id: "pibux", name: "PINKORI Pibux", url: "https://pinkori-pibux.vercel.app/" },
  { id: "open-game-details", name: "PINKORI Open Game Details", url: "https://pinkori-open-game-detals.vercel.app/" },
  { id: "messanges", name: "PINKORI Messanges", url: "https://pinkori-messanges.vercel.app/" },
  { id: "status-account", name: "PINKORI Status Account", url: "https://pinkori-status-account.vercel.app/" },
  { id: "create-communities", name: "PINKORI Create Communities", url: "https://pinkori-create-communities.vercel.app/" },
  { id: "moderation", name: "PINKORI Moderation", url: "https://pinkori-moderation.vercel.app/" },
  { id: "create-favorites", name: "PINKORI Create Favorites", url: "https://pinkori-create-favorites.vercel.app/" },
  { id: "followers", name: "PINKORI Followers", url: "https://pinkori-followers.vercel.app/" },
  { id: "create-avatar-backgrounds", name: "PINKORI Create Avatar Backgrounds", url: "https://pinkori-create-avatar-backgrounds.vercel.app/" },
  { id: "create-avatar-hair", name: "PINKORI Create Avatar Hair", url: "https://pinkori-create-avatar-hair.vercel.app/" },
  { id: "create-avatar-head", name: "PINKORI Create Avatar Head", url: "https://pinkori-create-avatar-head.vercel.app/" },
  { id: "create-avatar-face", name: "PINKORI Create Avatar Face", url: "https://pinkori-create-avatar-face.vercel.app/" },
  { id: "create-avatar-shirts", name: "PINKORI Create Avatar Shirts", url: "https://pinkori-create-avatar-shirts.vercel.app/" },
  { id: "create-avatar-t-shirts", name: "PINKORI Create Avatar T-Shirts", url: "https://pinkori-create-avatar-t-shirts.vercel.app/" },
  { id: "create-avatar-pants", name: "PINKORI Create Avatar Pants", url: "https://pinkori-create-avatar-pants.vercel.app/" },
  { id: "create-avatar-accessories-head", name: "PINKORI Create Avatar Accessories Head", url: "https://pinkori-create-avatar-accesories-head.vercel.app/" },
  { id: "create-avatar-accessories-face", name: "PINKORI Create Avatar Accessories Face", url: "https://pinkori-create-avatar-accesories-face.vercel.app/" },
  { id: "terms", name: "PINKORI Terms & Privacy", url: "https://pinkori-terms.vercel.app/" },
  { id: "customize", name: "PINKORI Customize", url: "https://pinkori-customize.vercel.app/" },
  { id: "play-game", name: "PINKORI Play Game", url: "https://pinkori-play-game.vercel.app/" },
  { id: "continue-playing", name: "PINKORI Continue Playing", url: "https://continue-playing.vercel.app/" }
];

async function probe(service) {
  const started = Date.now();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(service.url, {
      method: "GET",
      redirect: "follow",
      cache: "no-store",
      signal: controller.signal,
      headers: { "user-agent": "PINKORI-Status/1.0" }
    });
    const latency = Date.now() - started;
    const ok = response.status >= 200 && response.status < 400;
    return {
      id: service.id,
      name: service.name,
      status: ok ? "operational" : "down",
      httpStatus: response.status,
      latency,
      checkedAt: new Date().toISOString()
    };
  } catch (error) {
    return {
      id: service.id,
      name: service.name,
      status: "down",
      httpStatus: null,
      latency: Date.now() - started,
      error: error && error.name === "AbortError" ? "Timeout" : "Connection failed",
      checkedAt: new Date().toISOString()
    };
  } finally {
    clearTimeout(timer);
  }
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });

  const results = await Promise.all(SERVICES.map(probe));
  const down = results.filter(item => item.status === "down").length;
  const overall = down === 0 ? "operational" : down === results.length ? "down" : "degraded";
  return res.status(200).json({
    overall,
    services: results,
    checkedAt: new Date().toISOString(),
    refreshSeconds: 30
  });
};