import type { RouteLocationNormalizedGeneric } from "vue-router";

export const getPageUrl = (
  newPage: number,
  route: RouteLocationNormalizedGeneric,
) => {
  const params = new URLSearchParams();

  for (const [key, value] of Object.entries(route.query)) {
    if (value) {
      params.append(key, value as string);
    }
  }

  params.set("page", newPage.toString());

  return `${route.path}?${params.toString()}`;
};
