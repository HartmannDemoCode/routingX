import { useState } from 'react'
import { Link, useOutletContext } from 'react-router'
import './imageList.css'

function ImageList() {
  const { images } = useOutletContext();

  return (
    <section className="image-list">
      {images.map((image) => (
        <Link to={`${image.id}`} className="image-list__link" key={image.id}>
          <article className="image-card">
            <div className="image-card__img-wrap">
              <img
                alt={image.title}
                className="image-card__img"
                loading="lazy"
                src={image.url}
              />
            </div>
            <div className="image-card__body"></div>
              <h3 className="image-card__title">{image.title}</h3>
              <p className="image-card__desc">{image.description}</p>
        </article>
        </Link>
      ))}
    </section>
  )
}

export default ImageList
