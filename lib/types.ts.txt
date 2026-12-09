export type News = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  image_url: string;
  published: boolean;
  created_at: string;
};

export type Document = {
  id: string;
  slug: string;
  title: string;
  number: string;
  doc_type: string;
  doc_date: string;
  description: string;
  pdf_url: string;
  published: boolean;
};

export type Committee = {
  id: string;
  slug: string;
  title: string;
  icon: string;
  description: string;
  chairman: string;
  chairman_photo: string;
  building_photo: string;
  phone: string;
  email: string;
};

export type Slide = {
  id: string;
  image_url: string;
  title: string;
  subtitle: string;
  sort_order: number;
  active: boolean;
};
