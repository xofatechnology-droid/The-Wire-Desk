import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import customerDefaults from '@/data/customers/defaults.json';

export interface CustomerSubscriber {
  id: string;
  email: string;
  subscribedAt: string;
  status: 'Active' | 'Unsubscribed';
}

export interface CustomerComment {
  id: string;
  articleTitle: string;
  author: string;
  email?: string;
  content: string;
  date: string;
  status: 'Approved' | 'Pending';
}

export interface PublicComment {
  id: string;
  articleTitle: string;
  author: string;
  content: string;
  date: string;
}

export interface CustomerInquiry {
  id: string;
  type: 'contact' | 'advertise';
  name: string;
  email: string;
  category: string;
  message: string;
  submittedAt: string;
}

const RUNTIME_DIR = path.resolve(process.cwd(), 'data', 'customers', 'runtime');

const FILES = {
  subscribers: path.join(RUNTIME_DIR, 'subscribers.json'),
  comments: path.join(RUNTIME_DIR, 'comments.json'),
  inquiries: path.join(RUNTIME_DIR, 'inquiries.json'),
} as const;

function ensureRuntimeDir(): void {
  if (!fs.existsSync(RUNTIME_DIR)) {
    fs.mkdirSync(RUNTIME_DIR, { recursive: true });
  }
}

function readJsonCollection<T>(filePath: string, fallback: T[]): T[] {
  try {
    if (!fs.existsSync(filePath)) {
      ensureRuntimeDir();
      writeJsonAtomic(filePath, fallback);
      return [...fallback];
    }
    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [...fallback];
  } catch {
    return [...fallback];
  }
}

function writeJsonAtomic<T>(filePath: string, data: T[]): void {
  ensureRuntimeDir();
  const tmpPath = `${filePath}.${crypto.randomBytes(6).toString('hex')}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2) + '\n', 'utf8');
  fs.renameSync(tmpPath, filePath);
}

function formatNowDisplay(): string {
  return new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function formatNowDateTime(): string {
  const now = new Date();
  const datePart = now.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  const timePart = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
  return `${datePart} · ${timePart}`;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ---------------- SUBSCRIBERS ----------------

export function listSubscribers(): CustomerSubscriber[] {
  return readJsonCollection<CustomerSubscriber>(
    FILES.subscribers,
    customerDefaults.subscribers as CustomerSubscriber[]
  );
}

export function addSubscriber(emailInput: string): { ok: true; subscriber: CustomerSubscriber; alreadySubscribed: boolean } | { ok: false; error: string } {
  const email = emailInput.trim().toLowerCase().slice(0, 160);
  if (!EMAIL_RE.test(email)) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }

  const list = listSubscribers();
  const existing = list.find((s) => s.email.toLowerCase() === email);
  if (existing) {
    if (existing.status !== 'Active') {
      existing.status = 'Active';
      writeJsonAtomic(FILES.subscribers, list);
    }
    return { ok: true, subscriber: existing, alreadySubscribed: true };
  }

  const created: CustomerSubscriber = {
    id: `sub-${crypto.randomBytes(6).toString('hex')}`,
    email,
    subscribedAt: formatNowDisplay(),
    status: 'Active',
  };
  writeJsonAtomic(FILES.subscribers, [created, ...list]);
  return { ok: true, subscriber: created, alreadySubscribed: false };
}

export function removeSubscriber(id: string): boolean {
  const list = listSubscribers();
  const next = list.filter((s) => s.id !== id);
  if (next.length === list.length) return false;
  writeJsonAtomic(FILES.subscribers, next);
  return true;
}

// ---------------- COMMENTS ----------------

export function listAllComments(): CustomerComment[] {
  return readJsonCollection<CustomerComment>(
    FILES.comments,
    customerDefaults.comments as CustomerComment[]
  );
}

export function listPublicComments(articleTitle?: string): PublicComment[] {
  const all = listAllComments();
  return all
    .filter((c) => {
      if (c.status !== 'Approved') return false;
      if (articleTitle && c.articleTitle.toLowerCase() !== articleTitle.toLowerCase()) {
        return false;
      }
      return true;
    })
    .map(({ id, articleTitle: title, author, content, date }) => ({
      id,
      articleTitle: title,
      author,
      content,
      date,
    }));
}

export function addComment(input: {
  articleTitle: string;
  author: string;
  email?: string;
  content: string;
}): { ok: true; comment: PublicComment } | { ok: false; error: string } {
  const articleTitle = input.articleTitle.trim().slice(0, 200);
  const author = input.author.trim().slice(0, 80);
  const content = input.content.trim().slice(0, 1500);
  const email = input.email?.trim().toLowerCase().slice(0, 160);

  if (!articleTitle || !author || !content) {
    return { ok: false, error: 'Name, article, and comment text are required.' };
  }
  if (email && !EMAIL_RE.test(email)) {
    return { ok: false, error: 'Please provide a valid email address.' };
  }

  const record: CustomerComment = {
    id: `c-${crypto.randomBytes(6).toString('hex')}`,
    articleTitle,
    author,
    ...(email ? { email } : {}),
    content,
    date: formatNowDateTime(),
    status: 'Approved',
  };

  const list = listAllComments();
  writeJsonAtomic(FILES.comments, [record, ...list]);
  return {
    ok: true,
    comment: {
      id: record.id,
      articleTitle: record.articleTitle,
      author: record.author,
      content: record.content,
      date: record.date,
    },
  };
}

export function updateCommentStatus(id: string, status: 'Approved' | 'Pending'): boolean {
  const list = listAllComments();
  const target = list.find((c) => c.id === id);
  if (!target) return false;
  target.status = status;
  writeJsonAtomic(FILES.comments, list);
  return true;
}

export function deleteCommentRecord(id: string): boolean {
  const list = listAllComments();
  const next = list.filter((c) => c.id !== id);
  if (next.length === list.length) return false;
  writeJsonAtomic(FILES.comments, next);
  return true;
}

// ---------------- INQUIRIES ----------------

export function listInquiries(): CustomerInquiry[] {
  return readJsonCollection<CustomerInquiry>(
    FILES.inquiries,
    customerDefaults.inquiries as CustomerInquiry[]
  );
}

export function addInquiry(input: {
  type: 'contact' | 'advertise';
  name: string;
  email: string;
  category: string;
  message: string;
}): { ok: true; inquiry: CustomerInquiry } | { ok: false; error: string } {
  const type = input.type === 'advertise' ? 'advertise' : 'contact';
  const name = input.name.trim().slice(0, 120);
  const email = input.email.trim().toLowerCase().slice(0, 160);
  const category = input.category.trim().slice(0, 120) || 'General';
  const message = input.message.trim().slice(0, 2500);

  if (!name || !EMAIL_RE.test(email)) {
    return { ok: false, error: 'A valid name and email address are required.' };
  }
  if (type === 'contact' && !message) {
    return { ok: false, error: 'Please include a message.' };
  }

  const record: CustomerInquiry = {
    id: `inq-${crypto.randomBytes(6).toString('hex')}`,
    type,
    name,
    email,
    category,
    message,
    submittedAt: formatNowDateTime(),
  };

  const list = listInquiries();
  writeJsonAtomic(FILES.inquiries, [record, ...list]);
  return { ok: true, inquiry: record };
}
