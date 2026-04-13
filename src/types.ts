export interface HeadingStyle {
  fontSize: number;
  fontFamily: string;
  color: string;
  bold: boolean;
  alignment: 'left' | 'center' | 'right' | 'both';
  spacingBefore: number;
  spacingAfter: number;
  numbering?: boolean;
}

export interface PageSetup {
  marginTop: number;
  marginBottom: number;
  marginLeft: number;
  marginRight: number;
  pageSize: 'A4' | 'Letter';
}

export interface HeaderFooterConfig {
  headerText: string;
  footerText: string;
  showPageNumber: boolean;
  pageNumberPosition: 'header' | 'footer';
  pageNumberAlignment: 'left' | 'center' | 'right';
}

export interface FormatterConfig {
  baseFontFamily: string;
  baseFontSize: number;
  lineSpacing: number;
  paragraphSpacing: number;
  headings: {
    h1: HeadingStyle;
    h2: HeadingStyle;
    h3: HeadingStyle;
    h4: HeadingStyle;
    h5: HeadingStyle;
  };
  pageSetup: PageSetup;
  headerFooter: HeaderFooterConfig;
}

export const DEFAULT_CONFIG: FormatterConfig = {
  baseFontFamily: 'SimSun',
  baseFontSize: 12,
  lineSpacing: 1.5,
  paragraphSpacing: 6,
  headings: {
    h1: {
      fontSize: 22,
      fontFamily: 'SimHei',
      color: '000000',
      bold: true,
      alignment: 'center',
      spacingBefore: 24,
      spacingAfter: 12,
      numbering: true,
    },
    h2: {
      fontSize: 18,
      fontFamily: 'SimHei',
      color: '000000',
      bold: true,
      alignment: 'left',
      spacingBefore: 18,
      spacingAfter: 9,
      numbering: true,
    },
    h3: {
      fontSize: 16,
      fontFamily: 'SimHei',
      color: '000000',
      bold: true,
      alignment: 'left',
      spacingBefore: 12,
      spacingAfter: 6,
      numbering: true,
    },
    h4: {
      fontSize: 14,
      fontFamily: 'SimHei',
      color: '000000',
      bold: true,
      alignment: 'left',
      spacingBefore: 10,
      spacingAfter: 5,
      numbering: true,
    },
    h5: {
      fontSize: 12,
      fontFamily: 'SimHei',
      color: '000000',
      bold: true,
      alignment: 'left',
      spacingBefore: 8,
      spacingAfter: 4,
      numbering: true,
    },
  },
  pageSetup: {
    marginTop: 1440, // 1 inch in twips
    marginBottom: 1440,
    marginLeft: 1440,
    marginRight: 1440,
    pageSize: 'A4',
  },
  headerFooter: {
    headerText: '',
    footerText: '',
    showPageNumber: true,
    pageNumberPosition: 'footer',
    pageNumberAlignment: 'center',
  },
};
