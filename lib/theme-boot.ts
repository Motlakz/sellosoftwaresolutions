export const THEME_KEY = "sello-theme";

/** Runs before paint (inlined in <head>) so a saved dark theme never flashes light. */
export const THEME_BOOT = `try{var t=localStorage.getItem("${THEME_KEY}");if(t==="dark"||t==="light")document.documentElement.dataset.theme=t;}catch(e){}`;
