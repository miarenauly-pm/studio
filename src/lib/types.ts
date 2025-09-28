export type Property = {
  id: string;
  title: string;
  location: string;
  pricePerUnit: number;
  totalUnits: number;
  fundedUnits: number;
  imageUrl: string;
  imageHint: string;
  details: {
    landPrice: number;
    constructionCost: number;
    legalCost: number;
    landSize: number;
    buildingSize: number;
    stories: number;
    certificate: string;
    buildingPermits: boolean;
    utilities: boolean;
  };
};

export type User = {
  id: string;
  name: string;
  avatar: string;
  status: "Deposit Paid" | "Payment Pending";
};

export type Group = {
  id: string;
  propertyId: string;
  members: User[];
};

export type ChatMessage = {
  id: string;
  userName: string;
  isYou: boolean;
  message: string;
  timestamp: string;
};
