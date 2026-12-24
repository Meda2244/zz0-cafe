export interface IReview {
  _id: string;
  name: string;
  since: string;
  rating: number;
  text: string;
  createdAt?: string;
}

export interface IReviewsResponse {
  success: boolean;
  results: number;
  average: number;
  data: IReview[];
}
