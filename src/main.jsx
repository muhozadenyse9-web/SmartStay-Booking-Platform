import { FilterProvider } from "./context/filterContext";

<QueryClientProvider client={queryClient}>
  <FilterProvider>
    <App />
  </FilterProvider>
</QueryClientProvider>