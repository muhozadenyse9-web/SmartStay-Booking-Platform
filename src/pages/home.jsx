import { useQuery } from "@tanstack/react-query";
import api from "../services/api";

const Home = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["listings"],
    queryFn: async () => {
      const res = await api.get("/searchPropertyByPlaceId", {
        params: {
          placeId: "ChIJN1t_tDeuEmsRUsoyG83frY4"
        }
      });
      return res.data;
    }
  });

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error fetching data</p>;

  return (
    <div>
      <h2>RAW API DATA</h2>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
};

export default Home;