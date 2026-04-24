export interface Car {
  id: number;
  name: string;
  pricePerDay: number;
  originalPrice: number;
  images: string[];
  isFlashSale: boolean;
  location: {
    city: string;
    district: string;
  };
  specs: {
    seats: number;
    transmission: string;
    fuel: string;
    fuelConsumption: string;
  };
  totalTrips: number;
}

export interface Brand {
  name: string;
  logo: string;
}
