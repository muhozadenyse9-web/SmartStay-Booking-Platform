export const transformListings = (data) => {
  if (!data?.data) return [];

  return data.data.map((item) => ({
    id: item.id,
    name: item.name || item.title || "No Name",
    price: item.price?.value || item.price || 0
  }));
};