import type { ReactNode } from 'react';

/** Bộ đọc markdown tối giản cho content/cau-XX.md: tiêu đề, đoạn, danh sách, trích dẫn, đậm, nghiêng. */
function inline(text: string, key: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).filter(Boolean);
  return parts.map((p, i) => {
    if (p.startsWith('**') && p.endsWith('**')) return <strong key={`${key}-${i}`}>{p.slice(2, -2)}</strong>;
    if (p.startsWith('*') && p.endsWith('*') && p.length > 2) return <em key={`${key}-${i}`}>{p.slice(1, -1)}</em>;
    return p;
  });
}

export function renderMarkdown(src: string): ReactNode[] {
  const blocks = src.replace(/\r\n/g, '\n').split(/\n{2,}/);
  return blocks.map((block, bi) => {
    const lines = block.split('\n').filter((l) => l.trim() !== '');
    if (!lines.length) return null;
    const key = `b${bi}`;
    const h = /^(#{1,3})\s+(.*)$/.exec(lines[0]);
    if (h && lines.length === 1) {
      const depth = h[1].length;
      const content = inline(h[2], key);
      if (depth === 1) return <h2 key={key}>{content}</h2>;
      if (depth === 2) return <h3 key={key}>{content}</h3>;
      return <h4 key={key}>{content}</h4>;
    }
    if (lines.every((l) => /^\s*[-*]\s+/.test(l))) {
      return (
        <ul key={key}>
          {lines.map((l, i) => (
            <li key={i}>{inline(l.replace(/^\s*[-*]\s+/, ''), `${key}-${i}`)}</li>
          ))}
        </ul>
      );
    }
    if (lines.every((l) => /^\s*\d+\.\s+/.test(l))) {
      return (
        <ol key={key}>
          {lines.map((l, i) => (
            <li key={i}>{inline(l.replace(/^\s*\d+\.\s+/, ''), `${key}-${i}`)}</li>
          ))}
        </ol>
      );
    }
    if (lines.length >= 2 && lines.every((l) => /^\|.*\|\s*$/.test(l)) && /^\|[\s:|-]+\|\s*$/.test(lines[1])) {
      const cells = (l: string) => l.trim().slice(1, -1).split('|').map((c) => c.trim());
      const head = cells(lines[0]);
      const rows = lines.slice(2).map(cells);
      return (
        <div key={key} className="table-wrap">
          <table>
            <thead>
              <tr>
                {head.map((c, i) => (
                  <th key={i} scope="col">
                    {inline(c, `${key}-h${i}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, ri) => (
                <tr key={ri}>
                  {r.map((c, ci) => (
                    <td key={ci} data-l={head[ci]}>
                      {inline(c, `${key}-${ri}-${ci}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
    if (lines.every((l) => /^>\s?/.test(l))) {
      return <blockquote key={key}>{inline(lines.map((l) => l.replace(/^>\s?/, '')).join(' '), key)}</blockquote>;
    }
    return <p key={key}>{inline(lines.join(' '), key)}</p>;
  });
}
