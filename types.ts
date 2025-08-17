
export interface FormData {
  jobCategory: string;
  otherJobCategory: string;
  software: string[];
  deviceType: 'laptop' | 'desktop' | 'any';
  budget: string;
  constraints: string;
}

export interface Recommendation {
  tier: string;
  description: string;
  deviceType: string;
  components: {
    [key: string]: string;
  };
  estimatedPrice: string;
}

export interface RecommendationResponse {
  recommendations: Recommendation[];
  notes: string;
}
