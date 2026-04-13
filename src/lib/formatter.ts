import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  AlignmentType,
  Header,
  Footer,
  PageNumber,
  NumberFormat,
  HeadingLevel,
  SectionType,
} from 'docx';
import mammoth from 'mammoth';
import { FormatterConfig, HeadingStyle } from '../types';

export async function formatWordDocument(file: File, config: FormatterConfig): Promise<Blob> {
  const arrayBuffer = await file.arrayBuffer();
  
  // Extract content as HTML to preserve basic structure (headings, paragraphs)
  const result = await mammoth.convertToHtml({ arrayBuffer });
  const html = result.value;
  
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  const body = doc.body;

  const children: Paragraph[] = [];
  let h1Count = 0;
  let h2Count = 0;
  let h3Count = 0;
  let h4Count = 0;
  let h5Count = 0;

  const createHeadingParagraph = (text: string, level: 'h1' | 'h2' | 'h3' | 'h4' | 'h5', style: HeadingStyle) => {
    let prefix = '';
    if (style.numbering) {
      if (level === 'h1') {
        h1Count++;
        h2Count = 0;
        h3Count = 0;
        h4Count = 0;
        h5Count = 0;
        prefix = `${h1Count}. `;
      } else if (level === 'h2') {
        h2Count++;
        h3Count = 0;
        h4Count = 0;
        h5Count = 0;
        prefix = `${h1Count}.${h2Count} `;
      } else if (level === 'h3') {
        h3Count++;
        h4Count = 0;
        h5Count = 0;
        prefix = `${h1Count}.${h2Count}.${h3Count} `;
      } else if (level === 'h4') {
        h4Count++;
        h5Count = 0;
        prefix = `${h1Count}.${h2Count}.${h3Count}.${h4Count} `;
      } else if (level === 'h5') {
        h5Count++;
        prefix = `${h1Count}.${h2Count}.${h3Count}.${h4Count}.${h5Count} `;
      }
    }

    const headingLevelMap = {
      h1: HeadingLevel.HEADING_1,
      h2: HeadingLevel.HEADING_2,
      h3: HeadingLevel.HEADING_3,
      h4: HeadingLevel.HEADING_4,
      h5: HeadingLevel.HEADING_5,
    };

    return new Paragraph({
      text: prefix + text,
      heading: headingLevelMap[level],
      alignment: style.alignment === 'center' ? AlignmentType.CENTER : style.alignment === 'right' ? AlignmentType.RIGHT : style.alignment === 'both' ? AlignmentType.JUSTIFIED : AlignmentType.LEFT,
      spacing: {
        before: style.spacingBefore * 20, // Convert points to twips
        after: style.spacingAfter * 20,
      },
      style: level,
    });
  };

  const processNode = (node: Node) => {
    if (node.nodeType === Node.ELEMENT_NODE) {
      const el = node as HTMLElement;
      const tagName = el.tagName.toUpperCase();
      const text = el.innerText.trim();
      
      if (!text && tagName !== 'BR' && tagName !== 'IMG') return;

      switch (tagName) {
        case 'H1':
          children.push(createHeadingParagraph(text, 'h1', config.headings.h1));
          break;
        case 'H2':
          children.push(createHeadingParagraph(text, 'h2', config.headings.h2));
          break;
        case 'H3':
          children.push(createHeadingParagraph(text, 'h3', config.headings.h3));
          break;
        case 'H4':
          children.push(createHeadingParagraph(text, 'h4', config.headings.h4));
          break;
        case 'H5':
          children.push(createHeadingParagraph(text, 'h5', config.headings.h5));
          break;
        case 'P':
        case 'DIV':
          if (text) {
            children.push(new Paragraph({
              children: [
                new TextRun({
                  text: text,
                  size: config.baseFontSize * 2,
                  font: config.baseFontFamily,
                }),
              ],
              spacing: {
                line: config.lineSpacing * 240,
                after: config.paragraphSpacing * 20,
              },
              alignment: AlignmentType.LEFT,
            }));
          }
          break;
        default:
          // Recursively process children if it's a container we don't explicitly handle
          Array.from(el.childNodes).forEach(processNode);
          break;
      }
    } else if (node.nodeType === Node.TEXT_NODE) {
      const text = node.textContent?.trim();
      if (text) {
        // If it's a direct text node (rare in mammoth output but possible), wrap it
        children.push(new Paragraph({
          children: [new TextRun({ text, size: config.baseFontSize * 2, font: config.baseFontFamily })],
          spacing: { line: config.lineSpacing * 240, after: config.paragraphSpacing * 20 }
        }));
      }
    }
  };

  Array.from(body.childNodes).forEach(processNode);

  const docx = new Document({
    styles: {
      paragraphStyles: [
        {
          id: 'h1',
          name: 'Heading 1',
          run: {
            size: config.headings.h1.fontSize * 2,
            bold: config.headings.h1.bold,
            color: config.headings.h1.color,
            font: config.headings.h1.fontFamily,
          },
        },
        {
          id: 'h2',
          name: 'Heading 2',
          run: {
            size: config.headings.h2.fontSize * 2,
            bold: config.headings.h2.bold,
            color: config.headings.h2.color,
            font: config.headings.h2.fontFamily,
          },
        },
        {
          id: 'h3',
          name: 'Heading 3',
          run: {
            size: config.headings.h3.fontSize * 2,
            bold: config.headings.h3.bold,
            color: config.headings.h3.color,
            font: config.headings.h3.fontFamily,
          },
        },
        {
          id: 'h4',
          name: 'Heading 4',
          run: {
            size: config.headings.h4.fontSize * 2,
            bold: config.headings.h4.bold,
            color: config.headings.h4.color,
            font: config.headings.h4.fontFamily,
          },
        },
        {
          id: 'h5',
          name: 'Heading 5',
          run: {
            size: config.headings.h5.fontSize * 2,
            bold: config.headings.h5.bold,
            color: config.headings.h5.color,
            font: config.headings.h5.fontFamily,
          },
        },
      ],
    },
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: config.pageSetup.marginTop,
              bottom: config.pageSetup.marginBottom,
              left: config.pageSetup.marginLeft,
              right: config.pageSetup.marginRight,
            },
          },
        },
        headers: {
          default: new Header({
            children: [
              new Paragraph({
                children: [
                  new TextRun(config.headerFooter.headerText),
                  ...(config.headerFooter.showPageNumber && config.headerFooter.pageNumberPosition === 'header' 
                    ? [new TextRun({ children: [" - 第 ", PageNumber.CURRENT, " 页"] })] 
                    : [])
                ],
                alignment: AlignmentType.CENTER,
              }),
            ],
          }),
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                children: [
                  new TextRun(config.headerFooter.footerText),
                  ...(config.headerFooter.showPageNumber && config.headerFooter.pageNumberPosition === 'footer' 
                    ? [new TextRun({ children: [" - 第 ", PageNumber.CURRENT, " 页"] })] 
                    : [])
                ],
                alignment: AlignmentType.CENTER,
              }),
            ],
          }),
        },
        children: children,
      },
    ],
  });

  return await Packer.toBlob(docx);
}
