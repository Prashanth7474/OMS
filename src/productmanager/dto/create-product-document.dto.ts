// dto/create-document.dto.ts
export class CreateProductDocumentDto {
  productId: number;
  documentName: string;
  uploadedBy: string;
  documentPath: string;
}