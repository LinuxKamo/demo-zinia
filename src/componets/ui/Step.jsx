function Step({ image, title, description, imageAlt, step }) {
  return (
    <div className="flex flex-col space-y-3 relative h-150">
      <img src={image} alt={imageAlt} className="h-80 w-full object-cover" />
      <span className="absolute top-3 left-3 bg-blue-600 text-white font-bold px-4 py-2 rounded-full">
        {step}
      </span>
      <div className="flex flex-col">
        <h1 className="text-xl font-semibold">{title}</h1>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default Step;
