export interface MissionItem {
  id: number;
  statement: string;
}

export interface AdvantageItem {
  id: number;
  title: string;
  description: string;
  iconName: string;
}

export interface SemesterCourse {
  name: string;
  code: string;
  credits: number;
  description: string;
}

export interface SemesterActivity {
  semester: string;
  focus: string;
  courses: SemesterCourse[];
  skillsLearned: string[];
}

export interface FacilityItem {
  id: number;
  name: string;
  description: string;
  category: string;
  image: string;
}

export interface InnovationItem {
  id: number;
  title: string;
  varietyName: string;
  description: string;
  year: string;
  image: string;
  features: string[];
}

export interface CareerProspect {
  id: number;
  title: string;
  role: string;
  description: string;
  salaryRange: string;
  potentialEmployers: string[];
}

export interface GalleryItem {
  id: number;
  title: string;
  category: 'Breeding' | 'Laboratory' | 'Field' | 'Student';
  image: string;
  description: string;
}

export interface TestimonialItem {
  id: number;
  name: string;
  role: string;
  affiliation: string;
  image: string;
  quote: string;
  category: 'Alumni' | 'Mahasiswa' | 'Mitra';
}

export interface NewsItem {
  id: number;
  title: string;
  category: string;
  date: string;
  summary: string;
  image: string;
  link: string;
}

export interface AdmissionRequirement {
  title: string;
  items: string[];
}

export interface TuitionFee {
  category: string;
  nominal: string;
  description: string;
}

export interface ContactInfo {
  office: string;
  address: string;
  phone: string;
  email: string;
  mapEmbedUrl: string;
}
