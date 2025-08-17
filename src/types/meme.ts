export interface MemeTemplate {
  id: string;
  name: string;
  url: string;
  category: string;
}

export interface TextElement {
  id: string;
  text: string;
  x: number;
  y: number;
  fontSize: number;
  color: string;
  fontWeight: string;
  textAlign: 'left' | 'center' | 'right';
  width: number;
  height: number;
  fontFamily: string;
  italic: boolean;
  underline: boolean;
}

export interface MemeData {
  template: MemeTemplate;
  textElements: TextElement[];
}