// Adds a comment above each property group, e.g. "// -- Size --".
// Group names come from "groupName" in the order/properties-order config.
import stylelint from 'stylelint';

const ruleName = 'local/section-comments';
const messages = stylelint.utils.ruleMessages(ruleName, {
  expected: 'Section comments are missing or out of date',
});
const OTHER = 'Other';
const marker = (name) => `-- ${name} --`;
const startsLine = (node) => (node.raws.before ?? '').includes('\n');
const hasBlank = (node) => /\n[^\S\n]*\n/.test(node.raws.before ?? '');
const lastLine = (s) => s.slice(s.search(/\r?\n[^\n]*$/));

const rule = (enabled, options = {}) => (root, result) => {
  if (!enabled) return;
  const minSections = options?.minSections ?? 3;
  const groups = result.stylelint.config.rules['order/properties-order'][0];
  const groupOf = new Map();
  for (const g of groups) for (const p of g.properties) groupOf.set(p, g.groupName);
  const ours = new Set([...groups.map((g) => g.groupName), OTHER].map(marker));
  const isOurs = (n) => n.type === 'comment' && startsLine(n) && ours.has(n.text);
  const inline = /\.(scss|less)$/.test(root.source?.input.file ?? '');

  root.walk((block) => {
    if (block.type !== 'rule' && block.type !== 'atrule') return;
    const nodes = block.nodes ?? [];

    // Find start of each group
    const wanted = [];
    let previous;
    nodes.forEach((node, i) => {
      if (node.type !== 'decl' || /^(\$|@|--)/.test(node.prop) || !startsLine(node)) return;
      const name = groupOf.get(node.prop.replace(/^-\w+-/, '')) ?? OTHER;
      if (name === previous) return;
      previous = name;
      // Go above any of the user's own comments attached to this property.
      let target = node;
      for (let j = i - 1; j >= 0 && nodes[j].type === 'comment' && startsLine(nodes[j]); j--) {
        if (!isOurs(nodes[j])) target = nodes[j];
      }
      wanted.push({ target, text: marker(name) });
    });
    if (wanted.length < minSections) wanted.length = 0;

    const existing = nodes.filter(isOurs);
    const upToDate =
      existing.length === wanted.length &&
      wanted.every((w, i) => existing[i].text === w.text && existing[i].next() === w.target &&
        (nodes[0] === existing[i] || hasBlank(existing[i])));
    if (upToDate) return;

    stylelint.utils.report({
      ruleName,
      result,
      node: block,
      message: messages.expected,
      word: block.selector,
      fix: () => {
        for (const comment of existing) {
          const next = comment.next();
          const { before } = comment.raws;
          comment.remove();
          if (next) next.raws.before = before;
        }
        for (const { target, text } of wanted) {
          const line = lastLine(target.raws.before);
          const before = block.first === target ? line : (line.startsWith('\r') ? '\r\n' : '\n') + line;
          block.insertBefore(target, { text, raws: { before, left: ' ', right: inline ? '' : ' ', inline } });
          target.raws.before = line;
        }
      },
    });
  });
};

rule.ruleName = ruleName;
rule.messages = messages;
rule.meta = { fixable: true };

export default stylelint.createPlugin(ruleName, rule);
