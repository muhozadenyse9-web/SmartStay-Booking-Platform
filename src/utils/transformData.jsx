export const transformListings = (data) => {
  return data?.data?.map((item) => ({
    id: item.id,
    name: item.name,
    price: item.price?.value,
    image: item.images?.[0]
  }));
};