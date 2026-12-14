import { DEFAULT_GEMINI_MODEL, FALLBACK_GEMINI_MODEL } from '../config/gemini.js';
import { BEEMIM_SYSTEM_INSTRUCTION } from '../prompts/systemPrompt.js';
import { buildChatSystemInstruction } from '../prompts/chatPrompt.js';
import { buildImagePrompt, ImageActionType } from '../prompts/imagePrompt.js';
import { buildDocumentPrompt, DocumentActionType } from '../prompts/pdfPrompt.js';
import { buildQuizPrompt, QuizGenerationParams } from '../prompts/quizPrompt.js';
import { buildNotesPrompt, buildFlashcardsPrompt } from '../prompts/notesPrompt.js';
import { buildWritingPrompt, WritingActionType } from '../prompts/writingPrompt.js';
import { ENV } from '../../config/env.js';

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export class GeminiService {
  /**
   * Smart conversational knowledge responder when Gemini key is not configured or in transition
   */
  private static generateSmartFallback(prompt: string, notice?: string): string {
    const q = prompt.toLowerCase();
    const contactCta =
      `

📱 **WhatsApp (Aftab, Founder & CEO):** [+92 302 7434569](https://wa.me/923027434569)` +
      `
📱 **WhatsApp (Maryam, Co-Founder):** [+92 304 7556084](https://wa.me/923047556084)` +
      `
✉️ **Email:** creativestackagency513@gmail.com` +
      `
🌐 **Contact form:** www.creativestackagency.dev/contact`;

    // Team4Stack partner link
    if (q.match(/team ?4 ?stack/)) {
      return (
        `### 🔗 Team4Stack\n\n` +
        `Team4Stack is our MERN stack development team for web applications, training and client projects.\n\n` +
        `🌐 **Website:** https://www.team4stack.dev` + contactCta
      );
    }

// Official social links
    if (q.match(/\b(instagram|facebook|tiktok|tik tok|linkedin|social|follow)\b/)) {
      return (
        `### 🔗 Follow Creative Stack Agency\n\n` +
        `• **Facebook:** https://www.facebook.com/people/Creative-Stack-Agency/61590618728298/\n` +
        `• **Instagram:** https://www.instagram.com/creativestackagency (@creativestackagency)\n` +
        `• **TikTok:** https://www.tiktok.com/@creative.stack.ag (@creative.stack.ag)\n` +
        `• **LinkedIn:** https://www.linkedin.com/in/m-aftab-akram-3a297b407 (Muhammad Aftab Akram, Founder & CEO)\n` +
        `• **WhatsApp:** https://wa.me/923027434569 (+92 302 7434569)\n` +
        `• **GitHub:** https://github.com/Aftab272`
      );
    }

    // Specific specialist / member contact routing (public roster only)
    const specialists: Array<[RegExp, string]> = [
      [/\b(shopify)\b/, 'Ahmad Rafique — Shopify Expert'],
      [/\b(wordpress)\b/, 'Shumaila Zulfqar and Ayesha Aslam — Developers'],
      [/\b(flutter|mobile app|android app|ios app)\b/, 'Eng. Aqsa — Developer'],
      [/\b(etsy)\b/, 'Iqra — Etsy Expert'],
      [/\b(ui\/?ux|graphic design|logo|branding)\b/, 'our design team for UI/UX and graphic design'],
      [/\b(backend|api|database|qa|testing)\b/, 'Fiaz Ahmad — Developer'],
      [/\b(azure|cloud|devops)\b/, 'M Usman Bari — Cloud Engineering Expert'],
      [/\b(business website|company website)\b/, 'our development team, led by Muhammad Sami Khan (Team Lead)'],
      [/\b(mern|full ?stack|react|next\.?js|node)\b/, 'Muhammad Sami Khan (Team Lead), Muhammad Noman, M. Hasnain and our full-stack developers'],
    ];
    if (q.match(/\b(who|expert|developer|specialist|kon|kaun|baat|contact|message)\b/)) {
      for (const [pattern, who] of specialists) {
        if (q.match(pattern)) {
          return (
            `### 👥 Relevant Team Member\n\n` +
            `For that, our specialist is **${who}**.\n\n` +
            `Direct personal contacts of team members are not public, but message us on the agency WhatsApp/email below and we will forward your message to the relevant member.` + contactCta
          );
        }
      }
    }
    if (q.match(/\bmaryam\b/) && q.match(/\b(baat|contact|message|whatsapp|call|talk)\b/)) {
      return (
        `### 📞 Talk to Maryam Nawaz (Co-Founder)\n\n` +
        `Maryam's public WhatsApp is available for project inquiries:\n\n` +
        `📱 **WhatsApp (Maryam):** [+92 304 7556084](https://wa.me/923047556084)\n` +
        `✉️ **Email:** creativestackagency513@gmail.com\n` +
        `🌐 **Contact form:** www.creativestackagency.dev/contact`
      );
    }

    // Specific role / member questions get a direct correct answer
    const memberRoles: Array<[RegExp, string]> = [
      [/\baftab\b/, 'Muhammad Aftab Akram — Founder & CEO'],
      [/\bmaryam\b/, 'Maryam Nawaz — Co-Founder'],
      [/\bwaseem\b/, 'M Waseem Akram — Agency Manager'],
      [/\bsami\b/, 'Muhammad Sami Khan — Team Lead'],
      [/\bhasnain\b/, 'M. Hasnain — Team Lead'],
      [/\baqsa\b/, 'Eng. Aqsa — Developer'],
      [/\busman\b/, 'M Usman Bari — Cloud Engineering Expert'],
      [/\bahmad rafique\b/, 'Ahmad Rafique — Shopify Expert'],
      [/\biqra\b/, 'Iqra — Etsy Expert'],
      [/\bkhalil\b/, 'Khalil Ahmad — Developer'],
      [/\bfiaz\b/, 'Fiaz Ahmad — Developer'],
      [/\bnoman\b/, 'Muhammad Noman — Developer'],
      [/\bshumaila\b/, 'Shumaila Zulfqar — Developer'],
      [/\bayesha\b/, 'Ayesha Aslam — Developer'],
    ];
    if (q.match(/\b(role|position|title|kon|kaun|who|kya hai|hai kya|founder|lead|manager|developer|expert)\b/)) {
      for (const [pattern, who] of memberRoles) {
        if (q.match(pattern)) {
          return `### 👥 Team Member\n\n**${who}** at Creative Stack Agency.\n\nFull team: www.creativestackagency.dev/team` + contactCta;
        }
      }
    }
    if (q.match(/\bagency manager\b|\bmanager kon\b|\bmanager kaun\b/)) {
      return `### 👥 Agency Manager\n\nOur Agency Manager is **M Waseem Akram**.` + contactCta;
    }
    if (q.match(/\bteam leads?\b/)) {
      return `### 👥 Team Leads\n\nOur Team Leads are **Muhammad Sami Khan** and **M. Hasnain**.\n\nFull team: www.creativestackagency.dev/team` + contactCta;
    }
    if (q.match(/\bcertif/)) {
      return `### 🏅 Certifications\n\nWe do not list any Google, Meta, HubSpot or AWS certification on our website, because we only publish claims we can prove. Our work and team are on www.creativestackagency.dev/projects and www.creativestackagency.dev/team.` + contactCta;
    }

    // Team / leadership (check before generic service words)
    if (q.match(/\b(team|founder|co-?founder|ceo|owner|leader|aftab|maryam|waseem|members|who (is|are|runs|leads))\b/)) {
      return (
        `### 👥 Creative Stack Agency Team

` +
        `We are a **14-member team** based in Pakistan, working remotely with clients worldwide.

` +
        `• **Muhammad Aftab Akram** — Founder & CEO
` +
        `• **Maryam Nawaz** — Co-Founder
` +
        `• **M Waseem Akram** — Agency Manager
` +
        `• **Muhammad Sami Khan** — Team Lead
` +
        `• **M. Hasnain** — Team Lead
` +
        `• **Eng. Aqsa** — Developer
` +
        `• **M Usman Bari** — Cloud Engineering Expert
` +
        `• **Ahmad Rafique** — Shopify Expert
` +
        `• **Iqra** — Etsy Expert
` +
        `• **Khalil Ahmad** — Developer
` +
        `• **Fiaz Ahmad** — Developer
` +
        `• **Muhammad Noman** — Developer
` +
        `• **Shumaila Zulfqar** — Developer
` +
        `• **Ayesha Aslam** — Developer

` +
        `Full profiles: www.creativestackagency.dev/team` + contactCta
      );
    }

    // Courses (before pricing, so "course price" gets the course answer)
    if (q.match(/\b(course|courses|etsy|training|admission|scholarship|student|seekhna|class)\b/)) {
      return (
        `### 🎓 Courses at Creative Stack Agency

` +
        `Our flagship course is **Etsy Digital Products Mastery** — a 12-module online course covering Etsy shop setup, digital products, Canva, AI tools, Etsy SEO, mockups and listings.

` +
        `• **Price:** PKR 4,999 (listed original price PKR 10,000)
` +
        `• **Mode:** 100% online classes with mentorship
` +
        `• Other tech courses are listed on the Courses page.

` +
        `Details & enrollment: www.creativestackagency.dev/courses` + contactCta
      );
    }

    // Pricing (never invent a price)
    if (q.match(/\b(price|pricing|cost|rate|rates|budget|charges|quote|quotation|how much|pese|paisay|qeemat)\b/)) {
      return (
        `### 💰 Pricing

` +
        `Our service prices are **quote-based** because every project scope is different, so I cannot give an exact price here without knowing your requirements.

` +
        `• Payment is milestone-based, in **PKR or USD**.
` +
        `• Share your project details and we will send a free, no-obligation quote with scope and timeline.
` +
        `• Small websites/MVPs are often delivered in about **2-4 weeks**, depending on scope.` + contactCta
      );
    }

    // Timeline
    if (q.match(/\b(timeline|turnaround|how long|delivery time|deadline|kitne din|kab tak)\b/)) {
      return (
        `### ⏱️ Timelines

` +
        `Delivery time depends on project scope. Small websites and MVPs are often delivered in about **2-4 weeks**; larger platforms take longer. ` +
        `After a free discovery discussion we confirm a clear milestone timeline before work starts.` + contactCta
      );
    }

    // Portfolio / projects
    if (q.match(/\b(portfolio|projects|case stud|previous work|examples|samples|kaam dikhao)\b/)) {
      return (
        `### 🗂️ Our Work

` +
        `We showcase **25 projects** on our portfolio page — websites, e-commerce stores, UI/UX, mobile and branding work:

` +
        `www.creativestackagency.dev/projects

` +
        `Tell me what you want to build and I can point you to the closest examples.` + contactCta
      );
    }

    // Location / hours
    if (q.match(/\b(location|where|address|office|based|country|hours|timing|open|kahan)\b/)) {
      return (
        `### 📍 Location & Hours

` +
        `Creative Stack Agency is based in **Pakistan** and works **remotely with clients worldwide**.

` +
        `• **Mon-Fri:** 9:00 AM - 6:00 PM PKT (UTC+5)
` +
        `• **Sat:** 10:00 AM - 4:00 PM PKT (UTC+5)
` +
        `• **Sun:** Closed` + contactCta
      );
    }

    // How to start / process
    if (q.match(/\b(start|begin|process|how (do|to) (i|we)|hire|order|shuru)\b/)) {
      return (
        `### 🚀 How to Start a Project

` +
        `1. Message us on WhatsApp or submit the Contact form with your project details.
` +
        `2. Free discovery discussion to understand your scope.
` +
        `3. Proposal with scope, timeline and milestone-based pricing (PKR or USD).
` +
        `4. Design and development with progress updates.
` +
        `5. Launch and post-launch support during business hours.` + contactCta
      );
    }

    // Contact
    if (q.match(/\b(contact|talk|call|phone|email|whatsapp|fiverr|reach|rabta)\b/)) {
      return `### 📞 Contact Creative Stack Agency` + contactCta +
        `

Business hours: Mon-Fri 9 AM-6 PM, Sat 10 AM-4 PM (PKT, UTC+5).`;
    }

    // Services
    if (q.match(/\b(service|services|website|web|app|mobile|flutter|react|mern|wordpress|shopify|seo|marketing|design|development|kaam)\b/)) {
      return (
        `### 🚀 Our Services

` +
        `Creative Stack Agency (14-member team, Pakistan & global remote) offers:

` +
        `1. **Full Stack Web Development** — React, Next.js, Node.js, databases & APIs
` +
        `2. **WordPress Development**
` +
        `3. **Shopify Store Development**
` +
        `4. **Graphic Design**
` +
        `5. **Digital Marketing**
` +
        `6. **SEO Optimization**
` +
        `7. **Content Writing**
` +
        `8. **MS Office & Documentation**
` +
        `9. **UI/UX Design**

` +
        `Details: www.creativestackagency.dev/services — tell me about your project and I will guide you.` + contactCta
      );
    }

    // Greetings
    if (q.match(/\b(hi|hello|hey|salam|aoa|assalam|kese ho|kaise ho)\b/)) {
      return (
        `**Walaikum Assalam / Hello!** 👋

` +
        `I am **Beemim**, the AI assistant for **Creative Stack Agency** — a 14-member team from Pakistan building websites, web apps, Shopify/WordPress stores, UI/UX, SEO and digital marketing for clients worldwide.

` +
        `Ask me about our **services, team, courses, portfolio, pricing process, or how to start a project**.`
      );
    }

    // Unknown: honest + human handoff (never invent)
    return (
      `I do not have a confirmed answer for that, and I do not want to guess. ` +
      `Our team can answer it directly and accurately:` + contactCta +
      `

You can also ask me about our services, team, courses, portfolio, or how to start a project.` +
      (notice ? `

> ℹ️ *${notice}*` : '')
    );
  }

  /**
   * Helper to execute Gemini generation with fallback
   */
  private static async executeGeneration(
    content: any,
    options: { systemInstruction?: string; temperature?: number; responseMimeType?: string; apiKey?: string } = {}
  ): Promise<string> {
    const key = (options.apiKey || ENV.GEMINI_API_KEY || '').trim();

    if (!key) {
      // Extract prompt text for smart fallback
      let userPrompt = '';
      if (typeof content === 'string') {
        userPrompt = content;
      } else if (Array.isArray(content)) {
        const last = content[content.length - 1];
        userPrompt = last?.parts?.[0]?.text || '';
      }
      return this.generateSmartFallback(userPrompt);
    }

    const systemInstruction = options.systemInstruction || BEEMIM_SYSTEM_INSTRUCTION;

    // Direct REST call with x-goog-api-key header. The deprecated
    // @google/generative-ai SDK rejects new AQ.-format AI Studio keys
    // (401 ACCESS_TOKEN_TYPE_UNSUPPORTED); the native endpoint accepts them.
    const toParts = (item: any): any[] => {
      if (typeof item === 'string') return [{ text: item }];
      if (item?.inlineData) return [{ inlineData: item.inlineData }];
      if (Array.isArray(item?.parts)) return item.parts;
      return [{ text: String(item ?? '') }];
    };
    const contents = Array.isArray(content)
      ? content.map((item: any) =>
          item && typeof item === 'object' && 'role' in item
            ? { role: item.role, parts: toParts(item) }
            : { role: 'user', parts: toParts(item) },
        )
      : [{ role: 'user', parts: toParts(content) }];

    const callModel = async (modelName: string): Promise<string> => {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 20000);
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
            signal: controller.signal,
            body: JSON.stringify({
              contents,
              systemInstruction: { parts: [{ text: systemInstruction }] },
              generationConfig: {
                temperature: options.temperature ?? 0.7,
                ...(options.responseMimeType ? { responseMimeType: options.responseMimeType } : {}),
              },
            }),
          },
        );
        const data: any = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(data?.error?.message || `Gemini API error ${res.status}`);
        }
        const text = (data?.candidates?.[0]?.content?.parts || [])
          .map((part: any) => part?.text || '')
          .join('');
        if (!text) throw new Error('Gemini returned an empty response');
        return text;
      } finally {
        clearTimeout(timer);
      }
    };

    try {
      return await callModel(DEFAULT_GEMINI_MODEL);
    } catch (err: any) {
      console.warn(`Primary model ${DEFAULT_GEMINI_MODEL} failed, attempting fallback to ${FALLBACK_GEMINI_MODEL}:`, err.message);
      try {
        return await callModel(FALLBACK_GEMINI_MODEL);
      } catch (fallbackErr: any) {
        console.warn('Gemini fallback model failed, using grounded fallback:', fallbackErr.message);
        let userPrompt = '';
        if (typeof content === 'string') userPrompt = content;
        else if (Array.isArray(content)) {
          const last = content[content.length - 1];
          userPrompt = typeof last === 'string' ? last : last?.parts?.[0]?.text || '';
        }
        return this.generateSmartFallback(userPrompt);
      }
    }
  }

  /**
   * 1. General Beemim Chat with dynamic API key support
   */
  static async chat(prompt: string, history: ChatMessage[] = [], customContext?: string, customApiKey?: string): Promise<string> {
    const contents: any[] = [];

    // History (format for GoogleGenerativeAI)
    for (const msg of history.slice(-8)) {
      contents.push({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.content }],
      });
    }

    contents.push({
      role: 'user',
      parts: [{ text: prompt }],
    });

    const systemInstruction = `${BEEMIM_SYSTEM_INSTRUCTION}\n\n${buildChatSystemInstruction(customContext)}`;

    return await this.executeGeneration(contents, {
      systemInstruction,
      temperature: 0.7,
      apiKey: customApiKey,
    });
  }

  /**
   * 2. Image Question Analyzer / OCR / Diagrams
   */
  static async analyzeImage(
    buffer: Buffer,
    mimeType: string,
    action: ImageActionType = 'solve',
    query?: string,
    customApiKey?: string
  ): Promise<string> {
    const promptText = buildImagePrompt(action, query);
    const base64Data = buffer.toString('base64');

    const contents = [
      promptText,
      {
        inlineData: {
          mimeType: mimeType || 'image/jpeg',
          data: base64Data,
        },
      },
    ];

    return await this.executeGeneration(contents, {
      systemInstruction: BEEMIM_SYSTEM_INSTRUCTION,
      temperature: 0.4,
      apiKey: customApiKey,
    });
  }

  /**
   * 3. PDF Document Q&A / Summarizer / Notes
   */
  static async analyzeDocument(
    documentText: string,
    action: DocumentActionType = 'summarize',
    query?: string,
    customApiKey?: string
  ): Promise<string> {
    const promptText = buildDocumentPrompt(documentText, action, query);
    return await this.executeGeneration(promptText, {
      systemInstruction: BEEMIM_SYSTEM_INSTRUCTION,
      temperature: 0.5,
      apiKey: customApiKey,
    });
  }

  /**
   * 4. Quiz & MCQ Generator (JSON)
   */
  static async generateQuiz(params: QuizGenerationParams, customApiKey?: string): Promise<any> {
    const promptText = buildQuizPrompt(params);

    const rawResponse = await this.executeGeneration(promptText, {
      systemInstruction: 'You are Beemim Quiz Generator. Always output strictly valid JSON.',
      responseMimeType: 'application/json',
      temperature: 0.6,
      apiKey: customApiKey,
    });

    try {
      const cleaned = rawResponse.replace(/```json/gi, '').replace(/```/g, '').trim();
      return JSON.parse(cleaned);
    } catch {
      return {
        title: `${params.topic} Quiz`,
        topic: params.topic,
        difficulty: params.difficulty || 'intermediate',
        rawText: rawResponse,
      };
    }
  }

  /**
   * 5. Study Notes & Flashcards
   */
  static async generateNotes(topic: string, level: string = 'intermediate', customApiKey?: string): Promise<string> {
    const promptText = buildNotesPrompt(topic, level);
    return await this.executeGeneration(promptText, {
      systemInstruction: BEEMIM_SYSTEM_INSTRUCTION,
      temperature: 0.6,
      apiKey: customApiKey,
    });
  }

  static async generateFlashcards(topic: string, count: number = 6, customApiKey?: string): Promise<any> {
    const promptText = buildFlashcardsPrompt(topic, count);
    const rawResponse = await this.executeGeneration(promptText, {
      systemInstruction: 'Reply strictly in JSON array format.',
      responseMimeType: 'application/json',
      temperature: 0.6,
      apiKey: customApiKey,
    });

    try {
      const cleaned = rawResponse.replace(/```json/gi, '').replace(/```/g, '').trim();
      return JSON.parse(cleaned);
    } catch {
      return [{ id: 1, front: topic, back: rawResponse }];
    }
  }

  /**
   * 6. AI Writing Assistant
   */
  static async assistWriting(text: string, action: WritingActionType, options?: any, customApiKey?: string): Promise<string> {
    const promptText = buildWritingPrompt(text, action, options);
    return await this.executeGeneration(promptText, {
      systemInstruction: BEEMIM_SYSTEM_INSTRUCTION,
      temperature: 0.7,
      apiKey: customApiKey,
    });
  }
}
