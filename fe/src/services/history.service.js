import { api, resolveAssetUrl } from "./api";

function normalizePredictionItem(item) {
  if (!item) return item;

  return {
    ...item,
    thumbnail_url: resolveAssetUrl(item.thumbnail_url),
    output_url: resolveAssetUrl(item.output_url),
    input_url: resolveAssetUrl(item.input_url),
  };
}

export async function fetchPredictions(params = {}) {
  const { data } = await api.get("/predictions", { params });

  if (Array.isArray(data)) {
    return data.map(normalizePredictionItem);
  }

  if (Array.isArray(data?.items)) {
    return {
      ...data,
      items: data.items.map(normalizePredictionItem),
    };
  }

  return data;
}

export async function fetchPredictionDetail(id) {
  const { data } = await api.get(`/predictions/${id}`);
  return normalizePredictionItem(data);
}

export async function fetchSummaryStats() {
  const { data } = await api.get("/stats/summary");
  return data;
}

export async function fetchStatsByClass() {
  const { data } = await api.get("/stats/by-class");
  return data;
}