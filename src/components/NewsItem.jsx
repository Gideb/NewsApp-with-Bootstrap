import React from "react";
import newsImage from '../assets/news.png'

const NewsItem = ({ title, description, src, url }) => {
  return (

      <div
        className="card bg-dark text-light mb-3 d-inline-block m-3 p-2 "
        style={{ maxWidth: "345px" }}
      >
        <img
          src={src ? src : newsImage}
          style={{ height: "200px", width: "330px" }}
          className="card-img-top"
          alt="news image"
        />
        <div className="card-body">
          <h5 className="card-title">{title.slice(0, 50)}</h5>
          <p className="card-text">
            {description
              ? description.slice(0, 90)
              : "News Curren Event. It is information about something that has just happened."}
          </p>
          <a href={url} className="btn btn-primary">
            Read More
          </a>
        </div>
      </div>
 
  );
};

export default NewsItem;
