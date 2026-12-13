// Once per visit. The site layout runs INTRO_SEEN_SCRIPT in <head> before first paint: it marks <html> "play" or
// "seen", and the CSS shows the overlay only for "play", so there is no overlay without JS and none on a later load
// in the same visit. Kept out of the 'use client' module so the server layout imports the string itself.
export const INTRO_SEEN_KEY = 'corsair-intro-seen';
export const INTRO_SEEN_SCRIPT = `try{var s=0;try{s=sessionStorage.getItem("${INTRO_SEEN_KEY}")}catch(e){}document.documentElement.dataset.intro=s?"seen":"play"}catch(e){}`;
