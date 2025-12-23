import { createContext, useContext, useState, ReactNode } from "react";

export type TripStatus = "planned" | "ongoing" | "completed";

export type Itinerary = {
  id: number;
  destination: string;
  dates: string;
  days: string;
  time: string;
  completed: boolean;
  status: TripStatus;
};

type ContextType = {
  itineraries: Itinerary[];
  addItinerary: (item: Itinerary) => void;
  toggleComplete: (id: number) => void;
};

const ItineraryContext = createContext<ContextType | null>(null);

export function ItineraryProvider({ children }: { children: ReactNode }) {
  const [itineraries, setItineraries] = useState<Itinerary[]>([]);

  const addItinerary = (item: Itinerary) => {
    setItineraries((prev) => [
      ...prev,
      { ...item, status: "planned" },
    ]);
  };

  const toggleComplete = (id: number) => {
    setItineraries((prev) =>
      prev.map((i) =>
        i.id === id
          ? {
              ...i,
              completed: !i.completed,
              status: i.completed ? "ongoing" : "completed",
            }
          : i
      )
    );
  };

  return (
    <ItineraryContext.Provider
      value={{ itineraries, addItinerary, toggleComplete }}
    >
      {children}
    </ItineraryContext.Provider>
  );
}

export function useItinerary() {
  const ctx = useContext(ItineraryContext);
  if (!ctx) throw new Error("ItineraryContext missing");
  return ctx;
}
