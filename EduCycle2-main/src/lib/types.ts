export type UserRole = "buyer" | "seller" | "admin";

export type User = {
  id: string;
  name: string;
  email: string;
  isVerified: boolean;
  role: UserRole;
  contactNumber?: string;
};

export type Category = {
  id: string;
  name: string;
};

export type ProductCondition = "New" | "Refurbished" | "Used";
export type ProductStatus = "Active" | "Sold";


export type Product = {
  id:string;
  title: string;
  description: string;
  price: number;
  category: Category;
  images: string[];
  seller: User;
  createdAt: string;
  condition: ProductCondition;
  status: ProductStatus;
  buyer?: User;
};

export type WtbRequest = {
  id: string;
  keywords: string;
  description: string;
  user: User;
  createdAt: string;
  budget?: number;
};

export type Report = {
  id: string;
  reporter: User;
  reported: User;
  reason: string;
  createdAt: string;
};
