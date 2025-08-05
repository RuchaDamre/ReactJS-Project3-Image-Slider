import React from "react";
import './ImageSlider.css';

function ImageSlider({ url, page, limit }) {

    const [count, setCount] = React.useState(0);
    const [images, setImages] = React.useState([]);
    const [loading, setLoading] = React.useState(false);
    const [error, setError] = React.useState(null);

    async function fetcher(url) {
        try {
            setLoading(true);
            const response = await fetch(`${url}?page=${page}&limit=${limit}`);
            const json = await response.json();
            if (json) {
                setImages(json);
                setLoading(false);
            }
        }
        catch (err) {
            setError(err);
            setLoading(false);
        }
    }

    React.useEffect(() => {
        if (url !== '') {
            fetcher(url);
        }
    },[url]);

    function nextHandle() {
        setCount(count === images.length - 1 ? 0 : count + 1);
    }
    function prevHandle() {
        setCount(count === 0 ? images.length - 1 : count - 1);
    }

    if (loading) return <p>Please Wait. Loading the data...</p>;
    if (error) return <p>Something went wrong !! {error}</p>;

    return (
        <div className="image-container">
            <i className="fa fa-angle-left arrow" id="left-arrow" onClick={prevHandle}></i>
            {
                images.length > 0 ? (
                    images.map((value, index) => <img
                        key={value.id}
                        alt={value.download_url}
                        src={value.download_url}
                        className={index === count ? 'images' : 'images hide-img'}
                    />)) : null
            }
            <i className="fa fa-angle-right arrow" id="right-arrow" onClick={nextHandle}></i>
            <div className="dot-container">
                {
                    images.length > 0 ? (
                        images.map((_, index) => <button key={index} className={index === count ? 'dot dot-bck' : 'dot'} onClick={() => setCount(index)}></button>))
                        : null
                }
            </div>
        </div>
    )
}

export default ImageSlider;