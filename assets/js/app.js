(function () {
  var indexData = null;
  var originalFeedHtml = null;

  function getSearchIndexUrl() {
    return document.body.getAttribute('data-search-url') || '/search.json';
  }

  function escapeHtml(str) {
    var div = document.createElement('div');
    div.textContent = str || '';
    return div.innerHTML;
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      resolve();
    });
  }

  async function getIndex() {
    if (indexData) return indexData;
    var res = await fetch(getSearchIndexUrl());
    if (!res.ok) throw new Error('HTTP ' + res.status);
    indexData = await res.json();
    return indexData;
  }

  function resetSearch() {
    var dropdown = document.getElementById('search-dropdown');
    var feedList = document.getElementById('feed-list');
    if (dropdown) {
      dropdown.hidden = true;
      dropdown.innerHTML = '';
    }
    if (feedList && originalFeedHtml !== null) {
      feedList.innerHTML = originalFeedHtml;
    }
  }

  function closeSearch() {
    var headerSearch = document.getElementById('header-search');
    var input = document.getElementById('search-input');
    var clearBtn = document.getElementById('search-clear');
    if (input) input.value = '';
    if (clearBtn) clearBtn.hidden = true;
    resetSearch();
    if (headerSearch) headerSearch.hidden = true;
  }

  // Native <dialog> Lightbox for content images
  function openLightbox(imgEl) {
    var dialog = document.getElementById('image-lightbox');
    if (!dialog) {
      dialog = document.createElement('dialog');
      dialog.id = 'image-lightbox';
      dialog.className = 'lightbox-dialog';
      dialog.innerHTML =
        '<div class="lightbox-frame">' +
          '<button type="button" class="lightbox-close" aria-label="Close image">✕</button>' +
          '<img class="lightbox-img" src="" alt="" />' +
          '<p class="lightbox-caption" hidden></p>' +
        '</div>';
      document.body.appendChild(dialog);

      dialog.addEventListener('click', function (ev) {
        if (ev.target === dialog || ev.target.closest('.lightbox-close')) {
          dialog.close();
        }
      });
    }

    var lbImg = dialog.querySelector('.lightbox-img');
    var lbCaption = dialog.querySelector('.lightbox-caption');
    lbImg.src = imgEl.currentSrc || imgEl.src;
    lbImg.alt = imgEl.alt || '';

    if (imgEl.alt && imgEl.alt.trim()) {
      lbCaption.textContent = imgEl.alt.trim();
      lbCaption.hidden = false;
    } else {
      lbCaption.textContent = '';
      lbCaption.hidden = true;
    }

    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      window.open(lbImg.src, '_blank', 'noopener');
    }
  }

  // Load Prism.js on demand if code blocks exist
  function loadSyntaxHighlighting(contentArea) {
    var codeBlocks = contentArea.querySelectorAll('pre code');
    if (!codeBlocks.length) return;

    codeBlocks.forEach(function (codeEl) {
      var preEl = codeEl.parentElement;
      if (preEl && preEl.parentElement && preEl.parentElement.className.indexOf('language-') !== -1) {
        codeEl.className = preEl.parentElement.className;
      }
      if (!codeEl.className) {
        codeEl.className = 'language-javascript';
      }
    });

    window.Prism = window.Prism || {};
    window.Prism.manual = true;

    var coreScript = document.createElement('script');
    coreScript.src = 'https://cdn.jsdelivr.net/npm/prismjs@1.29.0/components/prism-core.min.js';
    coreScript.onload = function () {
      var autoScript = document.createElement('script');
      autoScript.src = 'https://cdn.jsdelivr.net/npm/prismjs@1.29.0/plugins/autoloader/prism-autoloader.min.js';
      autoScript.onload = function () {
        if (window.Prism && window.Prism.plugins && window.Prism.plugins.autoloader) {
          window.Prism.plugins.autoloader.languages_path = 'https://cdn.jsdelivr.net/npm/prismjs@1.29.0/components/';
        }
        if (window.Prism && window.Prism.highlightAllUnder) {
          window.Prism.highlightAllUnder(contentArea);
        }
      };
      document.head.appendChild(autoScript);
    };
    document.head.appendChild(coreScript);
  }

  // Global click delegation
  document.addEventListener('click', function (e) {
    if (e.target.closest('#theme-toggle')) {
      var current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      var next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem('theme', next);
      } catch (err) {}
      return;
    }

    if (e.target.closest('#search-toggle')) {
      var headerSearch = document.getElementById('header-search');
      var input = document.getElementById('search-input');
      if (!headerSearch || !input) return;
      if (headerSearch.hidden) {
        headerSearch.hidden = false;
        input.focus();
        getIndex().catch(function () {});
      } else {
        closeSearch();
      }
      return;
    }

    if (e.target.closest('#search-clear')) {
      var inputEl = document.getElementById('search-input');
      var clearEl = document.getElementById('search-clear');
      if (inputEl) inputEl.value = '';
      if (clearEl) clearEl.hidden = true;
      resetSearch();
      if (inputEl) inputEl.focus();
      return;
    }

    var shareBtn = e.target.closest('#share-post-btn');
    if (shareBtn) {
      var postUrl = shareBtn.getAttribute('data-url') || window.location.href;
      var postTitle = shareBtn.getAttribute('data-title') || document.title;
      var label = shareBtn.querySelector('.share-btn-label');

      if (navigator.share) {
        navigator.share({
          title: postTitle,
          url: postUrl
        }).catch(function () {});
      } else {
        copyText(postUrl).then(function () {
          if (label) {
            label.textContent = 'Link copied!';
            shareBtn.classList.add('copied');
            setTimeout(function () {
              label.textContent = 'Share';
              shareBtn.classList.remove('copied');
            }, 1800);
          }
        });
      }
      return;
    }

    var clickedImg = e.target.closest('.post-content img, .page-card img');
    if (clickedImg && !clickedImg.closest('a')) {
      openLightbox(clickedImg);
      return;
    }

    if (!e.target.closest('.header-search')) {
      var dd = document.getElementById('search-dropdown');
      if (dd) dd.hidden = true;
    }
  });

  // Search input handler
  document.addEventListener('input', async function (e) {
    if (e.target.id !== 'search-input') return;
    var input = e.target;
    var clearBtn = document.getElementById('search-clear');
    var dropdown = document.getElementById('search-dropdown');
    var feedList = document.getElementById('feed-list');

    if (feedList && originalFeedHtml === null) {
      originalFeedHtml = feedList.innerHTML;
    }

    var rawQuery = input.value.trim();
    var q = rawQuery.toLowerCase();
    if (clearBtn) clearBtn.hidden = q.length === 0;

    if (!q) {
      resetSearch();
      return;
    }

    try {
      var posts = await getIndex();
      var filtered = posts.filter(function (post) {
        var inTitle = (post.title || '').toLowerCase().indexOf(q) !== -1;
        var inContent = (post.content || '').toLowerCase().indexOf(q) !== -1;
        var inTags = (post.tags || []).some(function (t) {
          return String(t).toLowerCase().indexOf(q.replace(/^#/, '')) !== -1;
        });
        return inTitle || inContent || inTags;
      });

      if (feedList) {
        if (dropdown) dropdown.hidden = true;
        if (!filtered.length) {
          feedList.innerHTML = '<li class="feed-card"><p class="feed-excerpt">No posts found for "' + escapeHtml(rawQuery) + '"</p></li>';
          return;
        }
        feedList.innerHTML = filtered.map(function (post) {
          var tagsHtml = '';
          if (post.tags && post.tags.length) {
            tagsHtml = '<div class="post-tags">' + post.tags.map(function (t) {
              return '<span class="tag-pill">#' + escapeHtml(t) + '</span>';
            }).join('') + '</div>';
          }
          return (
            '<li class="feed-card">' +
              '<time class="feed-date">' + escapeHtml(post.date) + '</time>' +
              '<h2 class="feed-title"><a href="' + escapeHtml(post.url) + '">' + escapeHtml(post.title) + '</a></h2>' +
              (post.excerpt ? '<p class="feed-excerpt">' + escapeHtml(post.excerpt) + '</p>' : '') +
              tagsHtml +
            '</li>'
          );
        }).join('');
      } else if (dropdown) {
        dropdown.hidden = false;
        if (!filtered.length) {
          dropdown.innerHTML = '<div class="search-empty">No posts found for "' + escapeHtml(rawQuery) + '"</div>';
          return;
        }
        dropdown.innerHTML = filtered.slice(0, 8).map(function (post) {
          return (
            '<a class="search-dropdown-item" href="' + escapeHtml(post.url) + '">' +
              '<span class="search-dropdown-title">' + escapeHtml(post.title) + '</span>' +
              '<span class="search-dropdown-date">' + escapeHtml(post.date) + '</span>' +
            '</a>'
          );
        }).join('');
      }
    } catch (err) {
      if (dropdown) {
        dropdown.hidden = false;
        dropdown.innerHTML = '<div class="search-empty">Search index unavailable.</div>';
      }
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      var hs = document.getElementById('header-search');
      if (hs && !hs.hidden) closeSearch();
    }
  });

  // Content enhancements: lazy images, copy code/spoiler buttons, syntax highlighting, heading anchors
  function initContentEnhancements() {
    var contentArea = document.querySelector('.post-content, .page-card');
    if (!contentArea || contentArea.dataset.enhanced === '1') return;
    contentArea.dataset.enhanced = '1';

    contentArea.querySelectorAll('img').forEach(function (img) {
      if (!img.hasAttribute('loading')) img.setAttribute('loading', 'lazy');
      if (!img.hasAttribute('decoding')) img.setAttribute('decoding', 'async');
      if (!img.closest('a')) {
        img.classList.add('zoomable-img');
        img.title = img.title || 'Click to enlarge';
      }
    });

    // Copy button inside spoilers
    contentArea.querySelectorAll('.post-spoiler .spoiler-body').forEach(function (spoilerBody) {
      var copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'copy-spoiler-btn';
      copyBtn.textContent = 'Copy';
      copyBtn.setAttribute('aria-label', 'Copy spoiler text');

      copyBtn.addEventListener('click', function () {
        var clone = spoilerBody.cloneNode(true);
        var btnInside = clone.querySelector('.copy-spoiler-btn');
        if (btnInside) btnInside.remove();
        copyText(clone.innerText.trim()).then(function () {
          copyBtn.textContent = 'Copied!';
          copyBtn.classList.add('copied');
          setTimeout(function () {
            copyBtn.textContent = 'Copy';
            copyBtn.classList.remove('copied');
          }, 1800);
        });
      });

      spoilerBody.appendChild(copyBtn);
    });

    // Copy button on code blocks
    contentArea.querySelectorAll('pre').forEach(function (pre) {
      var wrapper = document.createElement('div');
      wrapper.className = 'code-block-wrap';
      pre.parentNode.insertBefore(wrapper, pre);
      wrapper.appendChild(pre);

      var copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'copy-code-btn';
      copyBtn.textContent = 'Copy';
      copyBtn.setAttribute('aria-label', 'Copy code');

      copyBtn.addEventListener('click', function () {
        var code = pre.querySelector('code') ? pre.querySelector('code').innerText : pre.innerText;
        copyText(code).then(function () {
          copyBtn.textContent = 'Copied!';
          copyBtn.classList.add('copied');
          setTimeout(function () {
            copyBtn.textContent = 'Copy';
            copyBtn.classList.remove('copied');
          }, 1800);
        });
      });

      wrapper.appendChild(copyBtn);
    });

    loadSyntaxHighlighting(contentArea);

    var usedIds = {};
    contentArea.querySelectorAll('h2, h3, h4').forEach(function (heading, idx) {
      if (heading.closest('.tag-section')) return;
      var rawSlug = heading.id || heading.textContent.trim().toLowerCase()
        .replace(/[^a-zа-яё0-9\s-]/gi, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '');
      if (!rawSlug) rawSlug = 'section-' + (idx + 1);
      var uniqueSlug = rawSlug;
      var counter = 2;
      while (usedIds[uniqueSlug] || (document.getElementById(uniqueSlug) && document.getElementById(uniqueSlug) !== heading)) {
        uniqueSlug = rawSlug + '-' + counter++;
      }
      usedIds[uniqueSlug] = true;
      heading.id = uniqueSlug;
      heading.classList.add('anchor-heading');

      var anchor = document.createElement('a');
      anchor.className = 'heading-anchor';
      anchor.href = '#' + uniqueSlug;
      anchor.textContent = '#';
      anchor.title = 'Copy link to section';
      anchor.setAttribute('aria-label', 'Copy link to section');

      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        var url = window.location.origin + window.location.pathname + '#' + uniqueSlug;
        history.replaceState(null, '', '#' + uniqueSlug);
        copyText(url).then(function () {
          anchor.textContent = '✓';
          setTimeout(function () {
            anchor.textContent = '#';
          }, 1400);
        });
      });

      heading.appendChild(anchor);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initContentEnhancements);
  } else {
    initContentEnhancements();
  }
})();
