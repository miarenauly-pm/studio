import { Property, Group, ChatMessage, User } from "./types";
import { PlaceHolderImages } from "./placeholder-images";

export const mockProperties: Property[] = [
  {
    id: "1",
    title: "Modern Townhouse Complex",
    location: "Mampang, South Jakarta",
    pricePerUnit: 800000000,
    totalUnits: 8,
    fundedUnits: 5,
    imageUrl: PlaceHolderImages[0].imageUrl,
    imageHint: PlaceHolderImages[0].imageHint,
    details: {
      landPrice: 400000000,
      constructionCost: 400000000,
      legalCost: 50000000,
      landSize: 180,
      buildingSize: 80,
      stories: 4,
      certificate: "SHM",
      buildingPermits: true,
      utilities: true,
    },
  },
  {
    id: "2",
    title: "Green Valley Residences",
    location: "Mampang, South Jakarta",
    pricePerUnit: 380000000,
    totalUnits: 20,
    fundedUnits: 6,
    imageUrl: PlaceHolderImages[1].imageUrl,
    imageHint: PlaceHolderImages[1].imageHint,
    details: {
      landPrice: 200000000,
      constructionCost: 150000000,
      legalCost: 30000000,
      landSize: 120,
      buildingSize: 60,
      stories: 2,
      certificate: "SHM",
      buildingPermits: true,
      utilities: true,
    },
  },
  {
    id: "3",
    title: "Urban Garden Homes",
    location: "Mampang, South Jakarta",
    pricePerUnit: 520000000,
    totalUnits: 25,
    fundedUnits: 18,
    imageUrl: PlaceHolderImages[2].imageUrl,
    imageHint: PlaceHolderImages[2].imageHint,
    details: {
      landPrice: 250000000,
      constructionCost: 240000000,
      legalCost: 30000000,
      landSize: 150,
      buildingSize: 70,
      stories: 3,
      certificate: "SHM",
      buildingPermits: false,
      utilities: true,
    },
  },
];

export const mockUsers: User[] = [
  { id: "u1", name: "Ahmad Sari (You)", avatar: "AS", status: "Deposit Paid" },
  { id: "u2", name: "Budi Pratama", avatar: "BP", status: "Deposit Paid" },
  { id: "u3", name: "Citra Wijaya", avatar: "CW", status: "Payment Pending" },
  { id: "u4", name: "Dewi Hartono", avatar: "DH", status: "Deposit Paid" },
  { id: "u5", name: "Eko Firmansyah", avatar: "EF", status: "Deposit Paid" },
  { id: "u6", name: "Fira Nurhayati", avatar: "FN", status: "Deposit Paid" },
];

export const mockGroups: Group[] = [
  {
    id: "1",
    propertyId: "1",
    members: mockUsers,
  },
];

export const mockChatMessages: ChatMessage[] = [
  {
    id: "msg1",
    userName: "Budi Pratama",
    isYou: false,
    message: "Hi everyone! Excited to be part of this group 🏠",
    timestamp: "2:30 PM",
  },
  {
    id: "msg2",
    userName: "You",
    isYou: true,
    message: "Hello! Looking forward to working together",
    timestamp: "2:32 PM",
  },
  {
    id: "msg3",
    userName: "Citra Wijaya",
    isYou: false,
    message:
      "Has anyone visited the property site yet? I'm planning to go this weekend",
    timestamp: "2:35 PM",
  },
  {
    id: "msg4",
    userName: "Dewi Hartono",
    isYou: false,
    message:
      "I went last week. The location is great, close to the new MRT station",
    timestamp: "2:37 PM",
  },
  {
    id: "msg5",
    userName: "You",
    isYou: true,
    message: "That's good to know! Should we organize a group visit?",
    timestamp: "2:40 PM",
  },
  {
    id: "msg6",
    userName: "Budi Pratama",
    isYou: false,
    message: "Great idea! We should also start thinking about selecting a group leader",
    timestamp: "2:42 PM",
  },
];

export function getPropertyById(id: string): Property | undefined {
  return mockProperties.find((p) => p.id === id);
}

export function getGroupById(id: string): Group | undefined {
  const group = mockGroups.find(g => g.id === id);
  if(!group) return undefined;

  const property = getPropertyById(group.propertyId);
  if(!property) return undefined;

  return {
    ...group,
    property: property
  };
}
