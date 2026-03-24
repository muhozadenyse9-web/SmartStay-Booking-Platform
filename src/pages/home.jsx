import { useListings } from "../hooks/useListings";
import ListingCard from "../components/ListingCard";
import { transformListings } from "../utils/transformData";

const Home = () => {
  const { data, isLoading, error } = useListings();

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading listings</p>;

  const listings = transformListings(data);

  return (
    <div>
      <h2>Listings</h2>
      {listings.map((item) => (
        <ListingCard key={item.id} listing={item} />
      ))}
    </div>
  );
};

export default Home;