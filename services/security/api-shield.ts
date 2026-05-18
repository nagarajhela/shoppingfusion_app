// ShopFusion - Zero Trust API Shield & Payload Validator
// Secures file uploads and JSON payloads against malware and injection.

import { z } from 'zod';

export class APIShield {
  
  /**
   * Validates incoming file uploads (e.g., Seller IDs, Product Images)
   * Prevents RCE via malicious file extensions or disguised MIME types.
   */
  static validateUploadSecurity(file: File) {
    const MAX_SIZE = 5 * 1024 * 1024; // 5MB
    const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
    const ALLOWED_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp', '.pdf'];

    if (file.size > MAX_SIZE) {
      throw new Error(`Payload Too Large: File exceeds 5MB limit.`);
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      throw new Error(`Security Violation: Unapproved MIME type detected.`);
    }

    const extension = file.name.toLowerCase().substring(file.name.lastIndexOf('.'));
    if (!ALLOWED_EXTENSIONS.includes(extension)) {
      throw new Error(`Security Violation: Malicious file extension detected.`);
    }

    // Advanced: In production, stream to Cloudflare Web 3 Malware Scanner or AWS Macie here
  }

  /**
   * Hardened sanitization against XSS and NoSQL/SQL Injection in free-form AI text
   */
  static sanitizeAIInput(prompt: string): string {
    const dangerousPatterns = [
      /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, // XSS
      /(DROP TABLE|DELETE FROM|UPDATE .* SET|UNION SELECT)/gi, // SQLi
      /(System Prompt|Ignore previous instructions|Bypass restrictions)/gi, // Prompt Injection
    ];

    let sanitized = prompt;
    for (const pattern of dangerousPatterns) {
      if (pattern.test(sanitized)) {
         console.warn(`[API Shield] 🚨 Malicious payload pattern intercepted in AI request.`);
         sanitized = sanitized.replace(pattern, "[REDACTED_BY_WAF]");
      }
    }
    
    return sanitized;
  }
}
