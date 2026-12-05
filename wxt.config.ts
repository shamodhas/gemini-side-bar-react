import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "wxt"

export default defineConfig({
  modules: ["@wxt-dev/module-react"],
  vite: () => ({
    plugins: [tailwindcss()]
  }),
  manifest: {
    name: "Gemini Side Bar Chat AI",
    icons: {
      16: "/icon/16.png",
      32: "/icon/32.png",
      48: "/icon/48.png",
      96: "/icon/96.png",
      128: "/icon/128.png"
    },
    action: {
      default_icon: {
        16: "/icon/16.png",
        32: "/icon/32.png",
        48: "/icon/48.png"
      }
    },
    permissions: [
      "sidePanel",
      "activeTab",
      "scripting",
      "storage",
      "contextMenus",
      "declarativeNetRequestWithHostAccess"
    ],
    host_permissions: ["https://gemini.google.com/*", "https://*.google.com/*"],
    declarative_net_request: {
      rule_resources: [
        {
          id: "gemini_iframe_rules",
          enabled: true,
          path: "rules.json"
        }
      ]
    }
  }
})
