export type PiiPreset = "password" | "email" | "phone" | "card" | "id" | "secret";

export interface PiiScrubReport {
  maskedFields: number;
  maskedTextNodes: number;
}

export interface PiiScrubSession {
  restore: () => void;
  report: PiiScrubReport;
}

const MASK: Record<PiiPreset, string> = {
  password: "••••••••",
  email: "[email]",
  phone: "[phone]",
  card: "[card]",
  id: "[id]",
  secret: "[secret]",
};

const FIELD_NAME_RE =
  /password|passwd|pwd|secret|token|api[_-]?key|ssn|cvv|cvc|credit|card|iban|routing|account|otp|one.?time/i;

const EMAIL_RE = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/gi;
const PHONE_RE = /(?:\+?\d[\d\s().-]{8,}\d)/g;
const CARD_RE = /(?:\d[ -]*?){13,19}/g;
const SSN_RE = /\b\d{3}-\d{2}-\d{4}\b/g;
const SECRET_RE =
  /\b(?:sk|pk|api)[_-][a-z0-9]{16,}\b|\bBearer\s+[a-z0-9._-]{20,}\b/gi;

type FieldSnapshot = {
  el: HTMLInputElement | HTMLTextAreaElement;
  value: string;
  defaultValue: string;
};

type TextSnapshot = {
  node: Text;
  value: string;
};

function classifyInput(
  el: HTMLInputElement | HTMLTextAreaElement,
): PiiPreset | null {
  const type = (el instanceof HTMLInputElement ? el.type : "text").toLowerCase();
  if (type === "password") return "password";
  const ac = (el.getAttribute("autocomplete") || "").toLowerCase();
  if (ac.includes("cc-") || ac === "cc-number") return "card";
  if (ac.includes("email") || type === "email") return "email";
  if (ac.includes("tel") || type === "tel") return "phone";
  if (ac.includes("one-time-code") || ac === "otp") return "secret";
  const hay = [
    el.name,
    el.id,
    el.getAttribute("aria-label") || "",
    el.getAttribute("placeholder") || "",
  ].join(" ");
  if (FIELD_NAME_RE.test(hay)) {
    if (/email/i.test(hay)) return "email";
    if (/phone|tel|mobile/i.test(hay)) return "phone";
    if (/card|cvv|cvc|iban/i.test(hay)) return "card";
    if (/password|passwd|pwd/i.test(hay)) return "password";
    return "secret";
  }
  return null;
}

function scrubTextContent(text: string): { next: string; changed: boolean } {
  let next = text;
  const before = next;
  next = next.replace(EMAIL_RE, MASK.email);
  next = next.replace(SSN_RE, MASK.id);
  next = next.replace(SECRET_RE, MASK.secret);
  next = next.replace(CARD_RE, (m) => {
    const digits = m.replace(/\D/g, "");
    return digits.length >= 13 && digits.length <= 19 ? MASK.card : m;
  });
  next = next.replace(PHONE_RE, (m) => {
    const digits = m.replace(/\D/g, "");
    return digits.length >= 10 ? MASK.phone : m;
  });
  return { next, changed: next !== before };
}

/**
 * Temporarily mask likely PII in a DOM subtree for Mode A capture.
 * Always call `restore()` in a finally block.
 */
export function scrubPiiInSubtree(root: Element): PiiScrubSession {
  const fields: FieldSnapshot[] = [];
  const texts: TextSnapshot[] = [];
  let maskedFields = 0;
  let maskedTextNodes = 0;

  const inputs = root.querySelectorAll("input, textarea");
  for (const node of inputs) {
    if (!(node instanceof HTMLInputElement || node instanceof HTMLTextAreaElement)) {
      continue;
    }
    const kind = classifyInput(node);
    if (!kind) continue;
    fields.push({
      el: node,
      value: node.value,
      defaultValue: node.defaultValue,
    });
    node.value = MASK[kind];
    maskedFields += 1;
  }

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let current: Node | null = walker.nextNode();
  while (current) {
    const textNode = current as Text;
    const parent = textNode.parentElement;
    if (
      parent &&
      (parent.closest("[data-h2d-ignore]") ||
        /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/i.test(parent.tagName))
    ) {
      current = walker.nextNode();
      continue;
    }
    const raw = textNode.nodeValue ?? "";
    if (!raw.trim()) {
      current = walker.nextNode();
      continue;
    }
    const { next, changed } = scrubTextContent(raw);
    if (changed) {
      texts.push({ node: textNode, value: raw });
      textNode.nodeValue = next;
      maskedTextNodes += 1;
    }
    current = walker.nextNode();
  }

  let restored = false;
  const restore = () => {
    if (restored) return;
    restored = true;
    for (const snap of fields) {
      snap.el.value = snap.value;
    }
    for (const snap of texts) {
      snap.node.nodeValue = snap.value;
    }
  };

  return {
    restore,
    report: { maskedFields, maskedTextNodes },
  };
}

export function resolveScrubRoot(selector: string): Element {
  if (selector === "*" || selector === "body") {
    return document.body;
  }
  const el = document.querySelector(selector);
  return el ?? document.body;
}

export { MASK as PII_MASK_PRESETS };
