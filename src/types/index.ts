export interface USER {
  id: number;
  name: string;
  email: string;
  order_number: number;
}

export interface ORDER {
  order_number: number;
  order_title: string;
  order_description: string;
}
