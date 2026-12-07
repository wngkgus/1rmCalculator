export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const legacy = ["1rm","bench-press-1rm","squat-1rm","deadlift-1rm","shoulder-press-1rm","overhead-press-1rm","strength-level","rpe","bmi","calorie","macro","diet","running"];
    const legacyPaths = new Set(legacy.flatMap(p => ["/" + p, "/" + p + ".html"]));

    if (legacyPaths.has(url.pathname)) {
      url.hostname = "1rmcalculator.kr";
      url.protocol = "https:";
      url.pathname = "/";
      return Response.redirect(url.toString(), 301);
    }

    if (url.hostname === "1rmcalculator.wngkgus.workers.dev") {
      url.hostname = "1rmcalculator.kr";
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }

    return env.ASSETS.fetch(request);
  },
};
