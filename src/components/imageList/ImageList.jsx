import { useEffect, useState } from 'react'
import { getImages } from '../../../apiReader.js'
import './imageList.css'

function ImageList() {
  const [images, setImages] = useState([])
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getImages()
      .then(setImages)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="image-list__status">Loading…</p>
  if (error) return <p className="image-list__status image-list__status--error">{error}</p>

  return (
    <section className="image-list">
      {images.map((image) => (
        <article className="image-card" key={image.id}>
          <div className="image-card__img-wrap">
            <img
              alt={image.title}
              className="image-card__img"
              loading="lazy"
              src={image.url}
            />
          </div>
          <div className="image-card__body">
            <h3 className="image-card__title">{image.title}</h3>
            <p className="image-card__desc">{image.description}</p>
          </div>
        </article>
      ))}
    </section>
  )
}

export default ImageList
