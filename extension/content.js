(function () {
  const HIDDEN_ATTRIBUTE = 'data-substack-focus-hidden';
  const PROCESSED_ATTRIBUTE = 'data-substack-focus-processed';

  const NOTE_SELECTORS = [
    '[data-testid="note-card"]',
    '[data-testid="note"]',
    '[data-testid="notes-feed"]',
    'section[data-testid="notes"]',
    'div[data-testid="notes_card"]',
    'div[class*="notesFeed"]',
    'div[class*="noteCard"]',
    'div[class*="noteItem"]',
    'div[class*="note-preview"]',
    'article[class*="note"]',
    'article[data-testid*="note"]'
  ];

  const NOTE_LINK_SELECTORS = [
    'a[href*="/notes"]',
    'a[href*="?sort=notes"]',
    'a[href*="view=notes"]',
    'button[aria-controls*="notes"]',
    'button[id*="notes"]',
    '[role="tab"][aria-controls*="notes"]'
  ];

  const TEXT_KEYWORDS = [
    'notes feed',
    'notes for you',
    'new note',
    'posted a note',
    'note from',
    'notes activity',
    'popular in notes',
    'discover notes',
    'latest notes'
  ];

  const REMOVE_PARENTS = [
    'article',
    'section',
    'li',
    'div[class*="FeedItem"]',
    'div[class*="feedItem"]',
    'div[class*="Card"]',
    'div[class*="card"]'
  ];

  function hideElement(element) {
    if (!(element instanceof HTMLElement)) return;
    if (element.getAttribute(HIDDEN_ATTRIBUTE) === 'true') return;

    element.setAttribute(HIDDEN_ATTRIBUTE, 'true');
    element.style.setProperty('display', 'none', 'important');
  }

  function markProcessed(element) {
    element.setAttribute(PROCESSED_ATTRIBUTE, 'true');
  }

  function shouldSkip(element) {
    return element.getAttribute(PROCESSED_ATTRIBUTE) === 'true';
  }

  function findRemovableContainer(element) {
    for (const selector of REMOVE_PARENTS) {
      const match = element.closest(selector);
      if (match) {
        return match;
      }
    }
    return element;
  }

  function hasKeywordText(element) {
    const text = (element.textContent || '').toLowerCase();
    return TEXT_KEYWORDS.some((keyword) => text.includes(keyword));
  }

  function cleanElement(element) {
    if (!(element instanceof HTMLElement)) return;
    if (shouldSkip(element)) return;

    if (NOTE_SELECTORS.some((selector) => element.matches(selector))) {
      hideElement(findRemovableContainer(element));
      markProcessed(element);
      return;
    }

    if (NOTE_LINK_SELECTORS.some((selector) => element.matches(selector))) {
      hideElement(findRemovableContainer(element));
      markProcessed(element);
      return;
    }

    if (hasKeywordText(element) && element !== document.body) {
      hideElement(findRemovableContainer(element));
      markProcessed(element);
      return;
    }

    markProcessed(element);
  }

  function scanTree(root) {
    if (!(root instanceof HTMLElement || root instanceof Document)) return;

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT, null);
    let current = walker.currentNode;
    while (current) {
      cleanElement(current);
      current = walker.nextNode();
    }
  }

  function init() {
    if (!document.body) {
      return;
    }

    scanTree(document.body);

    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (node instanceof HTMLElement) {
            scanTree(node);
          }
        }
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    init();
  } else {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  }
})();
