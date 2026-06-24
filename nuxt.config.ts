// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  modules: ["@nuxtjs/tailwindcss", "shadcn-nuxt"],
  shadcn: {
    /**
     * Prefix for all the imported component.
     * @default "Ui"
     */
    prefix: "",
    /**
     * Directory that the component lives in.
     * Will respect the Nuxt aliases.
     * @link https://nuxt.com/docs/api/nuxt-config#alias
     * @default "@/components/ui"
     */
    componentDir: "@/components/ui",
  },
  runtimeConfig: {
    apiBaseUrl: import.meta.env.API_BASE_URL,
    public: {
      siteName: import.meta.env.NUXT_PUBLIC_SITE_NAME,
      siteYear: import.meta.env.NUXT_PUBLIC_SITE_YEAR,
    },
  },
  app: {
    head: {
      title: import.meta.env.NUXT_PUBLIC_SITE_NAME,
      htmlAttrs: {
        lang: "cn",
      },
    },
  },
});
