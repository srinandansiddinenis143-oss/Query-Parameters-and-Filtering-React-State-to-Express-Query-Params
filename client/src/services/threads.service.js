import apiClient from "./apiClient";

// filters: { search, sort }. Axios serialises params into ?search=…&sort=…,
// which Express reads as req.query.search and req.query.sort.
export async function getThreads(filters = {}) {
  const response = await apiClient.get("/api/threads", { params: filters });
  return response.data;
}
