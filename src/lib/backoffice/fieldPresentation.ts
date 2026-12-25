import {
  BACKOFFICE_CHARACTERS_PER_TEXTAREA_ROW,
  BACKOFFICE_FIELD_NAMES,
  BACKOFFICE_MINIMUM_TEXTAREA_ROWS,
  BACKOFFICE_MULTILINE_CHARACTER_LIMIT,
} from '../../config/backofficeConfig';
import type { EditableField } from '../editableContent/editableContentRegistry';

const LABEL_PART_SEPARATOR = ' › ';
const MARKUP_PATTERN = /<[a-z]/i;
const LINE_BREAK = '\n';

/** Readable Dutch label for a field from its position in the content, e.g. "Alinea 2 › 1". */
export function buildFieldLabel(field: EditableField): string {
  const labelParts: string[] = [];
  for (const segment of field.pathSegments) {
    if (typeof segment === 'number') {
      // A position follows the name it belongs to: "Alinea" + 2 -> "Alinea 2"
      const position = String(segment + 1);
      const previousPart = labelParts.pop();
      labelParts.push(previousPart ? `${previousPart} ${position}` : position);
    } else {
      labelParts.push(BACKOFFICE_FIELD_NAMES[segment] ?? segment);
    }
  }
  return labelParts.join(LABEL_PART_SEPARATOR);
}

export function containsMarkup(text: string): boolean {
  return MARKUP_PATTERN.test(text);
}

/** Long texts and texts with markup or line breaks get a multi-line input. */
export function needsMultilineInput(text: string): boolean {
  return text.length > BACKOFFICE_MULTILINE_CHARACTER_LIMIT || text.includes(LINE_BREAK) || containsMarkup(text);
}

export function countTextareaRows(text: string): number {
  const estimatedRows = Math.ceil(text.length / BACKOFFICE_CHARACTERS_PER_TEXTAREA_ROW) + text.split(LINE_BREAK).length - 1;
  return Math.max(BACKOFFICE_MINIMUM_TEXTAREA_ROWS, estimatedRows);
}
