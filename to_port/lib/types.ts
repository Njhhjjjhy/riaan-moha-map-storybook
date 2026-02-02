// ============================================
// Citation Reference Types
// ============================================

export interface DataReference {
  url: string;
  label?: string;
}

// ============================================
// Geographic Types
// ============================================

export interface LatLng {
  lat: number;
  lng: number;
}

// ============================================
// Region Types
// ============================================

export type RegionId = 'kikuyo' | 'koshi' | 'ozu';

export interface RegionBoundary {
  coordinates: LatLng[];
}

export interface TrafficStats {
  flowWeekdayEvening: number;
  unit: string;
  level: 'high' | 'medium' | 'low';
  ref?: DataReference;
}

export interface PowerStats {
  dailyConsumptionKwh: number;
  industrialPct: number;
  residentialPct: number;
  note?: string;
  ref?: DataReference;
}

export interface StationTrafficStats {
  dailyCommuters: number;
  primaryStation: string;
  ref?: DataReference;
}

export interface EmploymentStats {
  semiconductorJobs: number;
  nonSemiconductorJobs: number;
  totalJobs: number;
  growthYoyPct: number;
  ref?: DataReference;
}

export interface RealEstateStats {
  landPricePerTsubo: number;
  landPriceTrendYoyPct: number;
  rentTrendYoyPct: number;
  ref?: DataReference;
}

export interface RegionStats {
  traffic: TrafficStats;
  power: PowerStats;
  stationTraffic: StationTrafficStats;
  employment: EmploymentStats;
  realEstate: RealEstateStats;
}

export interface Region {
  id: RegionId;
  name: string;
  nameJp: string;
  type: string;
  color: string;
  position: LatLng;
  boundary: RegionBoundary;
  stats: RegionStats;
}

// ============================================
// Landmark Types
// ============================================

export type LandmarkType = 'tsmc' | 'other' | 'station' | 'planned' | 'owned' | 'construction' | 'planning' | 'investment-area';

export interface BaseLandmark {
  id: string;
  name: string;
  type: LandmarkType;
  position: LatLng;
}

export interface FactoryLandmark extends BaseLandmark {
  type: 'tsmc' | 'other';
  employees: number;
  investment: number;
  technology?: string;
  refs?: {
    employees?: DataReference;
    investment?: DataReference;
    technology?: DataReference;
  };
}

export interface StationLandmark extends BaseLandmark {
  type: 'station' | 'planned';
  nameJp?: string;
  dailyPassengers: number | null;
  line?: string;
  passengerRef?: DataReference;
}

export interface OwnedPropertyDetails {
  addressJp: string;
  mapcode: string;
  lotSizeTsubo: number;
  lotSizeSqm: number;
  buildingSizeTsubo?: number;
  buildingSizeSqm?: number;
  layout: string;
  price: number;
  acquisitionDate?: string;
  pdfUrl: string;
}

export interface PropertyAnalysis {
  zone: 'core' | 'growth' | 'avoid';
  riskFlags: string[];
  landBand: string;
  rentBand: string;
  recommendation: {
    decision: string;
    product: string;
  };
  proFormaDefaults: {
    landPricePerTsubo: number;
    far: number;
    targetRentPerTsubo: number;
    constructionType: string;
  };
}

export interface OwnedLandmark extends BaseLandmark {
  type: 'owned';
  property: OwnedPropertyDetails;
  analysis?: PropertyAnalysis;
}

export interface ConstructionLandmark extends BaseLandmark {
  type: 'construction';
  addressJp?: string;
  expectedCompletion?: string;
  status?: string;
  analysis?: PropertyAnalysis;
}

export interface PlanningLandmark extends BaseLandmark {
  type: 'planning';
  addressJp?: string;
  status?: string;
  notes?: string;
  analysis?: PropertyAnalysis;
}

export interface InvestmentAreaLandmark extends BaseLandmark {
  type: 'investment-area';
  nameJp: string;
  description: string;
  radiusM: number;
  nearbyStation: string;
  nearbyStationId: string;
}

export type Landmark = FactoryLandmark | StationLandmark | OwnedLandmark | ConstructionLandmark | PlanningLandmark | InvestmentAreaLandmark;

// ============================================
// Layer Types
// ============================================

export type LayerType = 'none' | 'traffic' | 'railcommute' | 'power' | 'employment' | 'realestate' | 'govplan' | 'risk';

export interface TrafficRoute {
  name: string;
  path: LatLng[];
  level: 'high' | 'medium' | 'low';
  flow: number;
  source?: string;
}

export interface RailCommuteRoute {
  id: string;
  name: string;
  nameJp: string;
  fromStation: string;
  toStation: string;
  path: LatLng[];
  distanceKm: number;
  travelTimeMin: number;
  color: string;
  ref?: DataReference;
}

export interface PowerZone {
  regionId: RegionId;
  intensity: number;
  kwh: number;
}

export interface PowerSubstation {
  id: string;
  name: string;
  position: LatLng;
  voltage: number;
  capacity: number;
  type: 'transmission' | 'distribution' | 'industrial';
}

export interface PowerTransmissionLine {
  id: string;
  name: string;
  voltage: number;
  path: LatLng[];
}

export interface EmploymentHotspot {
  position: LatLng;
  intensity: number;
  jobs: number;
  type: 'semiconductor' | 'other';
}

export interface RealEstateZone {
  regionId: RegionId;
  priceLevel: number;
  price: number;
  trend: number;
}

export interface GovPlanCircle {
  id: string;
  name: string;
  nameJp: string;
  center: LatLng;
  radiusKm: number;
  color: string;
  description: string[];
  ref?: DataReference;
}

export interface GovPlanCorridor {
  id: string;
  name: string;
  nameJp: string;
  purpose: string;
  path: LatLng[];
  color: string;
  ref?: DataReference;
}

export interface GovPlanAnchor {
  id: string;
  name: string;
  nameJp: string;
  position: LatLng;
  type: 'city-center' | 'factory' | 'airport';
}

export interface InvestorReference {
  name: string;
  url: string;
  label?: string;
}

export interface CompanyInvestment {
  id: string;
  name: string;
  nameJp?: string;
  position: LatLng;
  logo: string;
  investmentSize: string;
  investmentDetails?: string[];
  googleMapsUrl: string;
  ref?: DataReference;
  investorRefs?: InvestorReference[];
}

export interface RiskZone {
  id: string;
  name: string;
  nameJp: string;
  depth?: string;
  riskLevel: string;
  center: LatLng;
  radiusM: number;
  source: string;
  ref?: string;
  riskType?: 'flood' | 'narrow-road' | 'other';
  description?: string;
}

export interface LayerData {
  traffic: {
    routes: TrafficRoute[];
  };
  railCommute: {
    routes: RailCommuteRoute[];
  };
  power: {
    substations: PowerSubstation[];
    transmissionLines: PowerTransmissionLine[];
    zones: PowerZone[];
  };
  employment: {
    semiHotspots: EmploymentHotspot[];
    otherHotspots: EmploymentHotspot[];
  };
  realEstate: {
    zones: RealEstateZone[];
  };
  govPlan: {
    circles: GovPlanCircle[];
    corridors: GovPlanCorridor[];
    anchors: GovPlanAnchor[];
    companies?: CompanyInvestment[];
    futureCircles?: GovPlanCircle[];
    futureIndustries?: CompanyInvestment[];
  };
  risk?: {
    zones: RiskZone[];
  };
}

// ============================================
// User Property Types
// ============================================

export interface UserProperty {
  name: string;
  addressJp: string;
  mapcode: string;
  lotSizeTsubo: number;
  lotSizeSqm: number;
  zoning: string;
  status: string;
  acquisitionDate: string;
  acquisitionPrice: number;
  currentEstimate: number;
  appreciationPct: number;
  distanceToTsmc: number;
  distanceToStation: number;
  rentalYield: number;
  forecast3Yr: number;
}

// ============================================
// Chat Types
// ============================================

export type ChatRole = 'user' | 'assistant';

export interface ChatOption {
  label: string;
  action: ChatAction;
}

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  timestamp: Date;
  action?: ChatAction;
  options?: ChatOption[];
}

export interface ChatAction {
  type: 'show_region' | 'show_landmark' | 'show_property' | 'show_comparison' | 'set_layer' | 'pan_to';
  payload?: string;
}

// ============================================
// UI State Types
// ============================================

export type OverlayType = 'none' | 'comparison' | 'property' | 'slideshow';

export interface MapState {
  center: LatLng;
  zoom: number;
  selectedRegion: RegionId | null;
  selectedLandmark: string | null;
}

export interface UIState {
  activeOverlay: OverlayType;
  isChatExpanded: boolean;
  isLayerLegendVisible: boolean;
}
