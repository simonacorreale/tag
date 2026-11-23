# Instructions — Generating the prototype specification

This file contains instructions for the model that reads it. The task is to produce the **specification** of an interactive prototype, starting from the research user stories.

The specification must be **agnostic about all technologies**: it describes what the prototype does and how it is organised, not which language, framework, library or platform it is built with. Whoever uses it will choose the technology later.

Paths are relative to the folder that contains this file.

---

## 1. Task

1. Read the sources (§2).
2. Group the user stories into clusters, if needed, and choose the ones to build (§3).
3. Write the file `prompt/prototype_specification.md` following the structure in §6, respecting the constraints (§4) and the traceability chain (§5).
4. Check the result against the list in §7.

Do not write code. The specification describes the prototype; building it comes later.

---

## 2. Sources

Read them all before writing. Do not invent needs, personas or quotes that are not there.

| Source | Path | What to extract |
|--------|------|-----------------|
| Brief | `tag/research/brief.md` | Project goal and the three moments: building the basket, handling substitutions, receiving the order |
| User stories | `tag/research/notes/all-results/2026-10-25-user-stories-from-features.md` | The candidate stories, the personas (P1, P2), the [strong]/[weak] strength, limits and contradictions |
| Questions and concepts | `tag/research/notes/all-results/hmw.md` | The HMW questions and the concepts, useful for grouping the stories |
| Concept evaluation | `tag/research/notes/all-results/valutazione-concetti.md` | Each concept's rating on the three axes (valuable, feasible, relevant) and which stories it refers to |
| Interview notes | `tag/research/notes/2026-10-10-interview-note-federica-franco-p1.md`, `tag/research/notes/2026-10-25-interview-note-luca-volpi-p2.md` | The personas' context, if a story is unclear |

The sources are in English and Italian; write the specification in **English**. Quote the prototype's UI labels in their original language, followed by an English gloss.

---

## 3. Grouping and choosing the user stories

### Clusters

If the stories are many or overlap, group them into **clusters** (`K-xx`): stories that answer the same need at the same moment of the brief. To form them use, in this order: the brief moment, the linked HMW question (`tag/research/notes/all-results/hmw.md`), the story's theme. Each story belongs to one cluster only. If the stories are few and distinct, do not group them and say so.

### Selection

You choose which stories to build. The candidate stories are all those in the user stories file. Features that file marks as having no traced value are not candidates.

Criteria, in order of importance:

1. **Concept evaluation**: prefer stories linked to concepts rated [strong] on all three axes. Exclude stories linked only to [out] concepts.
2. **Story strength**: with equal evaluation, choose [strong] over [weak].
3. **Flow coherence**: the chosen stories must form a navigable prototype, with a complete path from start to end (e.g. I search → I add → I check the basket → I confirm).
4. **Feasibility**: a story that requires hardware, real data or an organisational change can only be chosen as a **declared simulation** in the specification.

For each candidate story, write in the "Selected stories" table whether you chose it and the reason in one line, citing the criterion used.

Report, without changing them, the limits and contradictions the source gives for the selected stories.

---

## 4. Prototype constraints

Include them in the specification as non-functional requirements `RNF-xx`, each with an acceptance criterion.

| ID | Constraint |
|----|------------|
| RNF-01 | **Technology-agnostic**: the specification names no languages, frameworks, libraries, platforms, file formats or APIs. It describes screens, components, states, data and behaviours. |
| RNF-02 | The prototype is **navigable and working**, with interactive elements: every screen is reachable from navigation and every described interaction gives a visible result. |
| RNF-03 | The prototype is organised in **three separate parts**: **structure** (screens, components and content), **presentation** (visual appearance and visual states), **behaviour** (logic and response to actions). Each part is built separately, starting from its own section of the specification. |
| RNF-04 | The prototype works on its own, without external services: it uses **test data** described in the specification. |
| RNF-05 | Basic accessibility: everything can be used without a mouse, the active element is always visible, every field has a label, changing messages are also communicated to assistive technologies. |
| RNF-06 | Adaptable: it can be used on small (phone) and large (desktop) screens without losing content or functions. |

The test data (products, prices, windows, thresholds…) does not come from the research: state this in the specification.

---

## 5. Traceability chain

Every element of the specification has a code and points to the previous link:

```
User story (US) → Requirement (RQ) → Structure (STR) → Presentation (PRE) → Behaviour (COM) → Verification (CA)
```

| Code | What it is | Rule |
|------|------------|------|
| `US-xx` | User story | Use the story's number in the user stories file (story 5 → `US-05`), even if you don't choose all the stories. |
| `RQ-xx` | Functional requirement | Same number as the story it derives from (`US-05` → `RQ-05`). |
| `CA` | Acceptance criterion | Numbered within the requirement (`RQ-05 CA1`). Must be verifiable by hand using the prototype. |
| `RNF-xx` | Non-functional requirement | Those in §4. |
| `STR-xx` | Structure element: screen, component, content | Sequential numbering. |
| `PRE-xx` | Presentation rule: appearance, visual state | Sequential numbering. |
| `COM-xx` | Behaviour: action, logic, response | Sequential numbering. |

Rules:
- Every selected story has a requirement; every requirement has at least one STR, one PRE and one COM element, or a written justification if one of the three is not needed.
- Every STR, PRE and COM element states the requirements it satisfies. An element without a requirement must not be included.
- In the specification, state that in the build each part carries the code of the element it implements, so the chain stays readable in the finished prototype too.

---

## 6. Structure of the file to produce

Write `prototype_specification.md` in the `prompt/` folder (create it if it doesn't exist). In the file, write source paths relative to that folder (e.g. `../tag/research/brief.md`).

**The file must follow the structure of the template below.** Copy the template and fill it in:
- keep headings, numbering and section order;
- keep the table columns, in the same order;
- replace every `<placeholder>` with content; repeat the example rows as many times as needed;
- remove the `> Instruction:` lines after following them;
- do not add or remove sections. If a section has no content, leave it with the sentence "No elements" and the reason.

````markdown
# Prototype specification — <project title>

**Date:** <YYYY-MM-DD>
**Sources:** <path of each source used>

The specification is technology-agnostic. Structure (§5), presentation (§6) and behaviour (§7) are built separately.

```
User story (US) → Requirement (RQ) → Structure (STR) → Presentation (PRE) → Behaviour (COM) → Verification (CA)
```

## 1. Personas

| ID | Persona | Source |
|----|---------|--------|
| P<n> | <who they are, in one line> | <path of the note> |

## 2. Selected stories

**Clusters**

| K | Cluster | Moment | HMW | Stories |
|---|---------|--------|-----|---------|
| K-<nn> | <name of the shared need> | <B / S / R> | <HMWn, or —> | <US-nn, US-nn> |

> Instruction: if you did not group, write "No clusters" and the reason.

| US | Cluster | Persona | Moment | I want… | …so that | Strength | Selected | Reason |
|----|---------|---------|--------|---------|----------|----------|----------|--------|
| US-<nn> | K-<nn> | P<n> | <B / S / R> | <need> | <value> | <strong / weak> | <yes / no> | <criterion used, in one line> |

> Instruction: list all candidate stories, selected and not selected.

**Limits and contradictions**
- US-<nn>: <limit or contradiction reported by the source>

## 3. Functional requirements

| RQ | From US | Linked concept | Requirement | Acceptance criteria |
|----|---------|----------------|-------------|---------------------|
| RQ-<nn> | US-<nn> | <no. and name of the concept, or —> | <what the prototype must do> | CA1: <check>. CA2: <check>. |

> Instruction: only for the selected stories.

## 4. Non-functional requirements

| RNF | Requirement | Acceptance criterion |
|-----|-------------|----------------------|
| RNF-<nn> | <requirement> | <check> |

> Instruction: all constraints RNF-01…RNF-06 from the instructions.

## 5. Structure

| ID | Screen / component | Content | Satisfies |
|----|--------------------|---------|-----------|
| STR-<nn> | <name> | <what it contains> | <RQ-nn, RNF-nn> |

**Navigation**
```
<screen> → <screen> → …
```

## 6. Presentation

| ID | Rule | Applies to | Satisfies |
|----|------|------------|-----------|
| PRE-<nn> | <appearance or visual state> | <STR-nn> | <RQ-nn, RNF-nn> |

## 7. Behaviour

| ID | Behaviour | When it happens | Result | Acts on | Satisfies |
|----|-----------|-----------------|--------|---------|-----------|
| COM-<nn> | <name> | <action or event> | <what changes> | <STR-nn, PRE-nn> | <RQ-nn, RNF-nn> |

**Test data** — not taken from the research.

| Data | Test values |
|------|-------------|
| <name> | <values> |

**Logic verification examples**

| COM | Input | Expected output |
|-----|-------|-----------------|
| COM-<nn> | <input> | <expected result> |

**Declared simulations**
- <simulated function and why>

## 8. Traceability matrix

| US | RQ | STR | PRE | COM | Verification |
|----|----|-----|-----|-----|--------------|
| US-<nn> | RQ-<nn> | <STR-nn> | <PRE-nn> | <COM-nn> | <RQ-nn CA1–CAn> |
| — | RNF-01…RNF-06 | <STR-nn> | <PRE-nn> | <COM-nn> | §4 |

**Count:** <n> candidate stories · <n> selected · <n> excluded.

**Maintenance:** if an element is added, removed or renamed, update the table of its part and the matrix.
````

---

## 7. Final check

Before delivering, verify:

- [ ] The file follows the template in §6: same sections, same order, same columns, no `<placeholder>` or `> Instruction:` left.
- [ ] No technology name appears in the specification (languages, frameworks, libraries, platforms, file formats, APIs).
- [ ] Every candidate story appears in §2 with selection and reason.
- [ ] Every selected story has a requirement in §3 and a row in §8.
- [ ] Every requirement has acceptance criteria verifiable using the prototype.
- [ ] Every STR, PRE and COM code cited in the matrix exists in its part's table, and vice versa.
- [ ] No STR, PRE or COM element is without a requirement.
- [ ] The non-functional requirements RNF-01…RNF-06 are all there.
- [ ] Test data and simulated functions are declared as such.
- [ ] No quote, persona or need has been invented.

At the end, reply with: the selected stories, the excluded ones with the reason, and the declared simulations.
