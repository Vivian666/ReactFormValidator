import { useState } from 'react';
import { ExampleContainer } from '../../shared/components';
import './styles.css';

/**
 * 图片项组件
 * @param {object} props
 * @param {string} props.imageUrl - 图片 URL
 * @param {string} props.caption - 图片标题
 */
const GalleryFigure = ({ imageUrl, caption }) => (
  <div className="gallery-figure">
    <img src={imageUrl} alt={caption} loading="lazy" />
    <p className="gallery-caption">{caption}</p>
  </div>
);

/**
 * 示例5: 动态图片库
 * 演示动态列表和条件渲染
 */
const ImageGallery = () => {
  const [figures, setFigures] = useState([
    { imageUrl: 'https://picsum.photos/400?random=1', caption: 'Random Image 1' },
    { imageUrl: 'https://picsum.photos/400?random=2', caption: 'Random Image 2' },
    { imageUrl: 'https://picsum.photos/400?random=3', caption: 'Random Image 3' },
    { imageUrl: 'https://picsum.photos/400?random=4', caption: 'Random Image 4' },
  ]);

  const addFigure = () => {
    const newFigure = {
      imageUrl: `https://picsum.photos/400?random=${Date.now()}`,
      caption: `Random Image ${figures.length + 1}`,
    };
    setFigures([...figures, newFigure]);
  };

  const removeFigure = () => {
    if (figures.length > 0) {
      setFigures(figures.slice(0, -1));
    }
  };

  return (
    <ExampleContainer title="Dynamic Image Gallery">
      <div className="gallery-wrapper">
        <div className="gallery-buttons">
          <button onClick={addFigure} className="gallery-btn add">
            Add Image
          </button>
          <button onClick={removeFigure} className="gallery-btn remove">
            Remove Image
          </button>
        </div>
        <div className="gallery-grid">
          {figures.map((figure, index) => (
            <GalleryFigure
              key={`${figure.caption}-${index}`}
              imageUrl={figure.imageUrl}
              caption={figure.caption}
            />
          ))}
        </div>
        {figures.length === 0 && (
          <p className="gallery-empty">No images in the gallery. Add some!</p>
        )}
      </div>
    </ExampleContainer>
  );
};

export default ImageGallery;
