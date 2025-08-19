export class UpdateProductVersionDto {
  productId?: number;
  versionName?: string;
  releaseDate?: string; // or Date
  changelog?: string;
}
