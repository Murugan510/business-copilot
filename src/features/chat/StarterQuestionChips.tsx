import { Badge } from '@/components/ui/badge'
import { cn } from '@/utils/cn'

interface StarterQuestionChipsProps {
  questions: readonly string[]
  onSelect: (question: string) => void
  disabled?: boolean
  className?: string
}

export function StarterQuestionChips({
  questions,
  onSelect,
  disabled = false,
  className,
}: StarterQuestionChipsProps) {
  return (
    <div className={cn('flex flex-wrap gap-2', className)}>
      {questions.map((question) => (
        <button
          key={question}
          type="button"
          disabled={disabled}
          onClick={() => onSelect(question)}
          className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
        >
          <Badge
            variant="secondary"
            className="cursor-pointer px-3 py-1.5 text-xs font-normal hover:bg-secondary/80"
          >
            {question}
          </Badge>
        </button>
      ))}
    </div>
  )
}
