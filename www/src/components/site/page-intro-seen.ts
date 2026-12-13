// Once per visit. The site layout runs INTRO_SEEN_SCRIPT in <head> before first paint: it marks <html> "play" or
// "seen", and the CSS shows the overlay only for "play", so there is no overlay without JS. It plays only when motion
// is allowed and sessionStorage works (a storage error or reduced motion means "seen", and reduced motion leaves the
// visit flag unused). It marks the visit seen at once, so a reload mid-intro does not replay it, and clears the
// overlay itself at 2.5 s in case React or the CSS animation never runs. Kept out of the 'use client' module so the
// server layout imports the string itself.
const KEY = 'corsair-intro-seen';
export const INTRO_SEEN_SCRIPT = `try{var d=document.documentElement,p=0;try{p=!matchMedia("(prefers-reduced-motion: reduce)").matches&&!sessionStorage.getItem("${KEY}");if(p)sessionStorage.setItem("${KEY}","1")}catch(e){p=0}d.dataset.intro=p?"play":"seen";if(p)setTimeout(function(){d.dataset.intro="seen"},2500)}catch(e){}`;
