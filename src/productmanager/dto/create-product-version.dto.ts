export class CreateProductVersionDto {
  productId: number;
  versionName: string;
  releaseDate: string; // or Date
  changelog: string;
}
