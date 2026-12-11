export type WebPickerCategory = 'image' | 'document' | 'any';

interface FilePickerAcceptType {
  description: string;
  accept: Record<string, string[]>;
}

interface OpenFilePickerOptions {
  id?: string;
  multiple?: boolean;
  excludeAcceptAllOption?: boolean;
  startIn?: 'desktop' | 'documents' | 'downloads' | 'music' | 'pictures' | 'videos';
  types?: FilePickerAcceptType[];
}

interface FileSystemFileHandleLike {
  getFile: () => Promise<File>;
}

type WindowWithFilePicker = Window & {
  showOpenFilePicker?: (
    options?: OpenFilePickerOptions
  ) => Promise<FileSystemFileHandleLike[]>;
};

const IMAGE_TYPES: FilePickerAcceptType[] = [
  {
    description: 'Images',
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.webp', '.gif'],
    },
  },
];

const DOCUMENT_TYPES: FilePickerAcceptType[] = [
  {
    description: 'Documents (PDF, Word, Text, CSV)',
    accept: {
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'text/plain': ['.txt', '.md'],
      'text/csv': ['.csv'],
      'application/json': ['.json'],
    },
  },
];

/**
 * Opens the browser file picker starting in a guaranteed existing OS folder
 * ('pictures' or 'documents') via the File System Access API when supported
 * (Chrome/Edge on localhost or HTTPS). This avoids Linux GTK "Unable to find <deleted last_directory>"
 * errors when Chrome's remembered last_directory no longer exists on disk.
 *
 * Returns:
 * - `File` when a file was selected
 * - `null` when the user canceled the picker
 * - `'fallback'` when `showOpenFilePicker` is unavailable and `<input type="file">` should be used
 */
export async function pickFileWithSafeStartDir(
  category: WebPickerCategory
): Promise<File | null | 'fallback'> {
  if (typeof window === 'undefined') return 'fallback';
  const win = window as WindowWithFilePicker;
  if (typeof win.showOpenFilePicker !== 'function') {
    return 'fallback';
  }

  const options: OpenFilePickerOptions =
    category === 'image'
      ? {
          id: 'aisa_pick_images',
          multiple: false,
          startIn: 'pictures',
          types: IMAGE_TYPES,
        }
      : category === 'document'
        ? {
            id: 'aisa_pick_documents',
            multiple: false,
            startIn: 'documents',
            types: DOCUMENT_TYPES,
          }
        : {
            id: 'aisa_pick_any',
            multiple: false,
            startIn: 'documents',
            types: [...IMAGE_TYPES, ...DOCUMENT_TYPES],
          };

  try {
    const handles = await win.showOpenFilePicker(options);
    const first = handles?.[0];
    if (!first) return null;
    return await first.getFile();
  } catch (err) {
    const name = err instanceof DOMException || err instanceof Error ? err.name : '';
    if (name === 'AbortError') {
      return null;
    }
    return 'fallback';
  }
}

