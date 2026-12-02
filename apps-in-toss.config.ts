import { defineConfig } from "@apps-in-toss/web-framework/config";

export default defineConfig({
  appName: "lifedeal",
  permissions: [],
  webView: {},
  webBundleDir: "dist",
  navigationBar: {
    withTitle: true,
    withBackButton: true,
    withHomeButton: false,
  },
});
