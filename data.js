window.JOURNAL = {
  projects: [
    {
      name: "Enough evidence",
      blurb: "When a system should commit, gather one more check, or escalate.",
      topics: ["Claim", "Selective prediction", "Deferral", "Reading"]
    },
    {
      name: "Receipt checks",
      blurb: "Public receipt totals, line-item checks, and the extra evidence step.",
      topics: ["Baseline", "Reconciliation", "Evidence gathering", "CORD"]
    },
    {
      name: "Uncertainty notes",
      blurb: "Whether a confident answer is actually calibrated.",
      topics: ["Calibration", "Reading", "Experiment"]
    }
  ],
  entries: [
    {
      day: "Day 01",
      date: "25 Dec 2026",
      project: "Enough evidence",
      topics: ["Claim", "Notebook"],
      title: "Write the claim",
      claim: "Commit an extracted total only when the current evidence is enough.",
      read: "Opened the notebook and wrote the three actions: commit, gather more evidence, escalate.",
      result: "The claim is now a sentence that a later run can keep or drop.",
      verdict: "Claim opened",
      next: "Read selective classification and copy coverage and selective risk into the notebook."
    },
    {
      day: "Day 02",
      date: "26 Dec 2026",
      project: "Enough evidence",
      topics: ["Selective prediction", "Reading"],
      title: "Selective classification",
      claim: "A system that abstains on hard cases can look accurate while answering almost nothing.",
      read: "Geifman and El-Yaniv, 2017. Coverage and selective risk.",
      result: "Two scores are required: how often the system answers, and the error on those answers.",
      verdict: "Claim kept",
      next: "Run an always-commit baseline on CORD gold totals."
    },
    {
      day: "Day 03",
      date: "27 Dec 2026",
      project: "Receipt checks",
      topics: ["Baseline", "CORD"],
      title: "Always commit",
      claim: "Always committing the stated total is the baseline the later policies must beat.",
      read: "CORD v2 test receipts, gold fields only.",
      result: "Coverage is 100 percent. The error is whatever the stated totals get wrong.",
      verdict: "Baseline set",
      next: "Commit only when the total matches the sum of line items."
    },
    {
      day: "Day 04",
      date: "28 Dec 2026",
      project: "Receipt checks",
      topics: ["Reconciliation", "CORD"],
      title: "One check",
      claim: "If the total and the line items disagree, the system should not commit.",
      read: "Same receipts. Policy: match line items, otherwise escalate.",
      result: "Escalation now has a count. Some disagreements may still be tax or rounding.",
      verdict: "Claim narrowed",
      next: "Add subtotal and tax as the extra evidence step."
    },
    {
      day: "Day 05",
      date: "29 Dec 2026",
      project: "Receipt checks",
      topics: ["Evidence gathering", "CORD"],
      title: "Gather more evidence",
      claim: "A second check should happen before escalation when that check can still settle the total.",
      read: "Policy: if line items disagree, inspect subtotal and tax, then commit or escalate.",
      result: "The extra check either changes the decision or it does not. Both outcomes are logged.",
      verdict: "Claim kept",
      next: "Read learning to defer and treat escalation as a costly handoff."
    },
    {
      day: "Day 06",
      date: "30 Dec 2026",
      project: "Enough evidence",
      topics: ["Deferral", "Reading"],
      title: "Learning to defer",
      claim: "Escalation is a decision with a cost, not a leftover bin for hard receipts.",
      read: "Madras, Pitassi, and Zemel, 2018.",
      result: "The notebook now separates unnecessary escalations from necessary ones.",
      verdict: "Claim kept",
      next: "Rewrite the weekly claim in one paragraph."
    },
    {
      day: "Day 07",
      date: "31 Dec 2026",
      project: "Uncertainty notes",
      topics: ["Calibration", "Reading"],
      title: "Confidence is not enough",
      claim: "A high score is usable only if it matches how often the system is actually right.",
      read: "Guo, Pleiss, Sun, and Weinberger, 2017. Calibration of modern networks.",
      result: "The notebook now separates a confident answer from a calibrated one.",
      verdict: "Claim opened",
      next: "Plot confidence against correctness on the receipt baseline."
    },
    {
      day: "Day 08",
      date: "1 Jan 2027",
      project: "Uncertainty notes",
      topics: ["Calibration", "Experiment"],
      title: "Score the baseline",
      claim: "The always-commit policy needs a calibration check, not only an error rate.",
      read: "CORD gold totals. Bin the extractor confidence and compare with correctness.",
      result: "The first bins show whether high confidence is earned.",
      verdict: "Run logged",
      next: "Use the calibrated score as the commit threshold."
    }
  ]
};

window.JUNKYARD = {
  kinds: ["arXiv", "Blog", "Overlooked"],
  items: [
    {
      kind: "arXiv",
      title: "A stopping rule for extra checks",
      source: "Sample arXiv preprint",
      idea: "Stop gathering evidence when the next check cannot change the action.",
      summary: "Layout sample. A real card would keep the useful rule from a preprint that never reached a journal, plus what to try next.",
      tags: ["Stopping", "Evidence"]
    },
    {
      kind: "arXiv",
      title: "Abstain is not the same as escalate",
      source: "Sample arXiv preprint",
      idea: "Refusing to answer and handing the case to a person are two different actions.",
      summary: "Layout sample. The note would separate a quiet abstention from a costly handoff, and say which one the paper actually measured.",
      tags: ["Abstain", "Deferral"]
    },
    {
      kind: "Blog",
      title: "A receipt total is a claim",
      source: "Sample blog note",
      idea: "The printed total is a statement to check, not a fact the system already knows.",
      summary: "Layout sample. A real card would keep one useful idea from a post found in passing, and drop the rest.",
      tags: ["Receipts", "Claim"]
    },
    {
      kind: "Blog",
      title: "Confidence without a bin count",
      source: "Sample blog note",
      idea: "A score is hard to trust until someone shows how often that score was right.",
      summary: "Layout sample. The note would keep the practical check: bin the scores, then compare each bin with correctness.",
      tags: ["Calibration", "Scores"]
    },
    {
      kind: "Overlooked",
      title: "The line-item sum",
      source: "Sample overlooked check",
      idea: "Adding the lines is a cheap second look that many extractors skip.",
      summary: "Layout sample. A real card would name a small check that rarely gets credit, and say when it is enough.",
      tags: ["Reconciliation", "Checks"]
    },
    {
      kind: "Overlooked",
      title: "The escalate path",
      source: "Sample overlooked action",
      idea: "Asking for help is a decision with a cost, not a leftover bin for hard cases.",
      summary: "Layout sample. The note would keep an action that systems underuse, and the condition that should trigger it.",
      tags: ["Escalation", "Cost"]
    }
  ]
};

window.CATALOG = {
  books: [
    {
      title: "Sample book on evidence",
      by: "Sample author",
      year: "2024",
      note: "Layout sample. A real card would keep the book, the author, and the one idea worth returning to."
    },
    {
      title: "Sample book on decisions",
      by: "Sample author",
      year: "2019",
      note: "Layout sample. The note would say why this book stayed on the shelf."
    },
    {
      title: "Sample book on measurement",
      by: "Sample author",
      year: "2011",
      note: "Layout sample. A real card would name the chapter that still gets reopened."
    },
    {
      title: "Sample book on uncertainty",
      by: "Sample author",
      year: "2008",
      note: "Layout sample. The card would keep a short line, not a review."
    }
  ],
  movies: [
    {
      title: "Sample film about a hard call",
      by: "Sample director",
      year: "2016",
      note: "Layout sample. A real movie card would keep the title, the year, and why it still matters."
    },
    {
      title: "Sample film about waiting",
      by: "Sample director",
      year: "2007",
      note: "Layout sample. The note would stay to one sentence."
    },
    {
      title: "Sample film about a second look",
      by: "Sample director",
      year: "1998",
      note: "Layout sample. A real card would replace this with a film you actually keep."
    },
    {
      title: "Sample film about a quiet ending",
      by: "Sample director",
      year: "2013",
      note: "Layout sample. The card is here so the movie grid can be judged."
    }
  ],
  shows: [
    {
      title: "Sample show about a workplace",
      by: "Sample series",
      year: "2005–2013",
      note: "Layout sample. A real show card would keep the title, the years, and why it stayed with you."
    },
    {
      title: "Sample show about a long case",
      by: "Sample series",
      year: "2018–2023",
      note: "Layout sample. The note would stay short."
    },
    {
      title: "Sample show about a small town",
      by: "Sample series",
      year: "2014–2017",
      note: "Layout sample. A real card would replace this with a show you actually watch."
    },
    {
      title: "Sample show about a late season",
      by: "Sample series",
      year: "2020–2022",
      note: "Layout sample. The card is here so the show grid can be judged."
    }
  ]
};

window.PAGES = {
  myths: [
    {
      title: "Sample myth about a confident score",
      telling: "A high score means the answer is safe to commit.",
      note: "Layout sample. A real card would keep the myth, then the correction."
    },
    {
      title: "Sample myth about asking for help",
      telling: "Escalation is what happens after the system has already failed.",
      note: "Layout sample. The card would keep the shorter, more accurate line."
    },
    {
      title: "Sample myth about one extra check",
      telling: "If the first pass looks clean, a second look is wasted work.",
      note: "Layout sample. A real card would name the check that still earns its keep."
    },
    {
      title: "Sample myth about a printed total",
      telling: "The number on the page is the number the system should keep.",
      note: "Layout sample. The card is here so the myth grid can be judged."
    }
  ],
  gists: [
    {
      title: "Increase GUI font size git-gui ubuntu HP Omen",
      file: "increase_git_gui_display.md",
      updated: "31 Aug 2026",
      note: "Git GUI stays tiny on Linux HiDPI because Tk reports 96 DPI. Scale from the real DPI, then reset the named fonts.",
      href: "https://gist.github.com/brownsloth/b1fab2204b4d0c6ce7b108d5a7c26422"
    },
    {
      title: "VSCode json to debug on streamlit cloud codespaces",
      file: "launch.json",
      updated: "10 May 2025",
      note: "A launch config that starts Streamlit under the Python debugger on port 8502.",
      href: "https://gist.github.com/brownsloth/d35b7cc040ed77ade97efc517e794b28"
    },
    {
      title: "Document type classification using keywords",
      file: "document_classification_keyword_matching.py",
      updated: "17 Mar 2025",
      note: "Classify a document by exact or fuzzy keyword match, and keep the score for each type.",
      href: "https://gist.github.com/brownsloth/4fded3363e3cc77cfe361c519db1f42d"
    },
    {
      title: "Regular expressions for information extraction from documents",
      file: "regular_expressions_kie.md",
      updated: "17 Mar 2025",
      note: "Passbook patterns for account holder, account number, IFSC, and bank name.",
      href: "https://gist.github.com/brownsloth/02de3b081c88a767bb7021e0a60bd17f"
    },
    {
      title: "Language detection in text using langdetect",
      file: "language_detection_using_langdetect.py",
      updated: "17 Mar 2025",
      note: "Detect language with a confidence threshold, and drop scores below that line.",
      href: "https://gist.github.com/brownsloth/418034c995ef9294b48d4b726b188fff"
    },
    {
      title: "Google Enterprise Document OCR helper functions",
      file: "google_ocr_helpers.py",
      updated: "17 Mar 2025",
      note: "Read the OCR transform matrix and recover rotation, scale, and translation.",
      href: "https://gist.github.com/brownsloth/34628809475d05d859fd23a9da40bb34"
    },
    {
      title: "SSH issue on MacOS: localhost port 22 refused",
      file: "connect to host localhost port 22: Connection refused.md",
      updated: "1 Oct 2024",
      note: "Turn on Remote Login in Sharing. Tested on macOS Ventura 13.5.1.",
      href: "https://gist.github.com/brownsloth/4fdba34c5a9580d4105265537455e30a"
    },
    {
      title: "[Ollama Model Pull] Error: EOF",
      file: "ollama_pull_model_error_eof.md",
      updated: "10 Aug 2024",
      note: "Remove partial blobs under the Ollama models folder, then pull again.",
      href: "https://gist.github.com/brownsloth/6e55dfc825870de4f1b64331ec5cf6bd"
    }
  ],
  days: [
    {
      date: "25 Dec 2026",
      title: "Sample day: open the notebook",
      note: "Layout sample. A real day card would keep what happened, and one line worth remembering."
    },
    {
      date: "24 Dec 2026",
      title: "Sample day: a short walk and a note",
      note: "Layout sample. The diary would stay in plain sentences."
    },
    {
      date: "23 Dec 2026",
      title: "Sample day: one unfinished thought",
      note: "Layout sample. A real card would replace this with the day as it was."
    },
    {
      date: "22 Dec 2026",
      title: "Sample day: close the notebook",
      note: "Layout sample. The card is here so the day list can be judged."
    }
  ],
  routine: [
    {
      date: "25 Dec 2026",
      morning: [
        { item: "Sample morning: open the notebook", done: true },
        { item: "Sample morning: one page of reading", done: true },
        { item: "Sample morning: write the day's claim", done: false }
      ],
      midday: [
        { item: "Sample midday: one check on the work", done: true },
        { item: "Sample midday: log what changed", done: true }
      ],
      night: [
        { item: "Sample night: close the notebook", done: false },
        { item: "Sample night: mark the day", done: false }
      ]
    },
    {
      date: "24 Dec 2026",
      morning: [
        { item: "Sample morning: open the notebook", done: true },
        { item: "Sample morning: one page of reading", done: true },
        { item: "Sample morning: write the day's claim", done: true }
      ],
      midday: [
        { item: "Sample midday: one check on the work", done: true },
        { item: "Sample midday: log what changed", done: true }
      ],
      night: [
        { item: "Sample night: close the notebook", done: true },
        { item: "Sample night: mark the day", done: true }
      ]
    },
    {
      date: "23 Dec 2026",
      morning: [
        { item: "Sample morning: open the notebook", done: true },
        { item: "Sample morning: one page of reading", done: false },
        { item: "Sample morning: write the day's claim", done: false }
      ],
      midday: [
        { item: "Sample midday: one check on the work", done: false },
        { item: "Sample midday: log what changed", done: true }
      ],
      night: [
        { item: "Sample night: close the notebook", done: true },
        { item: "Sample night: mark the day", done: true }
      ]
    },
    {
      date: "22 Dec 2026",
      morning: [
        { item: "Sample morning: open the notebook", done: true },
        { item: "Sample morning: one page of reading", done: true },
        { item: "Sample morning: write the day's claim", done: true }
      ],
      midday: [
        { item: "Sample midday: one check on the work", done: true },
        { item: "Sample midday: log what changed", done: true }
      ],
      night: [
        { item: "Sample night: close the notebook", done: true },
        { item: "Sample night: mark the day", done: true }
      ]
    }
  ]
};
