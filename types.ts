
export enum AppStatus {
  IDLE,
  PROCESSING,
  SUCCESS,
  ERROR,
}

export interface ImageData {
  file: File;
  base64: string;
}
