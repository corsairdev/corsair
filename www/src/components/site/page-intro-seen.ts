// Once per visit. The site layout runs INTRO_SEEN_SCRIPT in <head> before first paint: it marks <html> "play" or
// "seen", and the CSS shows the overlay only for "play", so there is no overlay without JS and none on a later load
// in the same visit; it also marks the visit seen, so a reload mid-intro does not replay it. Kept out of the 'use client' module so the server layout imports the string itself.
export const INTRO_SEEN_KEY = 'corsair-intro-seen';
export const INTRO_SEEN_SCRIPT = `try{var s=0;try{s=sessionStorage.getItem("${INTRO_SEEN_KEY}");sessionStorage.setItem("${INTRO_SEEN_KEY}","1")}catch(e){}document.documentElement.dataset.intro=s?"seen":"play"}catch(e){}`;
