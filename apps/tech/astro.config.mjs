import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
export default defineConfig({
  integrations: [mdx()],
  markdown: { shikiConfig: { theme: "one-dark-pro" } },
  vite: {
    plugins: [
      {
        name: "omit-duplicate-chart",
        enforce: "pre",
        transform(code, id) {
          if (id.endsWith("/py-matplotlib.mdx"))
            return code.replace(
              '<img src="/public/assets/py_matplotlib01.png" alt=""/>',
              "",
            );
        },
      },
    ],
  },
});
