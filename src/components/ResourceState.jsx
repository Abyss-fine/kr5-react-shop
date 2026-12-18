export default function ResourceState({ resource, skeleton = false }) {
  if (resource.error) {
    return (
      <div className="form-panel empty-state">
        <p role="alert">Не удалось загрузить каталог. {resource.error.message}</p>
        <button className="button button--ghost" type="button" onClick={resource.retry}>Повторить загрузку</button>
      </div>
    )
  }
  if (resource.loading) {
    return (
      <div aria-busy="true">
        <p role="status">Загружаем игры…</p>
        {skeleton && (
          <div className="product-grid product-grid--catalog skeleton-grid" aria-hidden="true">
            <div className="skeleton-card" /><div className="skeleton-card" /><div className="skeleton-card" />
          </div>
        )}
      </div>
    )
  }
  return null
}
