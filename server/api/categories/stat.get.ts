export default defineEventHandler(async (event) => {
  const runtimeConfig = useRuntimeConfig();
  const result = await event.fetch(
    `${runtimeConfig.apiBaseUrl}/categories/stat`,
  );
  return result.json();
});
