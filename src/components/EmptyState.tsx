interface EmptyStateProps {
  isFiltered?: boolean
}

export function EmptyState({ isFiltered }: EmptyStateProps) {
  return (
    <div className="empty-state">
      <div className="empty-state__icon-wrapper">
        <span className="empty-state__icon" aria-hidden="true">
          {isFiltered ? '\u{1F50D}' : '\u{1F3E0}'}
        </span>
      </div>
      <h3 className="empty-state__title">
        {isFiltered ? 'No seeds match your search' : 'Your greenhouse is empty'}
      </h3>
      <p className="empty-state__text">
        {isFiltered
          ? 'Try adjusting your search or filters to find what you\'re looking for.'
          : 'Add your first seed tray above to start tracking germination days.'}
      </p>
    </div>
  )
}
