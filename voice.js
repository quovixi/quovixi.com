// Builds the rules on /voice from downloads/VOICE.md, so the page and the
// download can never disagree. Edit the Markdown file, not the page.
//
// What it reads from the file, after the first "## " heading:
//   ## Heading                 a section
//   A plain paragraph          the section's lede (or its text, if it has no rules)
//   12. **Title.** Text        a rule, numbered as written
//       **Translation:** Text  a translation note on that rule
//       - Before: "..."        an example line (also After:, Title:)
// A section with no rules whose text starts in bold, like "**Read it aloud.**",
// is shown as a card. Any other section without rules is shown as plain text.

(function () {
    var COLOURS = ['var(--accent)', 'var(--pink)', 'var(--mint)', 'var(--sun)'];

    function escape(text) {
        return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function inline(text) {
        return escape(text)
            .replace(/`([^`]+)`/g, '<code>$1</code>')
            .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
            .replace(/\*([^*]+)\*/g, '<em>$1</em>');
    }

    // An example written as one quoted string is shown without its quotes.
    function example(text) {
        var match = text.match(/^"([^"]*)"$/);
        return escape(match ? match[1] : text);
    }

    function slug(text) {
        return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    }

    function parseSection(chunk) {
        var lines = chunk.split('\n');
        var section = { heading: lines.shift().trim(), paragraphs: [], rules: [] };
        var paragraph = [];
        var rule = null;

        function endParagraph() {
            if (paragraph.length) {
                section.paragraphs.push(paragraph.join(' '));
                paragraph = [];
            }
        }

        lines.forEach(function (line) {
            var trimmed = line.trim();
            var start = line.match(/^(\d+)\.\s+\*\*(.+?)\*\*\s*(.*)$/);
            if (start) {
                endParagraph();
                rule = { number: start[1], title: start[2].replace(/\.$/, ''), text: [start[3]], notes: [], examples: [] };
                section.rules.push(rule);
                return;
            }
            if (!trimmed) {
                endParagraph();
                return;
            }
            if (rule && /^\s/.test(line)) {
                var exampleLine = trimmed.match(/^-\s+([A-Za-z ]+):\s*(.*)$/);
                var note = trimmed.match(/^\*\*Translation:?\*\*:?\s*(.*)$/);
                if (exampleLine) {
                    rule.examples.push({ label: exampleLine[1], text: exampleLine[2] });
                } else if (note) {
                    rule.notes.push(note[1]);
                } else {
                    rule.text.push(trimmed);
                }
                return;
            }
            rule = null;
            paragraph.push(trimmed);
        });
        endParagraph();
        return section;
    }

    function renderRule(rule) {
        var html = '<li class="rule" data-n="' + escape(rule.number) + '">';
        html += '<h3>' + inline(rule.title) + '</h3>';
        var text = rule.text.join(' ').trim();
        if (text) html += '<p>' + inline(text) + '</p>';
        rule.notes.forEach(function (note) {
            html += '<p class="tr"><span class="tag">Translation</span> ' + inline(note) + '</p>';
        });
        if (rule.examples.length) {
            html += '<dl class="pair">';
            rule.examples.forEach(function (item) {
                var kind = /^before$/i.test(item.label) ? ' class="was"' : /^after$/i.test(item.label) ? ' class="now"' : '';
                html += '<dt' + kind + '>' + escape(item.label) + '</dt><dd>' + example(item.text) + '</dd>';
            });
            html += '</dl>';
        }
        return html + '</li>';
    }

    function render(markdown, target) {
        var chunks = markdown.replace(/\r/g, '').split(/^## /m).slice(1);
        var sections = chunks.map(parseSection);
        var groups = sections.filter(function (section) { return section.rules.length; });
        var html = '';

        if (groups.length > 1) {
            html += '<nav class="groups" aria-label="Sections">';
            groups.forEach(function (group) {
                html += '<a href="#' + slug(group.heading) + '">' + inline(group.heading) + '</a>';
            });
            html += '</nav>';
        }

        var colour = 0;
        sections.forEach(function (section) {
            if (section.rules.length) {
                var index = colour++ % COLOURS.length;
                html += '<section class="group" id="' + slug(section.heading) + '" data-colour="' + index + '" style="--c: ' + COLOURS[index] + '">';
                html += '<h2>' + inline(section.heading) + '</h2>';
                section.paragraphs.forEach(function (text) {
                    html += '<p class="group-lede">' + inline(text) + '</p>';
                });
                html += '<ol class="rules">' + section.rules.map(renderRule).join('') + '</ol></section>';
                return;
            }
            var first = section.paragraphs[0] || '';
            var card = first.match(/^\*\*(.+?)\*\*\s*(.*)$/);
            if (card) {
                html += '<aside class="aloud"><h2>' + inline(card[1].replace(/\.$/, '')) + '</h2>';
                html += '<p>' + inline(card[2]) + '</p>';
                section.paragraphs.slice(1).forEach(function (text) { html += '<p>' + inline(text) + '</p>'; });
                html += '</aside>';
                return;
            }
            html += '<section class="prose"><h2>' + inline(section.heading) + '</h2>';
            section.paragraphs.forEach(function (text) { html += '<p>' + inline(text) + '</p>'; });
            html += '</section>';
        });

        target.innerHTML = html;
        if (location.hash) {
            var jump = document.getElementById(location.hash.slice(1));
            if (jump) jump.scrollIntoView();
        }
    }

    // The page's own words, from voice-page.md:
    //   # Heading, with _one word_ to underline
    //   The paragraph under it is the line below the heading.
    //   ## Download box, ## Intro and ## Closing hold those parts' paragraphs.
    // **Translation** is drawn as the yellow tag, as on the rules.
    var PARTS = { 'download box': 'page-download', 'intro': 'page-intro', 'closing': 'page-closing' };

    function paragraphs(lines) {
        return lines.join('\n').split(/\n\s*\n/).map(function (text) {
            return text.replace(/\s+/g, ' ').trim();
        }).filter(Boolean).map(function (text) {
            return '<p>' + inline(text).replace(/<strong>Translation<\/strong>/g, '<span class="tag">Translation</span>') + '</p>';
        }).join('');
    }

    function fill(id, html) {
        var element = document.getElementById(id);
        if (element) element.innerHTML = html;
    }

    function renderPage(markdown) {
        var chunks = markdown.replace(/\r/g, '').split(/^## /m);
        var top = chunks.shift().split('\n');
        var heading = top.findIndex(function (line) { return /^# /.test(line); });
        if (heading >= 0) {
            var title = top.splice(heading, 1)[0].slice(2).trim();
            fill('page-heading', escape(title).replace(/_([^_]+)_/, '<span class="squiggle">$1</span>'));
        }
        fill('page-lead', paragraphs(top));
        chunks.forEach(function (chunk) {
            var lines = chunk.split('\n');
            var id = PARTS[lines.shift().trim().toLowerCase()];
            if (id) fill(id, paragraphs(lines));
        });
    }

    function load(url) {
        return fetch(url).then(function (response) {
            if (!response.ok) throw new Error(response.status);
            return response.text();
        });
    }

    document.addEventListener('DOMContentLoaded', function () {
        var target = document.getElementById('rules');
        if (!target) return;
        if (target.dataset.page) {
            load(target.dataset.page).then(renderPage).catch(function () {});
        }
        load(target.dataset.source)
            .then(function (markdown) { render(markdown, target); })
            .catch(function () { /* the fallback link stays */ });
    });
})();
