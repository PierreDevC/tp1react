import { useState } from 'react';

function ImageGallery() {
    const images = ['🏔️', '🌊', '🌅', '🌲', '🏖️', '🌌', '🗻', '🏝️'];

    const [selectedImage, setSelectedImage] = useState(0);

    const goNext = () => {
        if (selectedImage < images.length - 1) {
            setSelectedImage(selectedImage + 1);
        }
    };

    const goPrevious = () => {
        if (selectedImage > 0) {
            setSelectedImage(selectedImage - 1);
        }
    };

    return (
        <div>
            <h3>Galerie d'Images</h3>

            <div style={{ fontSize: '100px', textAlign: 'center', margin: '20px' }}>
                {images[selectedImage]}
            </div>

            <div style={{ textAlign: 'center' }}>
                <button onClick={goPrevious} disabled={selectedImage === 0}>
                    ⬅️ Précédent
                </button>
                <span style={{ margin: '0 20px' }}>
          {selectedImage + 1} / {images.length}
        </span>
                <button onClick={goNext} disabled={selectedImage === images.length - 1}>
                    Suivant ➡️
                </button>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
                {images.map((img, index) => (
                    <div
                        key={index}
                        onClick={() => setSelectedImage(index)}
                        style={{
                            fontSize: '40px',
                            cursor: 'pointer',
                            margin: '5px',
                            border: selectedImage === index ? '3px solid blue' : 'none'
                        }}
                    >
                        {img}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ImageGallery;