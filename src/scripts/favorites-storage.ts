export const FAVORITES_KEY = 'the-bread-table.favorites.v1';
export const MAX_COMMENTS = 100;
export const favoriteBreads = [
  'Sourdough', 'Baguette', 'Naan', 'Challah', 'Injera',
  'White bread', 'Whole wheat bread', 'Raisin bread', 'Lentil bread', 'Another favorite',
] as const;

export interface FavoriteComment {
  id: string;
  name: string;
  bread: (typeof favoriteBreads)[number];
  message: string;
  createdAt: string;
}

interface CommentStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isComment(value: unknown): value is FavoriteComment {
  if (!isRecord(value)) return false;
  return typeof value.id === 'string' && /^[a-zA-Z0-9-]{1,80}$/.test(value.id)
    && typeof value.name === 'string' && value.name.trim().length > 0 && value.name.length <= 40
    && typeof value.bread === 'string' && favoriteBreads.some((bread) => bread === value.bread)
    && typeof value.message === 'string' && value.message.trim().length >= 3 && value.message.length <= 1000
    && typeof value.createdAt === 'string' && value.createdAt.length === 24
    && Number.isFinite(Date.parse(value.createdAt));
}

export function readComments(storage: CommentStorage): FavoriteComment[] {
  const raw = storage.getItem(FAVORITES_KEY);
  if (raw === null) return [];
  const data: unknown = JSON.parse(raw);
  if (!isRecord(data) || data.version !== 1 || !Array.isArray(data.comments)) {
    throw new Error('Saved comments have an unsupported format. They have not been overwritten.');
  }
  const comments: unknown[] = data.comments;
  if (comments.length > MAX_COMMENTS || !comments.every(isComment)
    || new Set(comments.map((comment) => comment.id)).size !== comments.length) {
    throw new Error('Saved comments contain invalid or duplicate entries. They have not been overwritten.');
  }
  return comments;
}

export function writeComments(storage: CommentStorage, comments: FavoriteComment[]): void {
  if (comments.length > MAX_COMMENTS) {
    throw new Error(`This browser can hold ${MAX_COMMENTS} comments. Remove one before adding another.`);
  }
  if (!comments.every(isComment) || new Set(comments.map((comment) => comment.id)).size !== comments.length) {
    throw new Error('The comment could not be saved because its data is invalid.');
  }
  storage.setItem(FAVORITES_KEY, JSON.stringify({ version: 1, comments }));
}
