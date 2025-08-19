export class CreateNoticeDto {
  title: string;
  content: string;
  audience?: string; // Optional, default to 'All'
}
