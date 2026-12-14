const local = import.meta.env.DEV;
export const home =
  import.meta.env.PUBLIC_MAIN_URL ||
  (local ? "http://localhost:4321" : "https://dwaterson.org");
export const english =
  import.meta.env.PUBLIC_ENGLISH_URL ||
  (local ? "http://localhost:4322" : "https://english.dwaterson.org");
export const tech =
  import.meta.env.PUBLIC_TECH_URL ||
  (local ? "http://localhost:4323" : "https://tech.dwaterson.org");
