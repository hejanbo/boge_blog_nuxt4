export default defineEventHandler(async (event) => {
  const runtimeConfig = useRuntimeConfig();

  const query = getQuery(event);

  const result = await event.$fetch(
    `${runtimeConfig.apiBaseUrl}/articles/page_list`,
    {
      query,
    },
  );
  return result;
});
