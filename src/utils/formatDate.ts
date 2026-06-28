const dateFormatter = new Intl.DateTimeFormat('en-ZA', {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
})

export function formatDate(date: string): string {
  return dateFormatter.format(new Date(date))
}

export function formatMonth(date: string): string {
  return new Intl.DateTimeFormat('en-ZA', {
    year: 'numeric',
    month: 'short',
  }).format(new Date(date))
}
