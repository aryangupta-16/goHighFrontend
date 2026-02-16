'use client'

import {
  CodeRounded,
  EditRounded,
  FormatBoldRounded,
  FormatItalicRounded,
  FormatListBulletedRounded,
  FormatListNumberedRounded,
  FormatQuoteRounded,
  LinkRounded,
  TitleRounded,
  VisibilityRounded,
} from '@mui/icons-material'
import { useRef, useState } from 'react'

interface MarkdownEditorProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  minHeight?: string
  maxLength?: number
  error?: string
  label?: string
}

export function MarkdownEditor({
  value,
  onChange,
  placeholder = 'Write your content here...',
  minHeight = '300px',
  maxLength,
  error,
  label,
}: MarkdownEditorProps) {
  const [showPreview, setShowPreview] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const insertMarkdown = (
    before: string,
    after: string = '',
    placeholder: string = '',
  ) => {
    const textarea = textareaRef.current
    if (!textarea) return

    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const selectedText = value.substring(start, end)
    const replacement = selectedText || placeholder

    const newValue =
      value.substring(0, start) +
      before +
      replacement +
      after +
      value.substring(end)

    onChange(newValue)

    // Set cursor position
    setTimeout(() => {
      const newStart = start + before.length
      const newEnd = newStart + replacement.length
      textarea.focus()
      textarea.setSelectionRange(newStart, newEnd)
    }, 0)
  }

  const toolbarButtons = [
    {
      icon: <TitleRounded className="w-5 h-5" />,
      label: 'Heading',
      onClick: () => {
        const textarea = textareaRef.current
        if (!textarea) return
        const start = textarea.selectionStart
        const lineStart = value.lastIndexOf('\n', start - 1) + 1
        const newValue =
          value.substring(0, lineStart) + '### ' + value.substring(lineStart)
        onChange(newValue)
        textarea.focus()
      },
    },
    {
      icon: <FormatBoldRounded className="w-5 h-5" />,
      label: 'Bold',
      onClick: () => insertMarkdown('**', '**', 'bold text'),
    },
    {
      icon: <FormatItalicRounded className="w-5 h-5" />,
      label: 'Italic',
      onClick: () => insertMarkdown('*', '*', 'italic text'),
    },
    {
      icon: <FormatListBulletedRounded className="w-5 h-5" />,
      label: 'Bullet List',
      onClick: () => insertMarkdown('\n- ', '', 'list item'),
    },
    {
      icon: <FormatListNumberedRounded className="w-5 h-5" />,
      label: 'Numbered List',
      onClick: () => insertMarkdown('\n1. ', '', 'list item'),
    },
    {
      icon: <LinkRounded className="w-5 h-5" />,
      label: 'Link',
      onClick: () => insertMarkdown('[', '](https://example.com)', 'link text'),
    },
    {
      icon: <FormatQuoteRounded className="w-5 h-5" />,
      label: 'Quote',
      onClick: () => {
        const textarea = textareaRef.current
        if (!textarea) return
        const start = textarea.selectionStart
        const lineStart = value.lastIndexOf('\n', start - 1) + 1
        const newValue =
          value.substring(0, lineStart) + '> ' + value.substring(lineStart)
        onChange(newValue)
        textarea.focus()
      },
    },
    {
      icon: <CodeRounded className="w-5 h-5" />,
      label: 'Code',
      onClick: () => insertMarkdown('`', '`', 'code'),
    },
  ]

  const renderMarkdownPreview = (markdown: string) => {
    // Simple markdown to HTML conversion for preview
    let html = markdown

    // Headers
    html = html.replace(
      /^### (.+)$/gm,
      '<h3 class="text-xl font-bold mt-4 mb-2">$1</h3>',
    )
    html = html.replace(
      /^## (.+)$/gm,
      '<h2 class="text-2xl font-bold mt-5 mb-3">$1</h2>',
    )
    html = html.replace(
      /^# (.+)$/gm,
      '<h1 class="text-3xl font-bold mt-6 mb-4">$1</h1>',
    )

    // Bold and Italic
    html = html.replace(
      /\*\*(.+?)\*\*/g,
      '<strong class="font-bold">$1</strong>',
    )
    html = html.replace(/\*(.+?)\*/g, '<em class="italic">$1</em>')

    // Links
    html = html.replace(
      /\[(.+?)\]\((.+?)\)/g,
      '<a href="$2" class="text-[#2F6F4E] hover:underline" target="_blank">$1</a>',
    )

    // Inline code
    html = html.replace(
      /`(.+?)`/g,
      '<code class="bg-gray-100 px-1.5 py-0.5 rounded text-sm font-mono">$1</code>',
    )

    // Blockquotes
    html = html.replace(
      /^> (.+)$/gm,
      '<blockquote class="border-l-4 border-[#2F6F4E] pl-4 italic text-gray-700 my-2">$1</blockquote>',
    )

    // Lists
    html = html.replace(/^\* (.+)$/gm, '<li class="ml-4">$1</li>')
    html = html.replace(/^- (.+)$/gm, '<li class="ml-4">$1</li>')
    html = html.replace(/^(\d+)\. (.+)$/gm, '<li class="ml-4">$2</li>')

    // Paragraphs
    html = html
      .split('\n\n')
      .map(para =>
        para.trim() && !para.startsWith('<')
          ? `<p class="mb-4">${para}</p>`
          : para,
      )
      .join('\n')

    return html
  }

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-[#1C1E1A]">
          {label}
        </label>
      )}

      {/* Toolbar */}
      <div className="bg-white border border-gray-300 rounded-t-xl px-3 py-2 flex flex-wrap items-center gap-1">
        {/* Mode Toggle */}
        <div className="flex items-center gap-1 mr-2 border-r pr-2">
          <button
            type="button"
            onClick={() => setShowPreview(false)}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm transition-colors ${
              !showPreview
                ? 'bg-[#2F6F4E] text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <EditRounded className="w-4 h-4" />
            <span>Edit</span>
          </button>
          <button
            type="button"
            onClick={() => setShowPreview(true)}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm transition-colors ${
              showPreview
                ? 'bg-[#2F6F4E] text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <VisibilityRounded className="w-4 h-4" />
            <span>Preview</span>
          </button>
        </div>

        {/* Formatting Buttons */}
        {!showPreview &&
          toolbarButtons.map((button, index) => (
            <button
              key={index}
              type="button"
              onClick={button.onClick}
              className="p-2 rounded-lg hover:bg-gray-100 text-gray-700 transition-colors"
              title={button.label}
              aria-label={button.label}
            >
              {button.icon}
            </button>
          ))}
      </div>

      {/* Editor / Preview Area */}
      <div className="relative">
        {showPreview ? (
          <div
            className="w-full border border-gray-300 rounded-b-xl px-4 py-3 bg-white prose prose-sm max-w-none min-h-[300px] overflow-auto"
            style={{ minHeight }}
            dangerouslySetInnerHTML={{
              __html: value
                ? renderMarkdownPreview(value)
                : '<p class="text-gray-400">Nothing to preview yet...</p>',
            }}
          />
        ) : (
          <textarea
            ref={textareaRef}
            value={value}
            onChange={e => onChange(e.target.value)}
            placeholder={placeholder}
            maxLength={maxLength}
            className="w-full border border-gray-300 rounded-b-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#2F6F4E] resize-none font-mono text-sm"
            style={{ minHeight }}
          />
        )}
      </div>

      {/* Character Count and Error */}
      <div className="flex items-center justify-between text-sm">
        {maxLength && (
          <p className="text-gray-500">
            {value.length} / {maxLength} characters
          </p>
        )}
        {error && <p className="text-red-600">{error}</p>}
      </div>

      {/* Markdown Help */}
      {!showPreview && (
        <div className="text-xs text-gray-500 bg-[#F7F8F5] rounded-lg p-3">
          <p className="font-medium mb-1">Markdown supported:</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            <span>**bold**</span>
            <span>*italic*</span>
            <span>[link](url)</span>
            <span>`code`</span>
            <span># heading</span>
            <span>- list</span>
            <span>&gt; quote</span>
            <span>1. numbered</span>
          </div>
        </div>
      )}
    </div>
  )
}
