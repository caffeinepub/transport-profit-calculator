import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink, Fuel, Users, Package, Phone } from 'lucide-react';

type VehicleCategory = 'truck' | 'car' | 'bus';

interface MarketVehicle {
  id: number;
  brand: string;
  model: string;
  category: VehicleCategory;
  priceRange: string;
  engine: string;
  keySpec: string;
  keySpecLabel: string;
  useCase: string;
  fuelType: string;
  image: string;
  enquiryUrl: string;
}

const vehicles: MarketVehicle[] = [
  // TRUCKS
  {
    id: 1,
    brand: 'Tata Motors',
    model: 'Tata Prima 4928.S',
    category: 'truck',
    priceRange: '₹35–42 Lakh',
    engine: '6-Cyl Turbocharged, 280 HP',
    keySpec: '49 Tonnes GVW',
    keySpecLabel: 'Payload',
    useCase: 'Heavy Haulage / Mining',
    fuelType: 'Diesel',
    image: '/assets/generated/market-truck-heavy.dim_600x400.png',
    enquiryUrl: 'https://www.tatamotors.com/products/trucks/',
  },
  {
    id: 2,
    brand: 'Ashok Leyland',
    model: 'Ecomet 1615 HE',
    category: 'truck',
    priceRange: '₹18–22 Lakh',
    engine: 'H-Series, 160 HP',
    keySpec: '16 Tonnes GVW',
    keySpecLabel: 'Payload',
    useCase: 'Goods Transport / Logistics',
    fuelType: 'Diesel',
    image: '/assets/generated/market-truck-medium.dim_600x400.png',
    enquiryUrl: 'https://www.ashokleyland.com/en/trucks',
  },
  {
    id: 3,
    brand: 'Eicher',
    model: 'Eicher Pro 6049',
    category: 'truck',
    priceRange: '₹28–34 Lakh',
    engine: 'E6 Engine, 280 HP',
    keySpec: '49 Tonnes GVW',
    keySpecLabel: 'Payload',
    useCase: 'Long Haul / Construction',
    fuelType: 'Diesel',
    image: '/assets/generated/market-truck-heavy.dim_600x400.png',
    enquiryUrl: 'https://www.eicher.in/trucks',
  },
  {
    id: 4,
    brand: 'Mahindra',
    model: 'Blazo X 35',
    category: 'truck',
    priceRange: '₹22–27 Lakh',
    engine: 'm-Power, 350 HP',
    keySpec: '35 Tonnes GVW',
    keySpecLabel: 'Payload',
    useCase: 'Tipper / Infrastructure',
    fuelType: 'Diesel',
    image: '/assets/generated/market-truck-light.dim_600x400.png',
    enquiryUrl: 'https://www.mahindratrucks.com/',
  },

  // CARS (Commercial / Work Use)
  {
    id: 5,
    brand: 'Mahindra',
    model: 'Bolero Pik-Up',
    category: 'car',
    priceRange: '₹9–12 Lakh',
    engine: 'mHawk, 120 HP',
    keySpec: '1.5 Tonne',
    keySpecLabel: 'Load Capacity',
    useCase: 'Last-Mile Delivery / Farm',
    fuelType: 'Diesel',
    image: '/assets/generated/market-car-sedan.dim_600x400.png',
    enquiryUrl: 'https://auto.mahindra.com/pick-up/bolero-pik-up',
  },
  {
    id: 6,
    brand: 'Tata Motors',
    model: 'Tata Yodha 2.0',
    category: 'car',
    priceRange: '₹10–13 Lakh',
    engine: 'Dicor, 100 HP',
    keySpec: '1.25 Tonne',
    keySpecLabel: 'Load Capacity',
    useCase: 'Cargo / Rural Transport',
    fuelType: 'Diesel',
    image: '/assets/generated/market-car-sedan.dim_600x400.png',
    enquiryUrl: 'https://www.tatamotors.com/products/commercial-vehicles/',
  },
  {
    id: 7,
    brand: 'Force Motors',
    model: 'Force Gurkha',
    category: 'car',
    priceRange: '₹16–20 Lakh',
    engine: 'Mercedes OM611, 140 HP',
    keySpec: '5 Seater',
    keySpecLabel: 'Capacity',
    useCase: 'Off-Road / Field Operations',
    fuelType: 'Diesel',
    image: '/assets/generated/market-car-suv.dim_600x400.png',
    enquiryUrl: 'https://www.forcemotors.com/gurkha',
  },
  {
    id: 8,
    brand: 'Mahindra',
    model: 'Supro Profit Truck',
    category: 'car',
    priceRange: '₹6–8 Lakh',
    engine: 'mFalcon G80, 62 HP',
    keySpec: '750 Kg',
    keySpecLabel: 'Load Capacity',
    useCase: 'Urban Delivery / Small Business',
    fuelType: 'Petrol/CNG',
    image: '/assets/generated/market-car-sedan.dim_600x400.png',
    enquiryUrl: 'https://auto.mahindra.com/small-commercial-vehicle',
  },

  // BUSES
  {
    id: 9,
    brand: 'Tata Motors',
    model: 'Tata Starbus Ultra',
    category: 'bus',
    priceRange: '₹28–38 Lakh',
    engine: 'Cummins ISBe, 180 HP',
    keySpec: '52 Seats',
    keySpecLabel: 'Seating',
    useCase: 'Staff / School / City Bus',
    fuelType: 'Diesel',
    image: '/assets/generated/market-bus-city.dim_600x400.png',
    enquiryUrl: 'https://www.tatamotors.com/products/buses/',
  },
  {
    id: 10,
    brand: 'Ashok Leyland',
    model: 'Viking BS6',
    category: 'bus',
    priceRange: '₹25–32 Lakh',
    engine: 'H-Series, 180 HP',
    keySpec: '55 Seats',
    keySpecLabel: 'Seating',
    useCase: 'State Transport / City Routes',
    fuelType: 'Diesel',
    image: '/assets/generated/market-bus-city.dim_600x400.png',
    enquiryUrl: 'https://www.ashokleyland.com/en/buses',
  },
  {
    id: 11,
    brand: 'Force Motors',
    model: 'Force Traveller 3700',
    category: 'bus',
    priceRange: '₹14–18 Lakh',
    engine: 'Mercedes OM611, 115 HP',
    keySpec: '26 Seats',
    keySpecLabel: 'Seating',
    useCase: 'Staff Shuttle / Tourism',
    fuelType: 'Diesel',
    image: '/assets/generated/market-bus-coach.dim_600x400.png',
    enquiryUrl: 'https://www.forcemotors.com/traveller',
  },
  {
    id: 12,
    brand: 'Eicher',
    model: 'Eicher Skyline Pro 3015',
    category: 'bus',
    priceRange: '₹30–40 Lakh',
    engine: 'E6 Engine, 210 HP',
    keySpec: '49 Seats',
    keySpecLabel: 'Seating',
    useCase: 'Intercity / Corporate Travel',
    fuelType: 'Diesel',
    image: '/assets/generated/market-bus-coach.dim_600x400.png',
    enquiryUrl: 'https://www.eicher.in/buses',
  },
];

type FilterTab = 'all' | VehicleCategory;

const filterTabs: { key: FilterTab; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'truck', label: 'Trucks' },
  { key: 'car', label: 'Cars' },
  { key: 'bus', label: 'Buses' },
];

const categoryLabels: Record<VehicleCategory, string> = {
  truck: 'Truck',
  car: 'Commercial Car',
  bus: 'Bus',
};

const categoryColors: Record<VehicleCategory, string> = {
  truck: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  car: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  bus: 'bg-green-500/20 text-green-400 border-green-500/30',
};

const MarketPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');

  const filtered = activeFilter === 'all'
    ? vehicles
    : vehicles.filter(v => v.category === activeFilter);

  return (
    <div className="pb-6">
      {/* Page Header */}
      <div className="px-4 pt-4 pb-3">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
            <img src="/assets/generated/indian-truck-icon.dim_128x128.png" alt="Market" className="w-6 h-6 object-contain" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground font-display">Vehicle Market</h1>
            <p className="text-xs text-muted-foreground">Indian commercial vehicles for work</p>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="px-4 mb-4">
        <div className="flex gap-2 bg-card rounded-xl p-1 border border-border">
          {filterTabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveFilter(tab.key)}
              className={`flex-1 py-2 px-2 rounded-lg text-xs font-semibold transition-all duration-200 ${
                activeFilter === tab.key
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Vehicle Count */}
      <div className="px-4 mb-3">
        <p className="text-xs text-muted-foreground">
          Showing <span className="text-primary font-semibold">{filtered.length}</span> vehicles
        </p>
      </div>

      {/* Vehicle Cards */}
      <div className="px-4 grid grid-cols-1 gap-4">
        {filtered.map(vehicle => (
          <Card key={vehicle.id} className="bg-card border-border overflow-hidden">
            {/* Vehicle Image */}
            <div className="relative w-full h-44 bg-muted/30 overflow-hidden">
              <img
                src={vehicle.image}
                alt={`${vehicle.brand} ${vehicle.model}`}
                className="w-full h-full object-cover"
              />
              {/* Category badge overlay */}
              <div className="absolute top-2 left-2">
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border backdrop-blur-sm ${categoryColors[vehicle.category]}`}
                >
                  {categoryLabels[vehicle.category]}
                </span>
              </div>
              {/* Fuel type badge overlay */}
              <div className="absolute top-2 right-2">
                <span className="text-[10px] text-muted-foreground bg-background/80 backdrop-blur-sm px-2 py-0.5 rounded-full border border-border">
                  {vehicle.fuelType}
                </span>
              </div>
            </div>

            <CardHeader className="pb-2 pt-3 px-4">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <CardTitle className="text-sm font-bold text-foreground leading-tight">
                    {vehicle.model}
                  </CardTitle>
                  <p className="text-xs text-muted-foreground mt-0.5">{vehicle.brand}</p>
                </div>
                {/* Price */}
                <div className="text-right flex-shrink-0">
                  <p className="text-base font-bold text-primary leading-tight">{vehicle.priceRange}</p>
                  <p className="text-[10px] text-muted-foreground">Ex-showroom</p>
                </div>
              </div>
            </CardHeader>

            <CardContent className="px-4 pb-4">
              {/* Specs Row */}
              <div className="grid grid-cols-3 gap-2 mb-3">
                <div className="bg-muted/30 rounded-lg p-2 text-center border border-border/50">
                  <div className="flex items-center justify-center mb-1">
                    <Package size={12} className="text-primary" />
                  </div>
                  <p className="text-[10px] text-muted-foreground leading-none mb-0.5">{vehicle.keySpecLabel}</p>
                  <p className="text-xs font-semibold text-foreground leading-tight">{vehicle.keySpec}</p>
                </div>
                <div className="bg-muted/30 rounded-lg p-2 text-center border border-border/50">
                  <div className="flex items-center justify-center mb-1">
                    <Fuel size={12} className="text-primary" />
                  </div>
                  <p className="text-[10px] text-muted-foreground leading-none mb-0.5">Engine</p>
                  <p className="text-[10px] font-semibold text-foreground leading-tight line-clamp-2">{vehicle.engine}</p>
                </div>
                <div className="bg-muted/30 rounded-lg p-2 text-center border border-border/50">
                  <div className="flex items-center justify-center mb-1">
                    <Users size={12} className="text-primary" />
                  </div>
                  <p className="text-[10px] text-muted-foreground leading-none mb-0.5">Use Case</p>
                  <p className="text-[10px] font-semibold text-foreground leading-tight line-clamp-2">{vehicle.useCase}</p>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex gap-2">
                <Button
                  size="sm"
                  className="flex-1 h-9 text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90"
                  onClick={() => window.open(vehicle.enquiryUrl, '_blank', 'noopener,noreferrer')}
                >
                  <Phone size={13} className="mr-1.5" />
                  Enquire Now
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="h-9 px-3 text-xs border-border"
                  onClick={() => window.open(vehicle.enquiryUrl, '_blank', 'noopener,noreferrer')}
                >
                  <ExternalLink size={13} />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Disclaimer */}
      <div className="px-4 mt-6">
        <div className="bg-muted/20 border border-border rounded-xl p-3">
          <p className="text-[10px] text-muted-foreground text-center leading-relaxed">
            🇮🇳 Prices are indicative ex-showroom estimates. Contact dealers for exact pricing, financing, and availability. All brands are trademarks of their respective owners.
          </p>
        </div>
      </div>
    </div>
  );
};

export default MarketPage;
