import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const renderHost = process.env.RENDER_EXTERNAL_HOSTNAME;

export default defineConfig({
  vite: {
    server: {
      host: "0.0.0.0",
      allowedHosts: renderHost
        ? [renderHost, "localhost", "127.0.0.1"]
        : true,
    },
    preview: {
      host: "0.0.0.0",
      allowedHosts: renderHost
        ? [renderHost, "localhost", "127.0.0.1"]
        : true,
    },
  },
});
