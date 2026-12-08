# Editorial Style Guide

This guide sets the writing standards for every page, document and downloadable file in this repository. It applies to new material and to every revision. `STYLE_GUIDE.md` covers visual design; this guide covers language.

## 1. Professional voice

| Dimension | Standard |
| --- | --- |
| Tone | Formal, professional, authoritative and measured. |
| Voice | An experienced education specialist and senior academic leader who also produces practitioner-level materials. |
| Academic register | Research-informed and evidence-based, without unnecessary jargon. |
| Sentence structure | Clear, complete and logically developed sentences. No fragments in professional prose. |
| Vocabulary | Precise educational and industry terminology (see section 4). |
| Contractions | Not used in professional documentation. |
| Em dashes | Not used in prose. An em dash may mark an empty table cell. |
| Claims | Accurate, proportionate and supported by evidence. No promotional or unsupported claims. |
| First person | Appropriate for professional philosophy, methodology and design rationale. |
| Formulaic phrasing | Avoid stock AI-style phrasing and conversational filler. |

## 2. Registers by audience

Different audiences require different registers. Do not impose the professional register on student or teacher materials.

| Audience | Register | Examples in this repository |
| --- | --- | --- |
| Recruiters and executives | Formal, concise and competency-focused. Emphasize expertise, methodology and deliverables. | Portfolio landing pages, pathways, sample cards, biographies |
| Academic and design documentation | Research-informed, analytical and technically precise. Explain the rationale for each decision and cite evidence. | Design documents, methodology, alignment, references |
| Teachers | Professional, practical and implementation-oriented. Clear guidance without unnecessary academic complexity. | Lesson plans, scripted routines, facilitator guides |
| Students | Developmentally appropriate, engaging and accessible. Natural dialogue and age-appropriate vocabulary. | Reading passages, decodable readers, lesson screens, video narration |
| Editorial and technical documentation | Objective, systematic and actionable, with consistent terminology and defined criteria. | Issue logs, rubrics, QA reports, data specifications |

**Evaluation evidence is never edited.** Unedited AI outputs, their prompts and documented errors (WS7, WS10) are the object of evaluation and must remain exactly as generated. Revise only the surrounding commentary.

## 3. Name, credentials and identity

- The author's name is **Barbara Zá Franks, Ed.D.** in the curriculum portfolio and the CV; other sections of the site still use "EdD" pending the author's decision. Do not combine "Dr." with the degree. After the full name in running text, set off the degree with commas: "Barbara Zá Franks, Ed.D., is ...".
- The formal degree designation is **Doctor of Education in Leadership**; in degree lists, "Doctor of Education (Ed.D.) in Leadership".
- Contact email in the curriculum portfolio: bzafranks@gmail.com.
- In possessive constructions, prefer "the portfolio of Barbara Zá Franks, Ed.D." to an apostrophe after the degree.
- A surname-only reference after first mention may use "Dr. Franks".
- Biographical statements must match the current CV (`assets/docs/Barbara-Za-Franks-CV.pdf`). Do not invent experience, qualifications, outcomes, clients or implementation data.

## 4. Terminology

Use the precise term in professional commentary. Practitioner terms remain acceptable inside teacher-facing materials.

| Avoid in professional commentary | Use |
| --- | --- |
| How I design | Curriculum and instructional design methodology |
| How the pieces fit | Curriculum coherence and standards alignment |
| What this section shows | Areas of professional expertise |
| A decision it drove | Application to instructional design |
| Where to see it | Supporting portfolio evidence |
| What gets in their way | Potential barriers to learning |
| Before it ships | Prior to publication or implementation |
| Wrong answers | Incorrect responses, or distractors (for assessment items) |
| Fixes | Corrections or revisions |
| Things to check | Elements requiring verification |
| Reteach | Targeted re-instruction (the term "reteach" remains acceptable in teacher guides) |
| Look-fors | Implementation indicators |
| Written new | Independently developed |
| Real reader | Representative end user |
| Runs 3x weekly | Conducted three times per week |

## 5. Work sample conventions

- Identifiers (WS1 to WS14) and file names do not change.
- Each sample title pairs any creative title with a formal descriptive subtitle, for example "Breaking Big Words: A Structured Literacy Intervention for Multisyllabic Word Decoding".
- Sample classifications:
  - Independently developed professional work sample
  - AI-generated content evaluation case study
  - Simulated professional case study
  - Process demonstration with illustrative feedback
- Each sample page carries a concise disclosure; the comprehensive rights statement is on the References and rights page.
- Where applicable, each sample states its purpose and context, audience, competencies demonstrated, theoretical foundations, design rationale, deliverables, standards alignment, quality assurance and limitations.

## 6. Claims

- **Accessibility:** state that materials were designed and checked with reference to WCAG 2.2 AA. Do not claim conformance, compliance or certification unless a formal audit has been completed.
- **Assessment:** distinguish intended alignment (items written to a standard), demonstrated content alignment (verified in item review) and empirical validity or reliability (requires administration and item analysis). No sample claims the last.
- **Learners:** no sample has been implemented with learners. Do not imply implementation, effectiveness or outcomes.
- **AI:** distinguish AI-assisted development with human verification from unedited AI output presented as evaluation evidence.

## 7. Mechanics

- **Spelling:** American English throughout the curriculum portfolio, which is aligned to U.S. standards. The public-sector AI section, written for a Bahamian government audience, uses British English. Do not mix conventions within a section.
- **Grade levels:** "Grade 4", "Grades 3–5", "K–2", "Grades K–5", with an en dash for ranges.
- **Standards:** cite codes exactly as published (RI.4.3, L.4.4a, D2.Eco.4.K-2).
- **Numbers:** spell out one to nine in prose; use numerals for 10 and above, for measurements, times, scores and grade levels.
- **Lists:** serial comma is not used, except where needed for clarity.
- **Headings:** sentence case for section headings (h2 and below); title case for page titles and sample titles.
- **Acronyms:** spell out at first use on each page, except ELA, K–12, AI and PDF.
- **Citations:** APA 7. Every in-text citation has a matching entry on the References page; include DOIs where they exist; undated web sources use (n.d.) with a retrieval date.

## 8. Quality assurance before publishing

1. Run the builder (`node curriculum-portfolio/_src/build.mjs --pdf`) so pages and PDFs match.
2. Check internal links, heading order, contrast and horizontal overflow at 390 px and 1280 px.
3. Scan PDFs for the correct name form.
4. Confirm that student-facing text and evaluation evidence are unchanged unless a change was intended and documented.
5. Present a summary of changes and outstanding issues to the author before merging.
