const ListingCard = ({ listing }) => {
  return (
    <div style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
      <h3>{listing.name}</h3>
      <p>${listing.price}</p>
    </div>
  );
};

export default ListingCard;