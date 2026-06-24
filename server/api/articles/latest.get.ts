export default defineEventHandler(async (event) => {
  const runtimeConfig = useRuntimeConfig();

  const { page = 1, page_size = 10 } = getQuery(event);

  const result = await event.$fetch(
    `${runtimeConfig.apiBaseUrl}/articles/latest`,
    {
      query: {
        page,
        page_size,
      },
    },
  );
  return result;
});
