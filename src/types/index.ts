export enum Region {
  SPB = 'SPB',
  MSK = 'MSK',
  KRD = 'KRD',
}

export interface Offer {
  originalProduct: string;
  proposedProduct: string;
  originalPrice: number;
  proposedPrice: number;
  isDiscount: boolean;
}
