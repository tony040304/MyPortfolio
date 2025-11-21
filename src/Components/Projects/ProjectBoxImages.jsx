import React from "react";

const ProjectBoxImages = ({ images }) => {
  return (
    <div className="flex flex-col items-center justify-center w-full">
      {images == null ? (
        <p>No hay imagenes</p>
      ) : (
        images.map((image, index) => (
          <div key={index} className="mt-4 w-3/4">
            <img
              src={image}
              alt={`Team member ${index + 1}`}
              className="w-full h-auto rounded-lg shadow-md"
            />
          </div>
        ))
      )}
    </div>
  );
};

export default ProjectBoxImages;
