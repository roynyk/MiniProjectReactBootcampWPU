interface IMenu {
  id: string;
  name: string;
  price: number;
  description?: string;
  image_url?: string;
  category?: string;
  isAvailable?: string;
}

interface ICart {
  menuId?: string;
  quantity: number;
  notes?: string;
  menuItem?: IMenu;
  name?: string;
}

interface IOrder {
  id: string;
  customer_name: string;
  table_number: number;
  cart: ICart[];
  total: number;
  status: "PENDING" | "PROCESSING" | "COMPLETE";
}

export type { IOrder, ICart, IMenu };
