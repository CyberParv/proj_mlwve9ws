import type { ContactPayload } from "@/lib/validators";

export type StoredUser = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  passwordHash: string;
  createdAt: Date;
  provider: "credentials" | "github" | "google";
};

declare global {
  // eslint-disable-next-line no-var
  var __taskflowUserStore: Map<string, StoredUser> | undefined;
  // eslint-disable-next-line no-var
  var __taskflowNewsletterStore: Set<string> | undefined;
  // eslint-disable-next-line no-var
  var __taskflowContactStore: ContactPayload[] | undefined;
}

export const getUserStore = () => {
  if (!globalThis.__taskflowUserStore) {
    globalThis.__taskflowUserStore = new Map();
  }
  return globalThis.__taskflowUserStore;
};

export const getNewsletterStore = () => {
  if (!globalThis.__taskflowNewsletterStore) {
    globalThis.__taskflowNewsletterStore = new Set();
  }
  return globalThis.__taskflowNewsletterStore;
};

export const getContactStore = () => {
  if (!globalThis.__taskflowContactStore) {
    globalThis.__taskflowContactStore = [];
  }
  return globalThis.__taskflowContactStore;
};
