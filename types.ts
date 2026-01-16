
export type ViewType = 'home' | 'help' | 'warranty' | 'privacy' | 'terms';

export interface NavItem {
  label: string;
  href: string;
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  date: string;
}

export interface BikeCategory {
  title: string;
  description: string;
  image: string;
}
