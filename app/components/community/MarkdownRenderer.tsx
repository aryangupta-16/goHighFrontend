'use client'

interface MarkdownRendererProps {
  content: string
  className?: string
}

export function MarkdownRenderer({
  content,
  className = '',
}: MarkdownRendererProps) {
  const renderMarkdown = (markdown: string) => {
    let html = markdown

    // Escape HTML to prevent XSS
    html = html
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;')

    // Headers (must come before other replacements)
    html = html.replace(
      /^### (.+)$/gm,
      '<h3 class="text-xl font-bold text-[#1C1E1A] mt-6 mb-3">$1</h3>',
    )
    html = html.replace(
      /^## (.+)$/gm,
      '<h2 class="text-2xl font-bold text-[#1C1E1A] mt-8 mb-4">$1</h2>',
    )
    html = html.replace(
      /^# (.+)$/gm,
      '<h1 class="text-3xl font-bold text-[#1C1E1A] mt-10 mb-5">$1</h1>',
    )

    // Code blocks (triple backticks)
    html = html.replace(
      /```([\s\S]+?)```/g,
      '<pre class="bg-gray-100 rounded-lg p-4 my-4 overflow-x-auto"><code class="text-sm font-mono">$1</code></pre>',
    )

    // Inline code
    html = html.replace(
      /`([^`]+)`/g,
      '<code class="bg-gray-100 px-1.5 py-0.5 rounded text-sm font-mono text-[#DC2626]">$1</code>',
    )

    // Bold
    html = html.replace(
      /\*\*(.+?)\*\*/g,
      '<strong class="font-bold">$1</strong>',
    )
    html = html.replace(/__(.+?)__/g, '<strong class="font-bold">$1</strong>')

    // Italic
    html = html.replace(/\*(.+?)\*/g, '<em class="italic">$1</em>')
    html = html.replace(/_(.+?)_/g, '<em class="italic">$1</em>')

    // Links
    html = html.replace(
      /\[([^\]]+)\]\(([^)]+)\)/g,
      '<a href="$2" class="text-[#2F6F4E] hover:underline font-medium" target="_blank" rel="noopener noreferrer">$1</a>',
    )

    // Auto-link URLs
    html = html.replace(
      /(^|[^"])(https?:\/\/[^\s<]+[^<.,:;"')\]\s])/g,
      '$1<a href="$2" class="text-[#2F6F4E] hover:underline break-all" target="_blank" rel="noopener noreferrer">$2</a>',
    )

    // Blockquotes
    html = html.replace(
      /^&gt; (.+)$/gm,
      '<blockquote class="border-l-4 border-[#2F6F4E] pl-4 py-1 my-4 italic text-gray-700 bg-[#F0F7F4]">$1</blockquote>',
    )

    // Horizontal rules
    html = html.replace(/^---$/gm, '<hr class="my-6 border-gray-300" />')
    html = html.replace(/^\*\*\*$/gm, '<hr class="my-6 border-gray-300" />')

    // Unordered lists
    html = html.replace(
      /^\* (.+)$/gm,
      '<li class="ml-6 mb-1 list-disc">$1</li>',
    )
    html = html.replace(/^- (.+)$/gm, '<li class="ml-6 mb-1 list-disc">$1</li>')

    // Ordered lists
    html = html.replace(
      /^(\d+)\. (.+)$/gm,
      '<li class="ml-6 mb-1 list-decimal">$2</li>',
    )

    // Wrap consecutive list items in ul/ol tags
    html = html.replace(
      /(<li class="ml-6 mb-1 list-disc">[\s\S]+?<\/li>)/g,
      '<ul class="my-4">$1</ul>',
    )
    html = html.replace(
      /(<li class="ml-6 mb-1 list-decimal">[\s\S]+?<\/li>)/g,
      '<ol class="my-4">$1</ol>',
    )

    // Paragraphs (split by double newlines)
    const paragraphs = html.split('\n\n')
    html = paragraphs
      .map(para => {
        para = para.trim()
        // Don't wrap if it's already a block element
        if (
          !para ||
          para.startsWith('<h') ||
          para.startsWith('<pre') ||
          para.startsWith('<blockquote') ||
          para.startsWith('<ul') ||
          para.startsWith('<ol') ||
          para.startsWith('<hr')
        ) {
          return para
        }
        // Remove single newlines within paragraphs and replace with <br>
        para = para.replace(/\n/g, '<br />')
        return `<p class="mb-4 leading-relaxed text-gray-800">${para}</p>`
      })
      .join('\n')

    return html
  }

  return (
    <div
      className={`prose prose-lg max-w-none ${className}`}
      dangerouslySetInnerHTML={{ __html: renderMarkdown(content) }}
    />
  )
}
