export default defineEventHandler(async (event) => {
  const runtimeConfig = useRuntimeConfig();

  const articleId = getRouterParam(event, "id");

  const result = await event.$fetch(
    `${runtimeConfig.apiBaseUrl}/articles/${articleId}`,
  );
  return result;
});
