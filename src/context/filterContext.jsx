import { createContext, useContext, useState } from "react";

const FilterContext = createContext();

export const FilterProvider = ({ children }) => {
  const [search, setSearch] = useState("");
  const [priceRange, setPriceRange] = useState("");

  return (
    <FilterContext.Provider
      value={{
        search,
        setSearch,
        priceRange,
        setPriceRange
      }}
    >
      {children}
    </FilterContext.Provider>
  );
};

export const useFilter = () => useContext(FilterContext);